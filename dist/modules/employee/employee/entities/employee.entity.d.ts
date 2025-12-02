import { EmployeePersonalDetails } from '../../employee-personal-details/entities/employee-personal-details.entity';
import { EmployeeJobDetails } from '../../employee-job-details/entities/employee-job-details.entity';
import { EmployeeSalaryDetails } from '../../employee-salary-details/entities/employee-salary-details.entity';
import { EmployeeBankAccount } from '../../employee-bank-account/entities/employee-bank-account.entity';
import { LeaveRequest } from 'src/modules/leave/leave-request/entities/leave-request.entity';
import { Separation } from 'src/modules/separation/separation/entities/separation.entity';
import { AttendanceTimeEntry } from 'src/modules/attendance/attendance-time-entry/entities/attendance-time-entry.entity';
import { AttendanceDay } from 'src/modules/attendance/attendance-day/entities/attendance-day.entity';
import { AttendanceCorrection } from 'src/modules/attendance/attendance-correction/entities/attendance-correction.entity';
export declare enum EmployeeStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    TERMINATED = "terminated",
    ON_LEAVE = "on_leave",
    PROBATION = "probation",
    RESIGNED = "resigned"
}
export declare enum EmploymentType {
    FULL_TIME = "full_time",
    PART_TIME = "part_time",
    CONTRACT = "contract",
    INTERN = "intern"
}
export declare enum OnboardingStatus {
    PENDING = "PENDING",
    PARTIAL = "PARTIAL",
    COMPLETED = "COMPLETED"
}
export declare class Employee {
    id: string;
    assignUuid(): void;
    employeeCode: string;
    sequenceNumber: number;
    employmentType: EmploymentType;
    status: EmployeeStatus;
    hireDate: string;
    exitDate: string | null;
    isCustom: boolean;
    isActive: boolean;
    onboardingStatus: OnboardingStatus;
    legalEntityId: string | null;
    bussinessUnitId: string | null;
    createdAt: Date;
    updatedAt: Date;
    personalDetails: EmployeePersonalDetails;
    jobDetails: EmployeeJobDetails[];
    salaryDetails: EmployeeSalaryDetails[];
    bankDetails: EmployeeBankAccount[];
    docsDetails: EmployeeSalaryDetails[];
    leaveRequests: LeaveRequest[];
    separations: Separation[];
    LeaveBalance: LeaveRequest[];
    attendanceEntries: AttendanceTimeEntry[];
    attendanceDays: AttendanceDay[];
    attendanceCorrections: AttendanceCorrection[];
}
