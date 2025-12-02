import { Repository } from 'typeorm';
import { Template } from './entities/template.entity';
import { CreateTemplateDto } from './dto/create-template.dto';
import { UpdateTemplateDto } from './dto/update-template.dto';
import { QueryTemplateDto } from './dto/query-template.dto';
import { ExportFormat } from './dto/render-template.dto';
import { AuditLog } from '../apex/audit-log/entities/audit-log.entity';
export declare class TemplatesService {
    private readonly repo;
    private readonly auditRepo;
    constructor(repo: Repository<Template>, auditRepo: Repository<AuditLog>);
    private placeholderRegex;
    parsePlaceholders(content: string): string[];
    private requiredByCategory;
    private ensurePlaceholders;
    private log;
    private ensureWriteAccess;
    create(dto: CreateTemplateDto, actor?: any): Promise<Template>;
    findAll(query: QueryTemplateDto): Promise<Template[]>;
    findOne(id: string): Promise<Template>;
    update(id: string, dto: UpdateTemplateDto, actor?: any): Promise<Template>;
    remove(id: string, actor?: any): Promise<void>;
    private getDeep;
    renderContent(tpl: Template, data: Record<string, any>, failOnMissing?: boolean): string;
    export(tpl: Template, content: string, target?: ExportFormat): Promise<{
        buffer: Buffer;
        contentType: string;
        fileName: string;
    }>;
}
