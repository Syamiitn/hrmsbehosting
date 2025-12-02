import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
  Index,
} from 'typeorm';

@Entity('attendance_sync')
@Unique(['employeeId', 'timestamp', 'deviceId'])
export class AttendanceSync {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  @Index()
  employeeId: string;

  @Column({ type: 'timestamp' })
  timestamp: Date;

  @Column()
  deviceId: string;

  @Column({ type: 'varchar', length: 10 })
  status: 'IN' | 'OUT';

  @Column({ type: 'varchar', length: 20, nullable: true })
  source?: 'BIOMETRIC' | 'MANUAL' | 'IMPORT';

  @Column({ type: 'varchar', length: 100, nullable: true })
  syncReference?: string; // external sync ID or batch ID

  @Column({ type: 'boolean', default: true })
  isValid: boolean; // for rejected/trimmed entries

  @Column({ type: 'text', nullable: true })
  resolutionNote?: string; // reason for rejection or correction

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
 