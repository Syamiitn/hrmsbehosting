import { BeforeInsert, Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

export interface JobTypeCompany {
  organizationId: string;
  name: string;
}

@Entity('job_types')
export class JobType {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ unique: true, length: 64 })
  code: string;

  @Column({ length: 120 })
  category: string;

  @Column({ name: 'job_type', length: 64,unique:true })
  jobType: string;

  @Column({ name: 'payroll_type', length: 64 })
  payrollType: string;

  @Column({ type: 'int', name: 'working_hours' })
  workingHours: number;

  @Column({ length: 64 })
  status: string;

  @Column({ length: 120 })
  example: string;
  
   @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'json', nullable: true })
      companies?: JobTypeCompany[]; 
      
  
  @Column('simple-array', { nullable: true })
  benefits?: string[];

  @Column('text', { nullable: true, name: 'country_rules' })
  countryRules?: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
