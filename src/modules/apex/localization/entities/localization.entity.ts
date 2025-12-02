import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';
export interface LocalizationCompany {
  organizationId: string;
  name: string;
}

@Entity('localizations')
export class Localization {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ length: 120, unique: true })
  country: string;

  @Column({ length: 160 })
  currency: string;

  @Column({ length: 32, name: 'date_format' })
  dateFormat: string;

  @Column({ length: 160, name: 'shift_template' })
  shiftTemplate: string;

  @Column({ length: 64 })
  timezone: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
  @Column({ type: 'json', nullable: true })
        companies?: LocalizationCompany[]; 
      
}
