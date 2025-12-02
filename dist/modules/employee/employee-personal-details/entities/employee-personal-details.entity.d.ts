export declare enum GenderPD {
    MALE = "male",
    FEMALE = "female",
    OTHER = "other",
    PREFER_NOT_TO_SAY = "prefer_not_to_say"
}
export declare enum MaritalStatus {
    SINGLE = "single",
    MARRIED = "married",
    DIVORCED = "divorced",
    WIDOWED = "widowed",
    SEPARATED = "separated",
    OTHER = "other"
}
export declare enum BloodGroup {
    A_POS = "A+",
    A_NEG = "A-",
    B_POS = "B+",
    B_NEG = "B-",
    O_POS = "O+",
    O_NEG = "O-",
    AB_POS = "AB+",
    AB_NEG = "AB-"
}
import { Employee } from '../../employee/entities/employee.entity';
export declare class EmployeePersonalDetails {
    id: string;
    assignUuid(): void;
    profilePicUrl?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    middleName?: string | null;
    displayName?: string | null;
    phoneNumber?: string | null;
    dateOfBirth?: string | null;
    gender?: GenderPD | null;
    personalEmail?: string | null;
    alternativePhone?: string | null;
    maritalStatus: MaritalStatus;
    spouseName?: string | null;
    fatherName?: string | null;
    motherName?: string | null;
    bloodGroup?: BloodGroup | null;
    nationality?: string | null;
    religion?: string | null;
    languagesKnown?: string[] | null;
    hobbies?: string | null;
    currentAddress?: Record<string, any> | null;
    permanentAddress?: Record<string, any> | null;
    emergencyContactName?: string | null;
    emergencyContactNumber?: string | null;
    disability: boolean;
    disabilityDetails?: string | null;
    additionalInfo?: Record<string, any> | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    employee: Employee;
    employeeId: string;
}
