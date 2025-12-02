import { Repository } from 'typeorm';
import { Holiday } from './entities/holiday.entity';
import { CreateHolidayDto } from './dto/create-holiday.dto';
import { UpdateHolidayDto } from './dto/update-holiday.dto';
import { QueryHolidayDto } from './dto/query-holiday.dto';
import { OrganizationHolidayMappingService } from '../mapping/organization-holiday/organization-holiday-mapping.service';
export declare class HolidayService {
    private readonly repo;
    private readonly orgHolidayMappingService;
    constructor(repo: Repository<Holiday>, orgHolidayMappingService: OrganizationHolidayMappingService);
    private isDuplicateError;
    private ensureUnique;
    create(dto: CreateHolidayDto): Promise<any>;
    findAll(query?: QueryHolidayDto): Promise<Holiday[]>;
    findOne(id: string): Promise<Holiday>;
    update(id: string, dto: UpdateHolidayDto): Promise<Holiday>;
    remove(id: string): Promise<void>;
}
