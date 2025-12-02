import { Repository } from 'typeorm';
import { FinalSettlement } from './entities/final-settlement.entity';
import { CreateFinalSettlementDto } from './dto/create-final-settlement.dto';
import { UpdateFinalSettlementDto } from './dto/update-final-settlement.dto';
import { QueryFinalSettlementDto } from './dto/query-final-settlement.dto';
export declare class FinalSettlementService {
    private readonly repo;
    constructor(repo: Repository<FinalSettlement>);
    private isDuplicateError;
    private toFixed2;
    private computeAmounts;
    private ensureUniqueReference;
    private ensureNoOpenForEmployee;
    create(dto: CreateFinalSettlementDto): Promise<any>;
    findAll(query?: QueryFinalSettlementDto): Promise<FinalSettlement[]>;
    findOne(id: string): Promise<FinalSettlement>;
    update(id: string, dto: UpdateFinalSettlementDto): Promise<FinalSettlement>;
    remove(id: string): Promise<void>;
}
