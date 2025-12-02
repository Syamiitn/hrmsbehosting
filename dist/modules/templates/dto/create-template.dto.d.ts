import { TemplateCategory, TemplateFormat } from '../entities/template.entity';
export declare class CreateTemplateDto {
    name: string;
    code: string;
    category: TemplateCategory;
    format?: TemplateFormat;
    content: string;
    tags?: string[];
    requiredPlaceholders?: string[];
    ownerUserId?: string;
    isActive?: boolean;
}
