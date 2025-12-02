import { TemplatesService } from './templates.service';
import { CreateTemplateDto } from './dto/create-template.dto';
import { UpdateTemplateDto } from './dto/update-template.dto';
import { QueryTemplateDto } from './dto/query-template.dto';
import { RenderTemplateDto } from './dto/render-template.dto';
export declare class TemplatesController {
    private readonly service;
    constructor(service: TemplatesService);
    create(dto: CreateTemplateDto, req: any): Promise<import("./entities/template.entity").Template>;
    findAll(query: QueryTemplateDto): Promise<import("./entities/template.entity").Template[]>;
    findOne(id: string): Promise<import("./entities/template.entity").Template>;
    update(id: string, dto: UpdateTemplateDto, req: any): Promise<import("./entities/template.entity").Template>;
    remove(id: string, req: any): Promise<void>;
    render(id: string, dto: RenderTemplateDto, res: any): Promise<any>;
}
