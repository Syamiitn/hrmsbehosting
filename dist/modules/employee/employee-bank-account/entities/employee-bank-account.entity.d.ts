import { Employee } from '../../employee/entities/employee.entity';
export declare enum AccountType {
    SAVINGS = "savings",
    CURRENT = "current",
    CHECKING = "checking",
    SALARY = "salary"
}
export declare class EmployeeBankAccount {
    id: string;
    assignUuid(): void;
    accountHolderName: string;
    bankName: string;
    branchName?: string | null;
    accountNumber: string;
    accountType: AccountType;
    swiftCode?: string | null;
    ifsc?: string | null;
    isPrimary: boolean;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    employee: Employee;
    employeeId: string;
}
