import { LocationService } from './location.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { QueryLocationDto } from './dto/query-location.dto';
export declare class LocationController {
    private readonly service;
    constructor(service: LocationService);
    create(dto: CreateLocationDto): Promise<any>;
    findAll(query: QueryLocationDto): Promise<import("./entities/location.entity").Location[]>;
    findOne(id: string): Promise<import("./entities/location.entity").Location>;
    update(id: string, dto: UpdateLocationDto): Promise<import("./entities/location.entity").Location>;
    remove(id: string): Promise<void>;
}
