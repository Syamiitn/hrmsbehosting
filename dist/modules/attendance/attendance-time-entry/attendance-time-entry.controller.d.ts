import { AttendanceTimeEntryService } from './attendance-time-entry.service';
import { CreateAttendanceTimeEntryDto } from './dto/create-attendance-time-entry.dto';
import { UpdateAttendanceTimeEntryDto } from './dto/update-attendance-time-entry.dto';
import { QueryAttendanceTimeEntryDto } from './dto/query-attendance-time-entry.dto';
export declare class AttendanceTimeEntryController {
    private readonly service;
    constructor(service: AttendanceTimeEntryService);
    create(dto: CreateAttendanceTimeEntryDto): Promise<any>;
    findAll(query: QueryAttendanceTimeEntryDto): Promise<import("./entities/attendance-time-entry.entity").AttendanceTimeEntry[]>;
    findOne(id: string): Promise<import("./entities/attendance-time-entry.entity").AttendanceTimeEntry>;
    update(id: string, dto: UpdateAttendanceTimeEntryDto): Promise<import("./entities/attendance-time-entry.entity").AttendanceTimeEntry>;
    remove(id: string): Promise<void>;
}
