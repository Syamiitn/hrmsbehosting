import { Repository } from 'typeorm';
import { AuditLog } from './entities/audit-log.entity';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
import { UpdateAuditLogDto } from './dto/update-audit-log.dto';
import { QueryAuditLogDto } from './dto/query-audit-log.dto';
export declare class AuditLogService {
    private readonly repo;
    constructor(repo: Repository<AuditLog>);
    private isDuplicateError;
    create(dto: CreateAuditLogDto): Promise<any>;
    findAll(query?: QueryAuditLogDto): Promise<AuditLog[]>;
    findOne(id: string): Promise<AuditLog>;
    update(id: string, dto: UpdateAuditLogDto): Promise<AuditLog>;
    remove(id: string): Promise<void>;
}
