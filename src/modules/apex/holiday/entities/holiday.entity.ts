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

export enum HolidayType {
  PUBLIC = 'public',
  COMPANY = 'company',
  OPTIONAL = 'optional',
  BANK = 'bank',
  NATIONAL = 'national',
  REGIONAL = 'regional',
}
export interface HolidayCompany {
  organizationId: string;
  name: string;
}

@Entity({ name: 'holidays' })
@Unique('UQ_holiday_date_name', ['date', 'name'])
@Index('IDX_holiday_date', ['date'])
@Index('IDX_holiday_type', ['type'])
@Index('IDX_holiday_country', ['country'])
export class Holiday {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'varchar', length: 120 })
  name: string;

  @Column({ type: 'date' })
  date: string;

  @Column({ type: 'enum', enum: HolidayType, default: HolidayType.PUBLIC })
  type: HolidayType;

  @Column({ type: 'boolean', default: false })
  isRecurring: boolean;

  @Column({ type: 'varchar', length: 120, nullable: true })
  country?: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  state?: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  city?: string | null;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;
  @Column({ type: 'json', nullable: true })
    companies?: HolidayCompany[]; 
    

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
