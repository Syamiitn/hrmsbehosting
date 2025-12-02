import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { Employee } from '../../employee/entities/employee.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

export enum PayFrequency {
  MONTHLY = 'monthly',
  BIWEEKLY = 'biweekly',
  WEEKLY = 'weekly',
  ANNUAL = 'annual',
}

@Entity({ name: 'employee_salary_details' })
@Index('IDX_emp_salary_currency', ['currency'])
export class EmployeeSalaryDetails {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  // @Column({ type: 'uuid'})
  // employeeId: string;

  @Column({ type: 'enum', enum: PayFrequency, default: PayFrequency.MONTHLY })
  payFrequency: PayFrequency;

  @Column({ type: 'varchar', length: 3, default: 'INR' })
  currency: string; // ISO 4217 code

  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0.00' })
  basicPay: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0.00' })
  hra: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0.00' })
  allowances: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0.00' })
  deductions: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: '0.00' })
  variablePayPercent: string; // percentage of basic

  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0.00' })
  grossMonthly: string; // computed

  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0.00' })
  netMonthly: string; // computed

  @Column({ type: 'decimal', precision: 14, scale: 2, default: '0.00' })
  annualCtc: string; // computed

  // Hourly and other salary details
  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0.00' })
  hourlyRate: string; // per hour

  @Column({ type: 'decimal', precision: 6, scale: 2, default: '0.00' })
  standardHoursPerWeek: string; // e.g., 40.00

  @Column({ type: 'decimal', precision: 5, scale: 2, default: '0.00' })
  overtimeRatePercent: string; // information only

  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0.00' })
  bonusAnnual: string; // annual bonus amount

  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0.00' })
  otherEarnings: string; // monthly recurring other earnings

  @Column({ type: 'decimal', precision: 12, scale: 2, default: '0.00' })
  otherDeductions: string; // monthly recurring other deductions

  @Column({ type: 'decimal', precision: 5, scale: 2, default: '0.00' })
  taxWithholdingPercent: string; // percent applied on grossMonthly

  @Column({
    type: 'enum',
    enum: ['bank_transfer', 'cash', 'cheque', 'other'],
    nullable: true,
  })
  paymentMethod?: 'bank_transfer' | 'cash' | 'cheque' | 'other' | null;

  @Column({ type: 'uuid', nullable: true })
  bankAccountId?: string | null;

  @Column({ type: 'date', nullable: true })
  effectiveFrom?: string | null;

  @Column({ type: 'date', nullable: true })
  effectiveTo?: string | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @ManyToOne(() => Employee, employee => employee.salaryDetails)
  @JoinColumn({ name: 'employeeId' })
  employee: Employee;

  @RelationId((salary: EmployeeSalaryDetails) => salary.employee)
  employeeId: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  monthlyStipend?: number;
}
