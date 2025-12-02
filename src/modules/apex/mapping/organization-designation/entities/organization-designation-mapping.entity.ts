import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { Organization } from '../../../organization/entities/organization.entity';
import { Designation } from '../../../designation/entities/designation.entity';
import { User } from '../../../user/entities/user.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity({ name: 'organization_designation_mapping' })
@Unique('UQ_org_designation', ['organizationId', 'designationId'])
@Index('IDX_org_designation_orgId', ['organizationId'])
@Index('IDX_org_designation_designationId', ['designationId'])
@Index('IDX_org_designation_order', ['order'])
export class OrganizationDesignationMapping {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid' })
  organizationId: string;

  @Column({ type: 'uuid'})
  designationId: string;

  @ManyToOne(() => Organization, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId' })
  organization: Organization;

  @ManyToOne(() => Designation, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'designationId' })
  designation: Designation;

  @Column({ type: 'int', nullable: true })
  order?: number | null;

  @Column({ type: 'json', nullable: true })
  metadata?: Record<string, any>;

  @Column({ type: 'uuid', nullable: true })
  createdByUserId?: string | null;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdByUserId' })
  createdByUser?: User | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
