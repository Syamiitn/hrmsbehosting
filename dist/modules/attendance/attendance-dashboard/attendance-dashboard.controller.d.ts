import { AttendanceDashboardService } from './attendance-dashboard.service';
import { EmployeeAttendanceDashboardQueryDto } from './dto/employee-dashboard-query.dto';
import { ManagerAttendanceDashboardQueryDto } from './dto/manager-dashboard-query.dto';
import { HrAttendanceDashboardQueryDto } from './dto/hr-dashboard-query.dto';
import { NotifyAttendanceIssueDto } from './dto/notify-attendance-issue.dto';
import { EmployeeDashboardResponse, HrDashboardResponse, ManagerDashboardResponse } from './interfaces/dashboard.types';
import { EmailTriggerDto } from './dto/late-arrivals-email-trigger.dto';
export declare class AttendanceDashboardController {
    private readonly service;
    constructor(service: AttendanceDashboardService);
    getEmployeeDashboard(query: EmployeeAttendanceDashboardQueryDto): Promise<EmployeeDashboardResponse>;
    getManagerDashboard(query: ManagerAttendanceDashboardQueryDto): Promise<ManagerDashboardResponse>;
    getHrDashboard(query: HrAttendanceDashboardQueryDto): Promise<HrDashboardResponse>;
    triggerNotification(dto: NotifyAttendanceIssueDto): Promise<{
        success: boolean;
    }>;
    triggerEmail(dto: EmailTriggerDto): Promise<{
        ok: boolean;
        message: string;
    }>;
}
