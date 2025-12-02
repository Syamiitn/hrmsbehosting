import { CalendarService } from './calendar.service';
import { CreateCalendarDto } from './dto/create-calendar.dto';
import { UpdateCalendarDto } from './dto/update-calendar.dto';
import { QueryCalendarDto } from './dto/query-calendar.dto';
export declare class CalendarController {
    private readonly service;
    constructor(service: CalendarService);
    create(dto: CreateCalendarDto): Promise<any>;
    findAll(query: QueryCalendarDto): Promise<import("./entities/calendar.entity").Calendar[]>;
    findOne(id: string): Promise<import("./entities/calendar.entity").Calendar>;
    update(id: string, dto: UpdateCalendarDto): Promise<import("./entities/calendar.entity").Calendar>;
    remove(id: string): Promise<void>;
}
