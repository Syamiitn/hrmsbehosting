export declare enum UserRole {
    ADMIN = "admin",
    MANAGER = "manager",
    EMPLOYEE = "employee",
    USER = "user",
    HR = "hr"
}
export declare enum EmployeeStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
    TERMINATED = "terminated",
    ON_LEAVE = "on_leave",
    PROBATION = "probation",
    RESIGNED = "resigned"
}
export declare class QueryEmployeeDto {
    page?: number;
    limit?: number;
    search?: string;
    role?: UserRole;
    status?: EmployeeStatus;
    department?: string;
    gender?: string;
    employeeCode?: string;
    manager?: string;
    isActive?: boolean;
    sortBy?: 'createdAt' | 'firstName' | 'email';
    sortOrder?: 'ASC' | 'DESC';
    fields?: string;
}
