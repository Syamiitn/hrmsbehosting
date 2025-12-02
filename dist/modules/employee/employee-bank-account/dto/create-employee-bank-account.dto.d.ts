import { AccountType } from '../entities/employee-bank-account.entity';
export declare class CreateEmployeeBankAccountDto {
    employeeId: string;
    accountHolderName: string;
    bankName: string;
    branchName?: string;
    accountNumber: string;
    accountType?: AccountType;
    swiftCode?: string;
    ifsc?: string;
    isPrimary?: boolean;
    isActive?: boolean;
}
