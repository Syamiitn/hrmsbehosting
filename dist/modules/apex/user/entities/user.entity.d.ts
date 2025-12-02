import { Employee } from '../../../employee/employee/entities/employee.entity';
export declare enum UserRole {
    ADMIN = "admin",
    MANAGER = "manager",
    EMPLOYEE = "employee",
    USER = "user",
    HR = "hr"
}
export declare class User {
    id: string;
    assignUuid(): void;
    email: string;
    phone?: string | null;
    role: UserRole;
    passwordHash: string;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    twoFactorEnabled: boolean;
    twoFactorMethod?: 'email' | 'sms' | 'all' | null;
    lastLoginAt?: Date | null;
    isActive: boolean;
    tokenVersion: number;
    createdAt: Date;
    updatedAt: Date;
    employee: Employee;
}
