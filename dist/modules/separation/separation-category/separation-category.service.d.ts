import { Repository } from 'typeorm';
import { SeparationCategory } from './entities/separation-category.entity';
import { CreateSeparationCategoryDto } from './dto/create-separation-category.dto';
import { UpdateSeparationCategoryDto } from './dto/update-separation-category.dto';
import { QuerySeparationCategoryDto } from './dto/query-separation-category.dto';
export declare class SeparationCategoryService {
    private readonly repo;
    constructor(repo: Repository<SeparationCategory>);
    private ensureUniqueCode;
    create(dto: CreateSeparationCategoryDto): Promise<SeparationCategory>;
    findAll(query: QuerySeparationCategoryDto): Promise<SeparationCategory[]>;
    findOne(id: string): Promise<SeparationCategory>;
    update(id: string, dto: UpdateSeparationCategoryDto): Promise<SeparationCategory>;
    remove(id: string): Promise<void>;
}
