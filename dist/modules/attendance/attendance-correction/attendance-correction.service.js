"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceCorrectionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const attendance_correction_entity_1 = require("./entities/attendance-correction.entity");
const review_attendance_correction_dto_1 = require("./dto/review-attendance-correction.dto");
const attendance_metrics_helper_1 = require("../helpers/attendance-metrics.helper");
const attendance_day_entity_1 = require("../attendance-day/entities/attendance-day.entity");
const config_1 = require("@nestjs/config");
const attendance_email_service_1 = require("../helpers/attendance-email-service");
let AttendanceCorrectionService = class AttendanceCorrectionService {
    config;
    emailService;
    repo;
    attendanceDayRepo;
    constructor(config, emailService, repo, attendanceDayRepo) {
        this.config = config;
        this.emailService = emailService;
        this.repo = repo;
        this.attendanceDayRepo = attendanceDayRepo;
    }
    ensureTimePresence(dto) {
        if (dto.correctionType === attendance_correction_entity_1.AttendanceCorrectionType.MISSING_IN &&
            !dto.requestedCheckInTime) {
            throw new common_1.BadRequestException('requestedCheckInTime is required for MISSING_IN requests');
        }
        if (dto.correctionType === attendance_correction_entity_1.AttendanceCorrectionType.MISSING_OUT &&
            !dto.requestedCheckOutTime) {
            throw new common_1.BadRequestException('requestedCheckOutTime is required for MISSING_OUT requests');
        }
    }
    determineInitialStage(managerApproverId, hrApproverId) {
        if (managerApproverId)
            return attendance_correction_entity_1.AttendanceCorrectionStage.MANAGER;
        if (hrApproverId)
            return attendance_correction_entity_1.AttendanceCorrectionStage.HR;
        throw new common_1.BadRequestException('At least one approver (manager or HR) must be provided');
    }
    parseTime(t) {
        if (!t)
            return null;
        const m = /^([0-1]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(t);
        if (!m)
            throw new common_1.BadRequestException('Invalid time format, expected HH:MM[:SS]');
        return { h: parseInt(m[1], 10), m: parseInt(m[2], 10) };
    }
    async create(dto) {
        try {
            this.ensureTimePresence(dto);
            const today = new Date();
            const requestDate = new Date(dto.date);
            if (requestDate > today) {
                throw new common_1.BadRequestException("Correction cannot be applied for a future date.");
            }
            const checkIn = dto.requestedCheckInTime;
            const checkOut = dto.requestedCheckOutTime;
            const inParsed = this.parseTime(checkIn);
            const outParsed = this.parseTime(checkOut);
            if (!inParsed || !outParsed) {
                throw new common_1.BadRequestException("Invalid check-in or check-out time format.");
            }
            const inMinutes = inParsed.h * 60 + inParsed.m;
            const outMinutes = outParsed.h * 60 + outParsed.m;
            if (inMinutes > outMinutes) {
                throw new common_1.BadRequestException("Check-in time cannot be greater than check-out time.");
            }
            if (outMinutes < inMinutes) {
                throw new common_1.BadRequestException("Check-out time cannot be before check-in time.");
            }
            const [year, month] = dto.date.split("-");
            const monthStart = `${year}-${month}-01`;
            const lastDay = new Date(Number(year), Number(month), 0).getDate();
            const monthEnd = `${year}-${month}-${lastDay}`;
            console.log('monthStart:', monthStart);
            console.log('monthEnd:', monthEnd);
            const existingCorrection = await this.repo.findOne({
                where: {
                    employeeId: dto.employeeId,
                    date: dto.date,
                    status: (0, typeorm_2.Not)(attendance_correction_entity_1.AttendanceCorrectionStatus.CANCELLED),
                },
            });
            if (existingCorrection) {
                throw new common_1.BadRequestException(`A correction request for date ${dto.date} already exists.`);
            }
            const employeeCorrectionCount = await this.repo.count({
                where: {
                    employeeId: dto.employeeId,
                    date: (0, typeorm_2.Between)(monthStart, monthEnd),
                    status: (0, typeorm_2.Not)(attendance_correction_entity_1.AttendanceCorrectionStatus.CANCELLED),
                },
            });
            console.log(employeeCorrectionCount);
            const maxCORRECTIONS = this.config.get('app.max_corrections', 6);
            if (employeeCorrectionCount >= maxCORRECTIONS) {
                throw new common_1.BadRequestException(`You have reached the maximum correction limit (${maxCORRECTIONS}) for this month.`);
            }
            const approvedCount = await this.repo.count({
                where: {
                    managerApproverId: dto.managerApproverId,
                    isManagerApproval: true,
                    date: (0, typeorm_2.Between)(monthStart, monthEnd),
                    employeeId: dto.employeeId,
                    status: (0, typeorm_2.Not)(attendance_correction_entity_1.AttendanceCorrectionStatus.CANCELLED),
                },
            });
            console.log(approvedCount);
            const maxAPPROVALS = this.config.get('app.max_approvals', 3);
            console.log(maxAPPROVALS);
            if (approvedCount > maxAPPROVALS) {
                dto.isManagerApproval = false;
            }
            if (employeeCorrectionCount >= maxCORRECTIONS) {
                throw new common_1.BadRequestException(`You have reached the maximum correction limit (${maxCORRECTIONS}) for this month.`);
            }
            const status = dto.status ?? attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING;
            const entity = this.repo.create({
                ...dto,
                status,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create correction request');
        }
    }
    async findAll(query = {}) {
        try {
            const qb = this.repo
                .createQueryBuilder('correction')
                .leftJoinAndSelect('correction.employee', 'employee')
                .leftJoinAndSelect('employee.personalDetails', 'personalDetails')
                .leftJoinAndSelect('employee.jobDetails', 'jobDetails');
            if (query.employeeId) {
                qb.andWhere('correction.employeeId = :employeeId', {
                    employeeId: query.employeeId,
                });
            }
            if (query.departmentId) {
                qb.andWhere('jobDetails.departmentId = :departmentId', {
                    departmentId: query.departmentId,
                });
            }
            if (query.status) {
                qb.andWhere('correction.status = :status', {
                    status: query.status,
                });
            }
            if (query.stage) {
                qb.andWhere('correction.stage = :stage', {
                    stage: query.stage,
                });
            }
            if (query.assigneeId) {
                qb.andWhere('correction.assignedId = :assignedId', {
                    assignedId: query.assigneeId,
                });
            }
            if (query.hrId) {
                qb.andWhere('jobDetails.hrId = :hrId', {
                    hrId: query.hrId,
                });
            }
            if (query.managerId) {
                qb.andWhere('jobDetails.managerId = :managerId', {
                    managerId: query.managerId,
                });
            }
            if (query.isManagerApproval !== undefined &&
                query.isManagerApproval !== null) {
                qb.andWhere('correction.isManagerApproval = :isManagerApproval', {
                    isManagerApproval: query.isManagerApproval,
                });
            }
            if (query.dateFrom || query.dateTo) {
                qb.andWhere('correction.date BETWEEN :from AND :to', {
                    from: query.dateFrom ?? '0001-01-01',
                    to: query.dateTo ?? '9999-12-31',
                });
            }
            if (query.search) {
                const search = `%${query.search}%`;
                qb.andWhere(`(personalDetails.firstName LIKE :search 
      OR personalDetails.lastName LIKE :search
      OR correction.reason LIKE :search)`, { search });
            }
            if (query.page && query.limit) {
                qb.skip((query.page - 1) * query.limit);
                qb.take(query.limit);
            }
            qb.orderBy('correction.createdAt', 'DESC');
            return await qb.getMany();
        }
        catch (err) {
            console.log(err);
            throw new common_1.InternalServerErrorException('Failed to fetch correction requests');
        }
    }
    async findOne(id) {
        const entity = await this.repo.findOne({
            where: { id },
            relations: ['employee'],
        });
        if (!entity)
            throw new common_1.NotFoundException('Attendance correction request not found');
        return entity;
    }
    async update(id, dto) {
        try {
            const existing = await this.findOne(id);
            if (existing.status !== attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING) {
                throw new common_1.ConflictException('Only pending requests can be updated');
            }
            if (dto.correctionType) {
                this.ensureTimePresence({
                    correctionType: dto.correctionType,
                    requestedCheckInTime: dto.requestedCheckInTime ??
                        existing.requestedCheckInTime ??
                        undefined,
                    requestedCheckOutTime: dto.requestedCheckOutTime ??
                        existing.requestedCheckOutTime ??
                        undefined,
                });
            }
            if (dto.status === attendance_correction_entity_1.AttendanceCorrectionStatus.APPROVED) {
                const job = existing.employee.jobDetails?.find((j) => j.isActive) ??
                    existing.employee.jobDetails?.[0] ??
                    null;
                const workTimings = job?.workTimings ?? null;
                const corrected = await (0, attendance_metrics_helper_1.calculateMetricsUsingShift)(dto.requestedCheckInTime ?? null, dto.requestedCheckOutTime ?? null, workTimings, 10);
                console.log(corrected);
                const attendanceDay = await this.attendanceDayRepo.findOne({
                    where: {
                        employeeId: dto.employeeId,
                        date: dto.date,
                    },
                });
                if (!attendanceDay) {
                    throw new common_1.NotFoundException('Attendance record not found for this date');
                }
                attendanceDay.checkInTime =
                    dto.requestedCheckInTime ?? attendanceDay.checkInTime;
                attendanceDay.checkOutTime =
                    dto.requestedCheckOutTime ?? attendanceDay.checkOutTime;
                attendanceDay.workedMinutes = corrected.workedMinutes;
                attendanceDay.overtimeMinutes = corrected.overtimeMinutes;
                attendanceDay.lateMinutes = corrected.lateMinutes;
                attendanceDay.earlyLeaveMinutes = corrected.earlyLeaveMinutes;
                attendanceDay.correctionId = existing.id;
                attendanceDay.correctionBy = dto.correctionBy ?? null;
                attendanceDay.status = corrected.status ?? attendance_day_entity_1.AttendanceStatus.ABSENT;
            }
            const jobDetail = existing.employee.jobDetails?.[0];
            const approverRole = dto.hrApproverId ? 'HR' : 'Manager';
            const approverName = dto.hrApproverId
                ? (jobDetail?.hr ?? null)
                : (jobDetail?.manager ?? null);
            const details = {
                correctionId: id,
                status: dto.status ?? null,
                requestedClockInTime: dto.requestedCheckInTime ?? null,
                requestedClockOutTime: dto.requestedCheckOutTime ?? null,
                date: dto.date ?? null,
                approverRole,
                approverName,
                employeeName: existing.employee.personalDetails?.displayName ?? 'Employee',
            };
            const to = jobDetail?.workEmail ?? '';
            if (to.length > 0) {
                await this.emailService.sendCorrectionStatusUpdate(to, details);
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                approvedAt: dto.status === attendance_correction_entity_1.AttendanceCorrectionStatus.APPROVED
                    ? new Date()
                    : existing.approvedAt,
            });
            if (!updated)
                throw new common_1.NotFoundException('Attendance correction request not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException ||
                err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update request');
        }
    }
    async submit(id, dto) {
        try {
            const existing = await this.findOne(id);
            if (existing.status !== attendance_correction_entity_1.AttendanceCorrectionStatus.DRAFT) {
                throw new common_1.ConflictException('Only draft requests can be submitted');
            }
            if (existing.submittedByUserId !== dto.submitterId) {
                throw new common_1.ConflictException('Only the submitter can submit this request');
            }
            const initialStage = this.determineInitialStage(existing.managerApproverId ?? undefined, existing.hrApproverId ?? undefined);
            existing.status =
                initialStage === attendance_correction_entity_1.AttendanceCorrectionStage.MANAGER
                    ? attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING_MANAGER
                    : attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING_HR;
            existing.currentStage = initialStage;
            existing.currentAssigneeId =
                initialStage === attendance_correction_entity_1.AttendanceCorrectionStage.MANAGER
                    ? (existing.managerApproverId ?? null)
                    : (existing.hrApproverId ?? null);
            existing.submittedAt = new Date();
            return await this.repo.save(existing);
        }
        catch (err) {
            if (err instanceof common_1.ConflictException ||
                err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to submit request');
        }
    }
    async cancel(id, dto) {
        try {
            const actorId = dto.actorId;
            if (!actorId) {
                throw new common_1.BadRequestException('actorId is required to cancel');
            }
            const existing = await this.findOne(id);
            if (![
                attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING,
                attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING_MANAGER,
                attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING_HR,
            ].includes(existing.status)) {
                throw new common_1.ConflictException('Only pending requests can be cancelled');
            }
            if (existing.employeeId !== actorId &&
                existing.submittedByUserId !== actorId) {
                throw new common_1.ConflictException('Only owner can cancel this request');
            }
            existing.status = attendance_correction_entity_1.AttendanceCorrectionStatus.CANCELLED;
            existing.currentStage = attendance_correction_entity_1.AttendanceCorrectionStage.NONE;
            existing.currentAssigneeId = null;
            existing.cancelledAt = new Date();
            existing.cancelledByUserId = actorId;
            return await this.repo.save(existing);
        }
        catch (err) {
            if (err instanceof common_1.ConflictException || err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to cancel request');
        }
    }
    async review(id, dto) {
        try {
            const request = await this.findOne(id);
            if (request.status !== attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING_MANAGER &&
                request.status !== attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING_HR) {
                throw new common_1.ConflictException('Request is not awaiting review');
            }
            if (dto.reviewerRole === attendance_correction_entity_1.AttendanceCorrectionStage.MANAGER &&
                request.status !== attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING_MANAGER) {
                throw new common_1.ConflictException('Request is not pending manager review');
            }
            if (dto.reviewerRole === attendance_correction_entity_1.AttendanceCorrectionStage.HR &&
                request.status !== attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING_HR) {
                throw new common_1.ConflictException('Request is not pending HR review');
            }
            if (dto.reviewerRole === attendance_correction_entity_1.AttendanceCorrectionStage.MANAGER &&
                request.managerApproverId &&
                request.managerApproverId !== dto.reviewerId) {
                throw new common_1.ConflictException('Only assigned manager can review');
            }
            if (dto.reviewerRole === attendance_correction_entity_1.AttendanceCorrectionStage.HR &&
                request.hrApproverId &&
                request.hrApproverId !== dto.reviewerId) {
                throw new common_1.ConflictException('Only assigned HR can review');
            }
            if (dto.decision === review_attendance_correction_dto_1.AttendanceCorrectionDecision.REJECT) {
                request.status = attendance_correction_entity_1.AttendanceCorrectionStatus.REJECTED;
                request.currentStage = attendance_correction_entity_1.AttendanceCorrectionStage.NONE;
                request.currentAssigneeId = null;
                request.rejectionReason = dto.comment ?? null;
                request.decisionComment = dto.comment ?? null;
                if (dto.reviewerRole === attendance_correction_entity_1.AttendanceCorrectionStage.MANAGER) {
                    request.managerReviewerId = dto.reviewerId;
                    request.managerReviewedAt = new Date();
                }
                else {
                    request.hrReviewerId = dto.reviewerId;
                    request.hrReviewedAt = new Date();
                }
                return await this.repo.save(request);
            }
            if (dto.reviewerRole === attendance_correction_entity_1.AttendanceCorrectionStage.MANAGER) {
                request.managerReviewerId = dto.reviewerId;
                request.managerReviewedAt = new Date();
                request.decisionComment = dto.comment ?? null;
                if (request.hrApproverId) {
                    request.status = attendance_correction_entity_1.AttendanceCorrectionStatus.PENDING_HR;
                    request.currentStage = attendance_correction_entity_1.AttendanceCorrectionStage.HR;
                    request.currentAssigneeId = request.hrApproverId;
                }
                else {
                    request.status = attendance_correction_entity_1.AttendanceCorrectionStatus.APPROVED;
                    request.currentStage = attendance_correction_entity_1.AttendanceCorrectionStage.NONE;
                    request.currentAssigneeId = null;
                    request.approvedAt = new Date();
                }
            }
            else if (dto.reviewerRole === attendance_correction_entity_1.AttendanceCorrectionStage.HR) {
                request.hrReviewerId = dto.reviewerId;
                request.hrReviewedAt = new Date();
                request.decisionComment = dto.comment ?? null;
                request.status = attendance_correction_entity_1.AttendanceCorrectionStatus.APPROVED;
                request.currentStage = attendance_correction_entity_1.AttendanceCorrectionStage.NONE;
                request.currentAssigneeId = null;
                request.approvedAt = new Date();
            }
            return await this.repo.save(request);
        }
        catch (err) {
            if (err instanceof common_1.ConflictException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.BadRequestException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to review request');
        }
    }
};
exports.AttendanceCorrectionService = AttendanceCorrectionService;
exports.AttendanceCorrectionService = AttendanceCorrectionService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(attendance_correction_entity_1.AttendanceCorrection)),
    __param(3, (0, typeorm_1.InjectRepository)(attendance_day_entity_1.AttendanceDay)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        attendance_email_service_1.MailService,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AttendanceCorrectionService);
//# sourceMappingURL=attendance-correction.service.js.map