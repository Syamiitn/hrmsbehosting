import { Employee } from '../../employee/entities/employee.entity';
export declare enum UserRole {
    ADMIN = "admin",
    MANAGER = "manager",
    EMPLOYEE = "employee",
    USER = "user",
    HR = "hr"
}
export declare class EmployeeJobDetails {
    id: string;
    assignUuid(): void;
    jobType?: string | null;
    legalEntityId?: string | null;
    legalEntity?: string | null;
    workMode?: 'onsite' | 'hybrid' | 'remote' | null;
    workEmail?: string | null;
    workPhone?: string | null;
    workTimings?: Record<string, any> | null;
    reasonForJobChange?: string | null;
    otherJobDetails?: Record<string, any> | null;
    jobTitle?: string | null;
    jobLevel?: string | null;
    jobGrade?: string | null;
    band?: string | null;
    costCenter?: string | null;
    departmentId?: string | null;
    department?: string | null;
    managerId?: string | null;
    manager?: string | null;
    hrId?: string | null;
    hr?: string | null;
    shiftId?: string | null;
    shift?: string | null;
    workLocation?: string | null;
    effectiveFrom?: string | null;
    effectiveTo?: string | null;
    probationEndDate?: string | null;
    confirmationDate?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    employee: Employee;
    employeeId: string;
    role: UserRole;
    roleId: string;
}
