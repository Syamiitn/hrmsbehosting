import { Repository } from 'typeorm';
import { AttendanceCorrection } from './entities/attendance-correction.entity';
import { CreateAttendanceCorrectionDto } from './dto/create-attendance-correction.dto';
import { UpdateAttendanceCorrectionDto } from './dto/update-attendance-correction.dto';
import { SubmitAttendanceCorrectionDto } from './dto/submit-attendance-correction.dto';
import { ReviewAttendanceCorrectionDto } from './dto/review-attendance-correction.dto';
import { QueryAttendanceCorrectionDto } from './dto/query-attendance-correction.dto';
import { CancelAttendanceCorrectionDto } from './dto/cancel-attendance-correction.dto';
import { AttendanceDay } from '../attendance-day/entities/attendance-day.entity';
import { ConfigService } from '@nestjs/config';
import { MailService } from '../helpers/attendance-email-service';
export declare class AttendanceCorrectionService {
    private readonly config;
    private readonly emailService;
    private readonly repo;
    private readonly attendanceDayRepo;
    constructor(config: ConfigService, emailService: MailService, repo: Repository<AttendanceCorrection>, attendanceDayRepo: Repository<AttendanceDay>);
    private ensureTimePresence;
    private determineInitialStage;
    private parseTime;
    create(dto: CreateAttendanceCorrectionDto): Promise<AttendanceCorrection>;
    findAll(query?: QueryAttendanceCorrectionDto): Promise<AttendanceCorrection[]>;
    findOne(id: string): Promise<AttendanceCorrection>;
    update(id: string, dto: UpdateAttendanceCorrectionDto): Promise<AttendanceCorrection>;
    submit(id: string, dto: SubmitAttendanceCorrectionDto): Promise<AttendanceCorrection>;
    cancel(id: string, dto: CancelAttendanceCorrectionDto): Promise<AttendanceCorrection>;
    review(id: string, dto: ReviewAttendanceCorrectionDto): Promise<AttendanceCorrection>;
}
