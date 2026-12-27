import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { MunicipalService } from '../services/service.entity';
import { User } from '../users/user.entity';
import { StatusHistory } from './status-history.entity';

export enum CaseType {
  SERVICE = 'SERVICE',
  REPORT = 'REPORT',
}

export enum ReportCategory {
  ROADS_LIGHTING = 'ROADS_LIGHTING',
  WASTE = 'WASTE',
  WATER = 'WATER',
}

export enum CaseStatus {
  SUBMITTED = 'SUBMITTED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED',
}

// One table for service requests and problem reports.
@Entity('requests')
export class CaseRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'reference_no', length: 20, unique: true })
  referenceNo: string;

  @Column({ name: 'citizen_id' })
  citizenId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'citizen_id' })
  citizen: User;

  @Column({ name: 'service_id', type: 'integer', nullable: true })
  serviceId: number | null;

  @ManyToOne(() => MunicipalService)
  @JoinColumn({ name: 'service_id' })
  service: MunicipalService | null;

  @Column({ type: 'varchar', length: 10 })
  type: CaseType;

  @Column({
    name: 'report_category',
    type: 'varchar',
    length: 20,
    nullable: true,
  })
  reportCategory: ReportCategory | null;

  @Column({ type: 'text' })
  details: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  location: string | null;

  @Column({ type: 'varchar', length: 20 })
  status: CaseStatus;

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'now()' })
  createdAt: Date;

  @OneToMany(() => StatusHistory, (history) => history.request)
  history: StatusHistory[];
}
