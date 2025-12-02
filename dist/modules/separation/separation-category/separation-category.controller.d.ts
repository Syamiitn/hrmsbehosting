import { SeparationCategoryService } from './separation-category.service';
import { CreateSeparationCategoryDto } from './dto/create-separation-category.dto';
import { UpdateSeparationCategoryDto } from './dto/update-separation-category.dto';
import { QuerySeparationCategoryDto } from './dto/query-separation-category.dto';
export declare class SeparationCategoryController {
    private readonly service;
    constructor(service: SeparationCategoryService);
    create(dto: CreateSeparationCategoryDto): Promise<import("./entities/separation-category.entity").SeparationCategory>;
    findAll(query: QuerySeparationCategoryDto): Promise<import("./entities/separation-category.entity").SeparationCategory[]>;
    findOne(id: string): Promise<import("./entities/separation-category.entity").SeparationCategory>;
    update(id: string, dto: UpdateSeparationCategoryDto): Promise<import("./entities/separation-category.entity").SeparationCategory>;
    remove(id: string): Promise<void>;
}
