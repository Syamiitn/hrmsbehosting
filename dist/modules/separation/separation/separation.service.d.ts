import { Repository } from 'typeorm';
import { Separation } from './entities/separation.entity';
import { CreateSeparationDto } from './dto/create-separation.dto';
import { UpdateSeparationDto } from './dto/update-separation.dto';
import { QuerySeparationDto } from './dto/query-separation.dto';
export declare class SeparationService {
    private readonly repo;
    constructor(repo: Repository<Separation>);
    private toDate;
    private toYMD;
    private validateDates;
    create(dto: CreateSeparationDto): Promise<Separation>;
    findAll(query: QuerySeparationDto): Promise<Separation[]>;
    findOne(id: string): Promise<Separation>;
    update(id: string, dto: UpdateSeparationDto): Promise<Separation>;
    remove(id: string): Promise<void>;
}
