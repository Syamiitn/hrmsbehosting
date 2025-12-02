import { EmployeeStatus, EmploymentType, OnboardingStatus } from '../entities/employee.entity';
export declare class CreateEmployeeDto {
    employeeCode: string;
    sequenceNumber?: number;
    employmentType?: EmploymentType;
    status?: EmployeeStatus;
    hireDate: string;
    exitDate?: string | null;
    isCustom: boolean;
    isActive?: boolean;
    onboardingStatus?: OnboardingStatus;
    legalEntityId?: string | null;
    bussinessUnitId?: string | null;
    personalDetails: Record<string, any>;
}
