import { FinalSettlementService } from './final-settlement.service';
import { CreateFinalSettlementDto } from './dto/create-final-settlement.dto';
import { UpdateFinalSettlementDto } from './dto/update-final-settlement.dto';
import { QueryFinalSettlementDto } from './dto/query-final-settlement.dto';
export declare class FinalSettlementController {
    private readonly service;
    constructor(service: FinalSettlementService);
    create(dto: CreateFinalSettlementDto): Promise<any>;
    findAll(query: QueryFinalSettlementDto): Promise<import("./entities/final-settlement.entity").FinalSettlement[]>;
    findOne(id: string): Promise<import("./entities/final-settlement.entity").FinalSettlement>;
    update(id: string, dto: UpdateFinalSettlementDto): Promise<import("./entities/final-settlement.entity").FinalSettlement>;
    remove(id: string): Promise<void>;
}
