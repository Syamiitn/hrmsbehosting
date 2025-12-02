import { Repository } from 'typeorm';
import { AttendanceTimeEntry } from './entities/attendance-time-entry.entity';
import { CreateAttendanceTimeEntryDto } from './dto/create-attendance-time-entry.dto';
import { UpdateAttendanceTimeEntryDto } from './dto/update-attendance-time-entry.dto';
import { QueryAttendanceTimeEntryDto } from './dto/query-attendance-time-entry.dto';
export declare class AttendanceTimeEntryService {
    private readonly repo;
    constructor(repo: Repository<AttendanceTimeEntry>);
    private toDate;
    private parseTime;
    private minutesBetween;
    private ensureNoOverlap;
    private normalize;
    create(dto: CreateAttendanceTimeEntryDto): Promise<any>;
    findAll(query?: QueryAttendanceTimeEntryDto): Promise<AttendanceTimeEntry[]>;
    findOne(id: string): Promise<AttendanceTimeEntry>;
    update(id: string, dto: UpdateAttendanceTimeEntryDto): Promise<AttendanceTimeEntry>;
    remove(id: string): Promise<void>;
}
