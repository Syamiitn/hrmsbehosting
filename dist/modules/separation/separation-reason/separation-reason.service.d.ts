import { Repository } from 'typeorm';
import { SeparationReason } from './entities/separation-reason.entity';
import { CreateSeparationReasonDto } from './dto/create-separation-reason.dto';
import { UpdateSeparationReasonDto } from './dto/update-separation-reason.dto';
import { QuerySeparationReasonDto } from './dto/query-separation-reason.dto';
export declare class SeparationReasonService {
    private readonly repo;
    constructor(repo: Repository<SeparationReason>);
    private assertUniqueName;
    create(dto: CreateSeparationReasonDto): Promise<SeparationReason>;
    findAll(query: QuerySeparationReasonDto): Promise<SeparationReason[]>;
    findOne(id: string): Promise<SeparationReason>;
    update(id: string, dto: UpdateSeparationReasonDto): Promise<SeparationReason>;
    remove(id: string): Promise<void>;
}
