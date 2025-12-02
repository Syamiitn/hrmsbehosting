import { AccountType } from '../entities/employee-bank-account.entity';
export declare class QueryEmployeeBankAccountDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    bankName?: string;
    accountType?: AccountType;
    isActive?: boolean;
    search?: string;
}
