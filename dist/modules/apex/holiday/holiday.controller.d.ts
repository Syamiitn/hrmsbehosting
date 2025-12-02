import { HolidayService } from './holiday.service';
import { CreateHolidayDto } from './dto/create-holiday.dto';
import { UpdateHolidayDto } from './dto/update-holiday.dto';
import { QueryHolidayDto } from './dto/query-holiday.dto';
export declare class HolidayController {
    private readonly service;
    constructor(service: HolidayService);
    create(dto: CreateHolidayDto): Promise<any>;
    findAll(query: QueryHolidayDto): Promise<import("./entities/holiday.entity").Holiday[]>;
    findOne(id: string): Promise<import("./entities/holiday.entity").Holiday>;
    update(id: string, dto: UpdateHolidayDto): Promise<import("./entities/holiday.entity").Holiday>;
    remove(id: string): Promise<void>;
}
