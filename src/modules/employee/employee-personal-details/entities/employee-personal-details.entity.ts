import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
  RelationId
} from 'typeorm';
export enum GenderPD {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
  PREFER_NOT_TO_SAY = 'prefer_not_to_say',
}

export enum MaritalStatus {
  SINGLE = 'single',
  MARRIED = 'married',
  DIVORCED = 'divorced',
  WIDOWED = 'widowed',
  SEPARATED = 'separated',
  OTHER = 'other',
}

export enum BloodGroup {
  A_POS = 'A+',
  A_NEG = 'A-',
  B_POS = 'B+',
  B_NEG = 'B-',
  O_POS = 'O+',
  O_NEG = 'O-',
  AB_POS = 'AB+',
  AB_NEG = 'AB-',
}
import { Employee } from '../../employee/entities/employee.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity({ name: 'employee_personal_details' })

export class EmployeePersonalDetails {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  // @Column({ type: 'uuid' })
  // employeeId: string;


  @Column({ type: 'varchar', length: 750, nullable: true })
  profilePicUrl?: string | null;

  // Basic identity overrides (optional, to complement master Employee record)
  @Column({ type: 'varchar', length: 120, nullable: true })
  firstName?: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  lastName?: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  middleName?: string | null;

  @Column({ type: 'varchar', length: 240, nullable: true })
  displayName?: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true, unique:true })
  phoneNumber?: string | null;

  @Column({ type: 'date', nullable: true })
  dateOfBirth?: string | null;

  @Column({ type: 'enum', enum: GenderPD, nullable: true })
  gender?: GenderPD | null;

  @Column({ type: 'varchar', length: 160, nullable: true, unique:true })
  personalEmail?: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  alternativePhone?: string | null;

  @Column({ type: 'enum', enum: MaritalStatus, default: MaritalStatus.SINGLE })
  maritalStatus: MaritalStatus;

  @Column({ type: 'varchar', length: 160, nullable: true })
  spouseName?: string | null;

  @Column({ type: 'varchar', length: 160, nullable: true })
  fatherName?: string | null;

  @Column({ type: 'varchar', length: 160, nullable: true })
  motherName?: string | null;

  @Column({ type: 'enum', enum: BloodGroup, nullable: true })
  bloodGroup?: BloodGroup | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  nationality?: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  religion?: string | null;

  @Column({ type: 'json', nullable: true })
  languagesKnown?: string[] | null;

  @Column({ type: 'text', nullable: true })
  hobbies?: string | null;

  // Addresses captured within personal profile (separate from address module)
  @Column({ type: 'json', nullable: true })
  currentAddress?: Record<string, any> | null;

  @Column({ type: 'json', nullable: true })
  permanentAddress?: Record<string, any> | null;

  // Emergency contacts
  @Column({ type: 'varchar', length: 160, nullable: true })
  emergencyContactName?: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  emergencyContactNumber?: string | null;

  @Column({ type: 'boolean', default: false })
  disability: boolean;

  @Column({ type: 'text', nullable: true })
  disabilityDetails?: string | null;

  // Additional personal info bucket
  @Column({ type: 'json', nullable: true })
  additionalInfo?: Record<string, any> | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @OneToOne(() => Employee, employee => employee.personalDetails)
  @JoinColumn({ name: 'employeeId' })
  employee: Employee;

  @RelationId((pd: EmployeePersonalDetails) => pd.employee)
  employeeId: string;
}
