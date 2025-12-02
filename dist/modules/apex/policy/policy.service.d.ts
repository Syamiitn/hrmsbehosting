import { Repository } from 'typeorm';
import { Policy } from './entities/policy.entity';
import { CreatePolicyDto } from './dto/create-policy.dto';
import { UpdatePolicyDto } from './dto/update-policy.dto';
import { QueryPolicyDto } from './dto/query-policy.dto';
import { OrganizationPolicyMappingService } from '../mapping/organization-policy/organization-policy-mapping.service';
export declare class PolicyService {
    private readonly repo;
    private readonly orgPolicyMappingService;
    constructor(repo: Repository<Policy>, orgPolicyMappingService: OrganizationPolicyMappingService);
    private ensureUniqueCode;
    private toDate;
    private validateRange;
    private normalizeRoles;
    create(dto: CreatePolicyDto): Promise<Policy>;
    findAll(query: QueryPolicyDto): Promise<Policy[]>;
    findOne(id: string): Promise<Policy>;
    update(id: string, dto: UpdatePolicyDto): Promise<Policy>;
    remove(id: string): Promise<void>;
}
