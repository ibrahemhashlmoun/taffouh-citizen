import { Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { CaseType } from './request.entity';

@Injectable()
export class ReferenceNumberService {
  // BR-04: the database sequence never gives the same number twice.
  async next(manager: EntityManager, type: CaseType): Promise<string> {
    const [row] = await manager.query(
      "SELECT nextval('reference_no_seq') AS number",
    );
    return this.format(type, new Date().getFullYear(), row.number);
  }

  // Example: REQ-2026-0001 for a request and REP-2026-0002 for a report.
  format(type: CaseType, year: number, number: number | string): string {
    const prefix = type === CaseType.SERVICE ? 'REQ' : 'REP';
    return `${prefix}-${year}-${String(number).padStart(4, '0')}`;
  }
}
