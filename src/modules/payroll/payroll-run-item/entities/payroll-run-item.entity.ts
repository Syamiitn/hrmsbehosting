import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

export enum PayrollRunItemStatus {
  DRAFT = 'draft',
  PROCESSED = 'processed',
  PAID = 'paid',
  CANCELED = 'canceled',
}

@Entity({ name: 'payroll_run_items' })
@Unique('UQ_payroll_item_run_employee', ['payrollRunId', 'employeeId'])
@Index('IDX_payroll_item_run', ['payrollRunId'])
@Index('IDX_payroll_item_employee', ['employeeId'])
export class PayrollRunItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid' })
  payrollRunId: string;

  @Column({ type: 'uuid' })
  employeeId: string;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  basicPay: string;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  allowances: string;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  deductions: string;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  grossPay: string;

  @Column({ type: 'decimal', precision: 14, scale: 2, default: 0 })
  netPay: string;

  @Column({
    type: 'enum',
    enum: PayrollRunItemStatus,
    default: PayrollRunItemStatus.DRAFT,
  })
  status: PayrollRunItemStatus;

  @Column({ type: 'text', nullable: true })
  notes?: string | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
