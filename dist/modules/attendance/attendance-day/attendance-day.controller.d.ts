import { AttendanceDayService } from './attendance-day.service';
import { CreateAttendanceDayDto } from './dto/create-attendance-day.dto';
import { UpdateAttendanceDayDto } from './dto/update-attendance-day.dto';
import { QueryAttendanceDayDto } from './dto/query-attendance-day.dto';
export declare class AttendanceDayController {
    private readonly service;
    constructor(service: AttendanceDayService);
    create(dto: CreateAttendanceDayDto): Promise<any>;
    findAll(query: QueryAttendanceDayDto): Promise<import("./entities/attendance-day.entity").AttendanceDay[]>;
    findOne(id: string): Promise<import("./entities/attendance-day.entity").AttendanceDay>;
    update(id: string, dto: UpdateAttendanceDayDto): Promise<import("./entities/attendance-day.entity").AttendanceDay>;
    remove(id: string): Promise<void>;
    cronTrigger(date: string): Promise<void>;
}
