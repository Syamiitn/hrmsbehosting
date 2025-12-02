import { PolicyService } from './policy.service';
import { CreatePolicyDto } from './dto/create-policy.dto';
import { UpdatePolicyDto } from './dto/update-policy.dto';
import { QueryPolicyDto } from './dto/query-policy.dto';
export declare class PolicyController {
    private readonly service;
    constructor(service: PolicyService);
    create(dto: CreatePolicyDto): Promise<import("./entities/policy.entity").Policy>;
    findAll(query: QueryPolicyDto): Promise<import("./entities/policy.entity").Policy[]>;
    findOne(id: string): Promise<import("./entities/policy.entity").Policy>;
    update(id: string, dto: UpdatePolicyDto): Promise<import("./entities/policy.entity").Policy>;
    remove(id: string): Promise<void>;
}
