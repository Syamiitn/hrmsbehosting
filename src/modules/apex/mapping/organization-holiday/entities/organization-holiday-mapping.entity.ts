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
import { Holiday } from '../../../holiday/entities/holiday.entity';
import { User } from '../../../user/entities/user.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity({ name: 'organization_holiday_mapping' })
@Unique('UQ_org_holiday', ['organizationId', 'holidayId'])
@Index('IDX_org_holiday_orgId', ['organizationId'])
@Index('IDX_org_holiday_holidayId', ['holidayId'])
@Index('IDX_org_holiday_order', ['order'])
export class OrganizationHolidayMapping {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid' })
  organizationId: string;

  @Column({ type: 'uuid' })
  holidayId: string;

  @ManyToOne(() => Organization, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId' })
  organization: Organization;

  @ManyToOne(() => Holiday, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'holidayId' })
  holiday: Holiday;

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
