import { AttendanceCorrectionService } from './attendance-correction.service';
import { CreateAttendanceCorrectionDto } from './dto/create-attendance-correction.dto';
import { UpdateAttendanceCorrectionDto } from './dto/update-attendance-correction.dto';
import { SubmitAttendanceCorrectionDto } from './dto/submit-attendance-correction.dto';
import { QueryAttendanceCorrectionDto } from './dto/query-attendance-correction.dto';
import { ReviewAttendanceCorrectionDto } from './dto/review-attendance-correction.dto';
import { CancelAttendanceCorrectionDto } from './dto/cancel-attendance-correction.dto';
export declare class AttendanceCorrectionController {
    private readonly service;
    constructor(service: AttendanceCorrectionService);
    create(dto: CreateAttendanceCorrectionDto): Promise<import("./entities/attendance-correction.entity").AttendanceCorrection>;
    findAll(query: QueryAttendanceCorrectionDto): Promise<import("./entities/attendance-correction.entity").AttendanceCorrection[]>;
    findOne(id: string): Promise<import("./entities/attendance-correction.entity").AttendanceCorrection>;
    update(id: string, dto: UpdateAttendanceCorrectionDto): Promise<import("./entities/attendance-correction.entity").AttendanceCorrection>;
    submit(id: string, dto: SubmitAttendanceCorrectionDto): Promise<import("./entities/attendance-correction.entity").AttendanceCorrection>;
    review(id: string, dto: ReviewAttendanceCorrectionDto): Promise<import("./entities/attendance-correction.entity").AttendanceCorrection>;
    cancel(id: string, dto: CancelAttendanceCorrectionDto): Promise<import("./entities/attendance-correction.entity").AttendanceCorrection>;
}
