import { UserRole } from '../entities/user.entity';
export declare class CreateUserDto {
    employeeId: string;
    email: string;
    phone: string;
    role: UserRole;
    password: string;
    isEmailVerified?: boolean;
    isActive?: boolean;
    twoFactorEnabled?: boolean;
    twoFactorMethod?: 'email' | 'sms' | 'all';
}
