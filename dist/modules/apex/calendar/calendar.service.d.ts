import { Repository } from 'typeorm';
import { Calendar } from './entities/calendar.entity';
import { CreateCalendarDto } from './dto/create-calendar.dto';
import { UpdateCalendarDto } from './dto/update-calendar.dto';
import { QueryCalendarDto } from './dto/query-calendar.dto';
export declare class CalendarService {
    private readonly repo;
    constructor(repo: Repository<Calendar>);
    private isDuplicateError;
    private toDate;
    private validateDates;
    private ensureUniqueFields;
    create(dto: CreateCalendarDto): Promise<any>;
    findAll(query?: QueryCalendarDto): Promise<Calendar[]>;
    findOne(id: string): Promise<Calendar>;
    update(id: string, dto: UpdateCalendarDto): Promise<Calendar>;
    remove(id: string): Promise<void>;
}
