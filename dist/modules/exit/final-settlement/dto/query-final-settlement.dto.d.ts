import { FinalSettlementStatus } from '../entities/final-settlement.entity';
export declare class QueryFinalSettlementDto {
    page?: number;
    limit?: number;
    employeeId?: string;
    status?: FinalSettlementStatus;
    lastWorkingFrom?: string;
    lastWorkingTo?: string;
    settlementFrom?: string;
    settlementTo?: string;
    search?: string;
    minNet?: number;
    maxNet?: number;
    sortBy?: 'createdAt' | 'settlementDate' | 'netPayable';
    sortOrder?: 'ASC' | 'DESC';
}
