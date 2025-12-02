import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AttendanceDashboardService } from './attendance-dashboard.service';
import { EmployeeAttendanceDashboardQueryDto } from './dto/employee-dashboard-query.dto';
import { ManagerAttendanceDashboardQueryDto } from './dto/manager-dashboard-query.dto';
import { HrAttendanceDashboardQueryDto } from './dto/hr-dashboard-query.dto';
import { NotifyAttendanceIssueDto } from './dto/notify-attendance-issue.dto';
import {
  EmployeeDashboardResponse,
  HrDashboardResponse,
  ManagerDashboardResponse,
} from './interfaces/dashboard.types';
import { EmailTriggerDto } from './dto/late-arrivals-email-trigger.dto';

@Controller('attendance/dashboard')
export class AttendanceDashboardController {
  constructor(private readonly service: AttendanceDashboardService) {}

  @Get('employee')
  getEmployeeDashboard(
    @Query() query: EmployeeAttendanceDashboardQueryDto,
  ): Promise<EmployeeDashboardResponse> {
    return this.service.getEmployeeDashboard(query);
  }

  @Get('manager')
  getManagerDashboard(
    @Query() query: ManagerAttendanceDashboardQueryDto,
  ): Promise<ManagerDashboardResponse> {
    return this.service.getManagerDashboard(query);
  }

  @Get('hr')
  getHrDashboard(
    @Query() query: HrAttendanceDashboardQueryDto,
  ): Promise<HrDashboardResponse> {
    return this.service.getHrAnalytics(query);
  }

  @Post('hr/notify')
  triggerNotification(
    @Body() dto: NotifyAttendanceIssueDto,
  ): Promise<{ success: boolean }> {
    return this.service.triggerAttendanceNotification(dto);
  }
   @Post('hr/triggerEmail')
  triggerEmail(
    @Body() dto: EmailTriggerDto,
  ): Promise<{ ok: boolean, message: string }> {
    return this.service.triggerLateComersEmail(dto);
  }
}
