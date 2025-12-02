import { Module } from '@nestjs/common';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AttendanceDayController } from './attendance-day/attendance-day.controller';
import { AttendanceDayService } from './attendance-day/attendance-day.service';
import { AttendanceDay } from './attendance-day/entities/attendance-day.entity';
import { AttendanceTimeEntry } from './attendance-time-entry/entities/attendance-time-entry.entity';
import { AttendanceTimeEntryController } from './attendance-time-entry/attendance-time-entry.controller';
import { AttendanceTimeEntryService } from './attendance-time-entry/attendance-time-entry.service';
import { AttendanceCorrection } from './attendance-correction/entities/attendance-correction.entity';
import { AttendanceCorrectionController } from './attendance-correction/attendance-correction.controller';
import { AttendanceCorrectionService } from './attendance-correction/attendance-correction.service';
import { AttendanceDashboardController } from './attendance-dashboard/attendance-dashboard.controller';
import { AttendanceDashboardService } from './attendance-dashboard/attendance-dashboard.service';
import { AttendanceNotificationService } from './helpers/attendance-notification.service';
import { EmployeeJobDetails } from '../employee/employee-job-details/entities/employee-job-details.entity';
import { ConfigModule } from '@nestjs/config';
import { LeaveRequest } from '../leave/leave-request/entities/leave-request.entity';
import { Employee } from '../employee/employee/entities/employee.entity';
import { MailService } from './helpers/attendance-email-service';

@Module({
  imports: [
    ConfigModule,
    EventEmitterModule,
    TypeOrmModule.forFeature([
      AttendanceDay,
      AttendanceTimeEntry,
      AttendanceCorrection,
      EmployeeJobDetails,
      LeaveRequest,
      Employee
    ]),
  ],
  controllers: [
    AttendanceDayController,
    AttendanceTimeEntryController,
    AttendanceCorrectionController,
    AttendanceDashboardController,
  ],
  providers: [
    AttendanceDayService,
    AttendanceTimeEntryService,
    AttendanceCorrectionService,
    AttendanceDashboardService,
    AttendanceNotificationService,
    MailService
  ],
  exports: [TypeOrmModule],
})
export class AttendanceModule {}
