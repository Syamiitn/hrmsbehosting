import { AuditLogService } from './audit-log.service';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
import { UpdateAuditLogDto } from './dto/update-audit-log.dto';
import { QueryAuditLogDto } from './dto/query-audit-log.dto';
export declare class AuditLogController {
    private readonly service;
    constructor(service: AuditLogService);
    create(dto: CreateAuditLogDto): Promise<any>;
    findAll(query: QueryAuditLogDto): Promise<import("./entities/audit-log.entity").AuditLog[]>;
    findOne(id: string): Promise<import("./entities/audit-log.entity").AuditLog>;
    update(id: string, dto: UpdateAuditLogDto): Promise<import("./entities/audit-log.entity").AuditLog>;
    remove(id: string): Promise<void>;
}
