import { Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { CaseStatus } from './request.entity';
import { StatusHistory } from './status-history.entity';

export interface HistoryRecord {
  requestId: number;
  changedById: number;
  oldStatus: CaseStatus | null;
  newStatus: CaseStatus;
  note?: string;
}

@Injectable()
export class StatusHistoryService {
  // BR-10: every record keeps the user, and the database adds the time.
  add(manager: EntityManager, record: HistoryRecord) {
    return manager.save(StatusHistory, {
      ...record,
      note: record.note || null,
    });
  }
}
