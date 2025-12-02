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

export interface DesignationCompany {
  organizationId: string;
  name: string;
}
@Entity({ name: 'designations' })
@Unique('UQ_designation_name', ['name'])
@Unique('UQ_designation_code', ['code'])
@Index('IDX_designation_department', ['departmentId'])
@Index('IDX_designation_level', ['level'])
@Index('IDX_designation_isActive', ['isActive'])



export class Designation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'varchar', length: 120 })
  name: string;

  @Column({ type: 'varchar', length: 40, nullable: true, unique: true })
  code?: string | null;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  
    @Column({ type: 'json', nullable: true })
  companies?: DesignationCompany[]; 
  

  @Column({ type: 'int', default: 1 })
  level: number; // seniority level: higher means more senior

  @Column({ type: 'varchar', length: 50, nullable: true })
  departmentId?: string | null;

  @Column({ type: 'boolean', default: false })
  isManagerial: boolean;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
