import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Category } from "./entities/category.entity";
import { Repository } from "typeorm";
import { CreateCategoryDto } from "./dto/create-category.dto";
import { UpdateCategoryDto } from "./dto/update-category.dto";


@Injectable()
export class categoryService {
    constructor (
        @InjectRepository(Category)
        private readonly repo: Repository<Category>,
    ) {}

    //create
    async create(dto: CreateCategoryDto): Promise<Category> {
        const existing  = await this.repo.findOne({ where: { name: dto.name } });
        if (existing) throw new ConflictException('category name already exist');

        const category = this.repo.create(dto);
        return this.repo.save(category);
    }

    // findAll
    async findAll(): Promise<Category[]> {
        return this.repo.find();
    }

    //findOne
    async findOne(id: string): Promise<Category> {
        const category = await this.repo.findOne({ where: { id } });
        if (!category) throw new NotFoundException('Category not found');
        return category;
    }

    //update
    async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
        const category = await this.findOne(id);
        Object.assign(category, dto);
        return this.repo.save(category);
    }

    //remove
    async remove(id: string): Promise<void> {
        const result = await this.repo.delete(id);
        if (!result.affected) throw new NotFoundException('category not fund');
    }

}