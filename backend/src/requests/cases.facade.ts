import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { LoggedInUser } from '../auth/current-user.decorator';
import { ServicesService } from '../services/services.service';
import { Role } from '../users/user.entity';
import { CreateReportDto } from './dto/create-report.dto';
import { CreateRequestDto } from './dto/create-request.dto';
import { ReferenceNumberService } from './reference-number.service';
import { CaseRequest, CaseStatus, CaseType } from './request.entity';
import { StatusHistoryService } from './status-history.service';
import { canChangeStatus } from './status-rules';

// Facade pattern: the controllers call one simple method for each operation.
// The facade hides the steps: check the service, create the reference number,
// save the case, and save the status history.
@Injectable()
export class CasesFacade {
  constructor(
    private readonly dataSource: DataSource,
    private readonly services: ServicesService,
    private readonly referenceNumbers: ReferenceNumberService,
    private readonly history: StatusHistoryService,
  ) {}

  async submitRequest(citizenId: number, data: CreateRequestDto) {
    await this.services.findOne(data.serviceId);
    return this.createCase(citizenId, {
      type: CaseType.SERVICE,
      serviceId: data.serviceId,
      details: data.details,
    });
  }

  submitReport(citizenId: number, data: CreateReportDto) {
    return this.createCase(citizenId, {
      type: CaseType.REPORT,
      reportCategory: data.category,
      details: data.details,
      location: data.location,
    });
  }

  async getMyCases(citizenId: number) {
    const cases = await this.dataSource.manager.find(CaseRequest, {
      where: { citizenId },
      order: { id: 'DESC' },
    });
    return cases.map((item) => ({
      id: item.id,
      referenceNo: item.referenceNo,
      type: item.type,
      status: item.status,
      createdAt: item.createdAt,
    }));
  }

  async getCase(user: LoggedInUser, id: number) {
    const item = await this.dataSource.manager.findOne(CaseRequest, {
      where: { id },
      relations: { citizen: true, service: true, history: { changedBy: true } },
      order: { history: { id: 'ASC' } },
    });
    if (!item) {
      throw new NotFoundException('Case not found');
    }
    this.checkOwner(user, item);

    return {
      id: item.id,
      referenceNo: item.referenceNo,
      type: item.type,
      serviceName: item.service?.name ?? null,
      reportCategory: item.reportCategory,
      citizenName: item.citizen.fullName,
      citizenPhone: item.citizen.phone,
      details: item.details,
      location: item.location,
      status: item.status,
      createdAt: item.createdAt,
      history: item.history.map((record) => ({
        oldStatus: record.oldStatus,
        newStatus: record.newStatus,
        note: record.note,
        changedBy: record.changedBy.fullName,
        changedAt: record.changedAt,
      })),
    };
  }

  // BR-12: a citizen can cancel a case only while it is Submitted.
  cancelCase(user: LoggedInUser, id: number) {
    return this.dataSource.transaction(async (manager) => {
      const item = await this.lockCase(manager, id);
      this.checkOwner(user, item);
      if (item.status !== CaseStatus.SUBMITTED) {
        throw new ConflictException('Only a Submitted case can be cancelled');
      }
      await manager.delete(CaseRequest, id);
    });
  }

  async getAllCases() {
    const cases = await this.dataSource.manager.find(CaseRequest, {
      relations: { citizen: true },
      order: { id: 'DESC' },
    });
    return cases.map((item) => ({
      id: item.id,
      referenceNo: item.referenceNo,
      type: item.type,
      citizenName: item.citizen.fullName,
      status: item.status,
      createdAt: item.createdAt,
    }));
  }

  changeStatus(
    employeeId: number,
    id: number,
    status: CaseStatus,
    note?: string,
  ) {
    return this.dataSource.transaction(async (manager) => {
      const item = await this.lockCase(manager, id);
      if (!canChangeStatus(item.status, status)) {
        throw new ConflictException('This status change is not allowed');
      }

      await manager.update(CaseRequest, id, { status });
      await this.history.add(manager, {
        requestId: id,
        changedById: employeeId,
        oldStatus: item.status,
        newStatus: status,
        note,
      });
      return { id, status };
    });
  }

  addNote(employeeId: number, id: number, note: string) {
    return this.dataSource.transaction(async (manager) => {
      const item = await this.lockCase(manager, id);
      await this.history.add(manager, {
        requestId: id,
        changedById: employeeId,
        oldStatus: item.status,
        newStatus: item.status,
        note,
      });
      return { requestId: id, note };
    });
  }

  // Saves the case and its first history record together, or saves nothing.
  private createCase(citizenId: number, data: Partial<CaseRequest>) {
    return this.dataSource.transaction(async (manager) => {
      const item = await manager.save(CaseRequest, {
        ...data,
        citizenId,
        referenceNo: await this.referenceNumbers.next(manager, data.type!),
        status: CaseStatus.SUBMITTED, // BR-05
      });
      await this.history.add(manager, {
        requestId: item.id,
        changedById: citizenId,
        oldStatus: null,
        newStatus: item.status,
      });
      return {
        id: item.id,
        referenceNo: item.referenceNo,
        status: item.status,
      };
    });
  }

  // Reads the case and locks it, so two users cannot change it at the same time.
  private async lockCase(manager: EntityManager, id: number) {
    const item = await manager.findOne(CaseRequest, {
      where: { id },
      lock: { mode: 'pessimistic_write' },
    });
    if (!item) {
      throw new NotFoundException('Case not found');
    }
    return item;
  }

  // BR-09: a citizen can see only his or her own cases.
  private checkOwner(user: LoggedInUser, item: CaseRequest) {
    if (user.role === Role.CITIZEN && item.citizenId !== user.id) {
      throw new ForbiddenException('This case belongs to another citizen');
    }
  }
}
