import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  Unique,
  ManyToOne,
  JoinColumn,
  RelationId,
} from 'typeorm';
import { Employee } from '../../employee/entities/employee.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

export enum AccountType {
  SAVINGS = 'savings',
  CURRENT = 'current',
  CHECKING = 'checking',
  SALARY = 'salary',
}

@Entity({ name: 'employee_bank_accounts' })
@Unique('UQ_employee_account_per_employee', ['accountNumber'])
export class EmployeeBankAccount {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  // @Index('IDX_employee_id')
  // @Column({ type: 'uuid' })
  // employeeId: string;

  @Column({ type: 'varchar', length: 120 })
  accountHolderName: string;

  @Column({ type: 'varchar', length: 120 })
  bankName: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  branchName?: string | null;

  // Allow alphanumerics (IBAN-friendly) 8-34 chars
  @Column({ type: 'varchar', length: 34 })
  accountNumber: string;

  @Column({ type: 'enum', enum: AccountType, default: AccountType.SAVINGS })
  accountType: AccountType;

  // Country-specific codes are optional
  @Column({ type: 'varchar', length: 11, nullable: true })
  swiftCode?: string | null;

  @Column({ type: 'varchar', length: 11, nullable: true })
  ifsc?: string | null;

  @Column({ type: 'boolean', default: false })
  isPrimary: boolean;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @ManyToOne(() => Employee, employee => employee.bankDetails)
  @JoinColumn({ name: 'employeeId' })
  employee: Employee;

  @RelationId((bank: EmployeeBankAccount) => bank.employee)
  employeeId: string;
}
