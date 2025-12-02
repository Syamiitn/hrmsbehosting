import {
  BeforeInsert,
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  UpdateDateColumn,
  Unique,
} from 'typeorm';

import { LeaveType } from '../../leave-type/entities/leave-type.entity';
import { Employee } from '../../../employee/employee/entities/employee.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity('leave_balances')
@Unique(['employee', 'leaveType'])
export class LeaveBalance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @ManyToOne(() => Employee, { nullable: false, eager: true })
  employee: Employee;

  @ManyToOne(() => LeaveType, { nullable: false, eager: true })
  leaveType: LeaveType;

  @Column({ type: 'int', default: 0 })
  totalDays: number;

  @Column({ type: 'int', default: 0 })
  usedDays: number;

  @Column({ type: 'int', nullable: true })
  carryForward: number;
  @Column({type:'boolean',default: true })
sandwichLeavePolicy:boolean;


  //  New fields (all nullable)
  @Column({ type: 'text', nullable: true })
  reason: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  reference: string;

  @Column({ type: 'uuid', nullable: true })
  lastUpdatedByUserId: string;

  @Column({ type: 'boolean', default: false, nullable: true })
  isCompOff: boolean;

  @Column({ type: 'timestamp', nullable: true })
  compOffEarnedFrom: Date | null;

  @UpdateDateColumn()
  updatedAt: Date;
}
