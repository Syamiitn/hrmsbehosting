import { TemplateCategory, TemplateFormat } from '../entities/template.entity';
export declare class QueryTemplateDto {
    page?: number;
    limit?: number;
    search?: string;
    category?: TemplateCategory;
    format?: TemplateFormat;
    ownerUserId?: string;
    isActive?: boolean;
    sortBy?: 'createdAt' | 'name' | 'code' | 'updatedAt';
    sortOrder?: 'ASC' | 'DESC';
}
