import { Repository } from 'typeorm';
import { Shift } from './entities/shift.entity';
import { CreateShiftDto } from './dto/create-shift.dto';
import { UpdateShiftDto } from './dto/update-shift.dto';
import { QueryShiftDto } from './dto/query-shift.dto';
import { OrganizationShiftMappingService } from '../mapping/organization-shift/organization-shift-mapping.service';
export declare class ShiftService {
    private readonly repo;
    private readonly OrganizationShiftMapping;
    constructor(repo: Repository<Shift>, OrganizationShiftMapping: OrganizationShiftMappingService);
    private isDuplicateError;
    private parseTime;
    private computeDurationMinutes;
    private ensureUniqueFields;
    create(dto: CreateShiftDto): Promise<any>;
    findAll(query?: QueryShiftDto): Promise<Shift[]>;
    findOne(id: string): Promise<Shift>;
    update(id: string, dto: UpdateShiftDto): Promise<Shift>;
    remove(id: string): Promise<void>;
}
