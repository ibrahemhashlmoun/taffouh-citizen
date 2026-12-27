import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { CaseRequest, CaseStatus } from './request.entity';

@Entity('status_history')
export class StatusHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'request_id' })
  requestId: number;

  @ManyToOne(() => CaseRequest, (request) => request.history, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'request_id' })
  request: CaseRequest;

  @Column({ name: 'changed_by' })
  changedById: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'changed_by' })
  changedBy: User;

  @Column({ name: 'old_status', type: 'varchar', length: 20, nullable: true })
  oldStatus: CaseStatus | null;

  @Column({ name: 'new_status', type: 'varchar', length: 20 })
  newStatus: CaseStatus;

  @Column({ type: 'text', nullable: true })
  note: string | null;

  @Column({ name: 'changed_at', type: 'timestamp', default: () => 'now()' })
  changedAt: Date;
}
