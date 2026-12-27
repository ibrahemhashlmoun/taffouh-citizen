import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('services')
export class MunicipalService {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ name: 'required_documents', type: 'text' })
  requiredDocuments: string;

  // PostgreSQL returns DECIMAL as text, so we change it to a number.
  @Column({
    type: 'decimal',
    precision: 8,
    scale: 2,
    transformer: { to: (value: number) => value, from: Number },
  })
  fees: number;

  @Column({ name: 'duration_days', type: 'integer' })
  durationDays: number;
}
