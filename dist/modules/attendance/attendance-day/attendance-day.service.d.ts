import { Repository } from 'typeorm';
import { AttendanceDay } from './entities/attendance-day.entity';
import { CreateAttendanceDayDto } from './dto/create-attendance-day.dto';
import { UpdateAttendanceDayDto } from './dto/update-attendance-day.dto';
import { QueryAttendanceDayDto } from './dto/query-attendance-day.dto';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
import { LeaveRequest } from 'src/modules/leave/leave-request/entities/leave-request.entity';
import { AttendanceTimeEntry } from '../attendance-time-entry/entities/attendance-time-entry.entity';
export declare class AttendanceDayService {
    private readonly repo;
    private readonly leaveRepo;
    private readonly employeeRepo;
    private readonly timeEntryRepo;
    constructor(repo: Repository<AttendanceDay>, leaveRepo: Repository<LeaveRequest>, employeeRepo: Repository<Employee>, timeEntryRepo: Repository<AttendanceTimeEntry>);
    private isDuplicateError;
    private toDate;
    private parseTime;
    private minutesBetween;
    private ensureUnique;
    private normalizeStatus;
    create(dto: CreateAttendanceDayDto): Promise<any>;
    findAll(query?: QueryAttendanceDayDto): Promise<AttendanceDay[]>;
    findOne(id: string): Promise<AttendanceDay>;
    update(id: string, dto: UpdateAttendanceDayDto): Promise<AttendanceDay>;
    remove(id: string): Promise<void>;
    consolidateDailyAttendance(date: string): Promise<void>;
}
