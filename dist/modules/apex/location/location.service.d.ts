import { Repository } from 'typeorm';
import { Location } from './entities/location.entity';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { QueryLocationDto } from './dto/query-location.dto';
export declare class LocationService {
    private readonly repo;
    constructor(repo: Repository<Location>);
    private isDuplicateError;
    private ensureUniqueFields;
    create(dto: CreateLocationDto): Promise<any>;
    findAll(query?: QueryLocationDto): Promise<Location[]>;
    findOne(id: string): Promise<Location>;
    update(id: string, dto: UpdateLocationDto): Promise<Location>;
    remove(id: string): Promise<void>;
}
