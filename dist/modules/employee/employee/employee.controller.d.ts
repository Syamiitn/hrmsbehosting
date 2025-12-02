import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { QueryEmployeeDto } from './dto/query-employee.dto';
import { Employee } from './entities/employee.entity';
import { DataSource } from 'typeorm';
export declare class EmployeeController {
    private readonly employeeService;
    private readonly dataSource;
    constructor(employeeService: EmployeeService, dataSource: DataSource);
    getSequenceNumber(isCustom: string, sequenceNumber?: string): Promise<{
        isTaken: number | boolean;
        sequenceNumber: number | undefined;
        message: string;
    } | {
        sequenceNumber: number | boolean;
        message: string;
        isTaken?: undefined;
    }>;
    findDashboardData(): Promise<{
        totalEmployees: number;
        totalLeaveRequests: number;
        activeEmployees: number;
        inactiveEmployees: number;
        completedOnboarding: number;
        pendingOnboarding: number;
        recentActivities: ({
            type: string;
            label: string;
            id: string;
            employeeCode: string;
            sequenceNumber: number;
            employmentType: import("./entities/employee.entity").EmploymentType;
            status: import("./entities/employee.entity").EmployeeStatus;
            hireDate: string;
            exitDate: string | null;
            isCustom: boolean;
            isActive: boolean;
            onboardingStatus: import("./entities/employee.entity").OnboardingStatus;
            legalEntityId: string | null;
            bussinessUnitId: string | null;
            createdAt: Date;
            updatedAt: Date;
            personalDetails: import("../employee-personal-details/entities/employee-personal-details.entity").EmployeePersonalDetails;
            jobDetails: import("../employee-job-details/entities/employee-job-details.entity").EmployeeJobDetails[];
            salaryDetails: import("../employee-salary-details/entities/employee-salary-details.entity").EmployeeSalaryDetails[];
            bankDetails: import("../employee-bank-account/entities/employee-bank-account.entity").EmployeeBankAccount[];
            docsDetails: import("../employee-salary-details/entities/employee-salary-details.entity").EmployeeSalaryDetails[];
            leaveRequests: import("../../leave/leave-request/entities/leave-request.entity").LeaveRequest[];
            separations: import("../../separation/separation/entities/separation.entity").Separation[];
            LeaveBalance: import("../../leave/leave-request/entities/leave-request.entity").LeaveRequest[];
            attendanceEntries: import("../../attendance/attendance-time-entry/entities/attendance-time-entry.entity").AttendanceTimeEntry[];
            attendanceDays: import("../../attendance/attendance-day/entities/attendance-day.entity").AttendanceDay[];
            attendanceCorrections: import("../../attendance/attendance-correction/entities/attendance-correction.entity").AttendanceCorrection[];
        } | {
            type: string;
            label: string;
            id: string;
            employeeId: string;
            leaveTypeId: string;
            startDate: string;
            endDate: string;
            totalDays: string;
            status: import("../../leave/leave-request/entities/leave-request.entity").LeaveRequestStatus;
            reason: string;
            isHalfDay: boolean;
            approvedBy?: string | null;
            approvedAt?: Date | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            managerId?: string;
            hrId?: string;
            isManagerApproval: boolean;
            ishrApproval: boolean;
            employee: Employee;
        } | null)[];
    }>;
    create(createEmployeeDto: CreateEmployeeDto): Promise<{
        message: string;
        data: Employee;
    }>;
    getAll(): Promise<Employee[]>;
    findAll(query: QueryEmployeeDto, fields?: string): Promise<{
        data: Partial<Employee>[];
        page: number;
        limit: number;
        totalCount: number;
        hasNextPage: boolean;
    }>;
    findOne(id: string): Promise<Employee>;
    update(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<Employee>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
