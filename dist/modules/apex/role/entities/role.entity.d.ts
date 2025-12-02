export declare class Role {
    id: string;
    assignUuid(): void;
    name: string;
    description?: string | null;
    attendance: string | null;
    exitProcess: string | null;
    globalSettings: string | null;
    onboarding: string | null;
    payroll: string | null;
    roll: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
