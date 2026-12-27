import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ServicesService } from '../services/services.service';
import { CreateReportDto } from './dto/create-report.dto';
import { CreateRequestDto } from './dto/create-request.dto';
import { ReferenceNumberService } from './reference-number.service';
import { CaseRequest, CaseStatus, CaseType } from './request.entity';
import { StatusHistoryService } from './status-history.service';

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
}
