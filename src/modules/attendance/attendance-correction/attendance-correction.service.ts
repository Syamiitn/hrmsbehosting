import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository, Not } from 'typeorm';
import {
  AttendanceCorrection,
  AttendanceCorrectionStage,
  AttendanceCorrectionStatus,
  AttendanceCorrectionType,
} from './entities/attendance-correction.entity';
import { CreateAttendanceCorrectionDto } from './dto/create-attendance-correction.dto';
import { UpdateAttendanceCorrectionDto } from './dto/update-attendance-correction.dto';
import { SubmitAttendanceCorrectionDto } from './dto/submit-attendance-correction.dto';
import {
  AttendanceCorrectionDecision,
  ReviewAttendanceCorrectionDto,
} from './dto/review-attendance-correction.dto';
import { QueryAttendanceCorrectionDto } from './dto/query-attendance-correction.dto';
import { CancelAttendanceCorrectionDto } from './dto/cancel-attendance-correction.dto';
import { calculateMetricsUsingShift } from '../helpers/attendance-metrics.helper';
import {
  AttendanceDay,
  AttendanceStatus,
} from '../attendance-day/entities/attendance-day.entity';
import { ConfigService } from '@nestjs/config';
import { MailService } from '../helpers/attendance-email-service';

@Injectable()
export class AttendanceCorrectionService {
  constructor(
    private readonly config: ConfigService,
    private readonly emailService: MailService,
    @InjectRepository(AttendanceCorrection)
    private readonly repo: Repository<AttendanceCorrection>,
    @InjectRepository(AttendanceDay)
    private readonly attendanceDayRepo: Repository<AttendanceDay>,
  ) {}

  private ensureTimePresence(dto: {
    correctionType: AttendanceCorrectionType | string;
    requestedCheckInTime?: string;
    requestedCheckOutTime?: string;
  }) {
    if (
      dto.correctionType === AttendanceCorrectionType.MISSING_IN &&
      !dto.requestedCheckInTime
    ) {
      throw new BadRequestException(
        'requestedCheckInTime is required for MISSING_IN requests',
      );
    }
    if (
      dto.correctionType === AttendanceCorrectionType.MISSING_OUT &&
      !dto.requestedCheckOutTime
    ) {
      throw new BadRequestException(
        'requestedCheckOutTime is required for MISSING_OUT requests',
      );
    }
  }

  private determineInitialStage(
    managerApproverId?: string | null,
    hrApproverId?: string | null,
  ): AttendanceCorrectionStage {
    if (managerApproverId) return AttendanceCorrectionStage.MANAGER;
    if (hrApproverId) return AttendanceCorrectionStage.HR;
    throw new BadRequestException(
      'At least one approver (manager or HR) must be provided',
    );
  }

  // async create(
  //   dto: CreateAttendanceCorrectionDto,
  // ): Promise<AttendanceCorrection> {
  //   try {
  //     this.ensureTimePresence(dto);
  //     const initialStage = this.determineInitialStage(
  //       dto.managerApproverId,
  //       dto.hrApproverId,
  //     );
  //     const shouldSubmit = dto.submit ?? false;
  //     const status = shouldSubmit
  //       ? initialStage === AttendanceCorrectionStage.MANAGER
  //         ? AttendanceCorrectionStatus.PENDING_MANAGER
  //         : AttendanceCorrectionStatus.PENDING_HR
  //       : AttendanceCorrectionStatus.DRAFT;
  //     const stage = shouldSubmit ? initialStage : AttendanceCorrectionStage.EMPLOYEE;
  //     const currentAssigneeId = shouldSubmit
  //       ? initialStage === AttendanceCorrectionStage.MANAGER
  //         ? dto.managerApproverId ?? null
  //         : dto.hrApproverId ?? null
  //       : null;

  //     const entity = this.repo.create({
  //       ...dto,
  //       status,
  //       currentStage: stage,
  //       currentAssigneeId,
  //       submittedAt: shouldSubmit ? new Date() : null,
  //     });
  //     return await this.repo.save(entity);
  //   } catch (err) {
  //     if (err instanceof BadRequestException) throw err;
  //     throw new InternalServerErrorException(
  //       'Failed to create correction request',
  //     );
  //   }
  // }
  private parseTime(t?: string | null): { h: number; m: number } | null {
    if (!t) return null;
    const m = /^([0-1]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(t);
    if (!m)
      throw new BadRequestException('Invalid time format, expected HH:MM[:SS]');
    return { h: parseInt(m[1], 10), m: parseInt(m[2], 10) };
  }

  async create(
    dto: CreateAttendanceCorrectionDto,
  ): Promise<AttendanceCorrection> {
    try {
      this.ensureTimePresence(dto);
       //Block future dates
    const today = new Date();
    const requestDate = new Date(dto.date);
 
    if (requestDate > today) {
      throw new BadRequestException("Correction cannot be applied for a future date.");
    }
    // ---- TIME VALIDATION (same pattern as minutesBetween) ----

const checkIn = dto.requestedCheckInTime;

const checkOut = dto.requestedCheckOutTime;
 
const inParsed = this.parseTime(checkIn);

const outParsed = this.parseTime(checkOut);
 
if (!inParsed || !outParsed) {

  throw new BadRequestException("Invalid check-in or check-out time format.");

}
 
// Convert to minutes from midnight

const inMinutes = inParsed.h * 60 + inParsed.m;

const outMinutes = outParsed.h * 60 + outParsed.m;
 
// Reject if checkout < checkin
if (inMinutes > outMinutes) {
    throw new BadRequestException(
      "Check-in time cannot be greater than check-out time."
    );
  }

if (outMinutes < inMinutes) {

  throw new BadRequestException(

    "Check-out time cannot be before check-in time."

  );

}

      const [year, month] = dto.date.split("-");


      const monthStart = `${year}-${month}-01`;
const lastDay = new Date(Number(year), Number(month), 0).getDate();
const monthEnd = `${year}-${month}-${lastDay}`;


      console.log('monthStart:', monthStart);
      console.log('monthEnd:', monthEnd);
      // Check if a correction request already exists for this employee on the same date
      const existingCorrection = await this.repo.findOne({
        where: {
          employeeId: dto.employeeId,
          date: dto.date,
          status: Not(AttendanceCorrectionStatus.CANCELLED), // ignore cancelled ones
        },
      });

      if (existingCorrection) {
        throw new BadRequestException(
          `A correction request for date ${dto.date} already exists.`,
        );
      }
      // emploee
      const employeeCorrectionCount = await this.repo.count({
        where: {
          employeeId: dto.employeeId,
          date: Between(monthStart, monthEnd),
          status: Not(AttendanceCorrectionStatus.CANCELLED),
        },
      });
      console.log(employeeCorrectionCount);

      const maxCORRECTIONS = this.config.get<number>('app.max_corrections', 6);

      if (employeeCorrectionCount >= maxCORRECTIONS) {
        throw new BadRequestException(
          `You have reached the maximum correction limit (${maxCORRECTIONS}) for this month.`,
        );
      }

      const approvedCount = await this.repo.count({
        where: {
          managerApproverId: dto.managerApproverId,
          isManagerApproval: true,
          date: Between(monthStart, monthEnd),
          employeeId: dto.employeeId,
          status: Not(AttendanceCorrectionStatus.CANCELLED),
        },
      });
      console.log(approvedCount)
      // Update manager approval based on totalDays
      const maxAPPROVALS = this.config.get<number>('app.max_approvals', 3);
      console.log(maxAPPROVALS);
      if (approvedCount > maxAPPROVALS) {
        dto.isManagerApproval = false;
      }

      if (employeeCorrectionCount >= maxCORRECTIONS) {
        throw new BadRequestException(
          `You have reached the maximum correction limit (${maxCORRECTIONS}) for this month.`,
        );
      }

      const status = dto.status ?? AttendanceCorrectionStatus.PENDING;

      const entity = this.repo.create({
        ...dto,
        status,
      });
      return await this.repo.save(entity);
    } catch (err) {
      if (err instanceof BadRequestException) throw err;
      throw new InternalServerErrorException(
        'Failed to create correction request',
      );
    }
  }

  async findAll(
    query: QueryAttendanceCorrectionDto = {} as QueryAttendanceCorrectionDto,
  ): Promise<AttendanceCorrection[]> {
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

      if (
        query.isManagerApproval !== undefined &&
        query.isManagerApproval !== null
      ) {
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

        qb.andWhere(
          `(personalDetails.firstName LIKE :search 
      OR personalDetails.lastName LIKE :search
      OR correction.reason LIKE :search)`,
          { search },
        );
      }

      if (query.page && query.limit) {
        qb.skip((query.page - 1) * query.limit);
        qb.take(query.limit);
      }

      qb.orderBy('correction.createdAt', 'DESC');

      return await qb.getMany();
    } catch (err) {
      console.log(err);
      throw new InternalServerErrorException(
        'Failed to fetch correction requests',
      );
    }
  }

  async findOne(id: string): Promise<AttendanceCorrection> {
    const entity = await this.repo.findOne({
      where: { id },
      relations: ['employee'],
    });
    if (!entity)
      throw new NotFoundException('Attendance correction request not found');
    return entity;
  }

  // async update(
  //   id: string,
  //   dto: UpdateAttendanceCorrectionDto,
  // ): Promise<AttendanceCorrection> {
  //   try {
  //     const existing = await this.findOne(id);
  //     if (existing.status !== AttendanceCorrectionStatus.DRAFT) {
  //       throw new ConflictException(
  //         'Only draft requests can be updated by employees',
  //       );
  //     }
  //     if (dto.managerApproverId || dto.hrApproverId) {
  //       this.determineInitialStage(
  //         dto.managerApproverId ?? existing.managerApproverId,
  //         dto.hrApproverId ?? existing.hrApproverId,
  //       );
  //     }
  //     if (dto.correctionType) {
  //       this.ensureTimePresence({
  //         correctionType: dto.correctionType,
  //         requestedCheckInTime:
  //           dto.requestedCheckInTime ?? existing.requestedCheckInTime ?? undefined,
  //         requestedCheckOutTime:
  //           dto.requestedCheckOutTime ?? existing.requestedCheckOutTime ?? undefined,
  //       });
  //     }

  //     const updated = await this.repo.preload({
  //       id,
  //       ...dto,
  //     });
  //     if (!updated)
  //       throw new NotFoundException('Attendance correction request not found');
  //     return await this.repo.save(updated);
  //   } catch (err) {
  //     if (
  //       err instanceof BadRequestException ||
  //       err instanceof ConflictException ||
  //       err instanceof NotFoundException
  //     )
  //       throw err;
  //     throw new InternalServerErrorException('Failed to update request');
  //   }
  // }
  //new changes
  async update(
    id: string,
    dto: UpdateAttendanceCorrectionDto,
  ): Promise<AttendanceCorrection> {
    try {
      const existing = await this.findOne(id);
      if (existing.status !== AttendanceCorrectionStatus.PENDING) {
        throw new ConflictException('Only pending requests can be updated');
      }
      if (dto.correctionType) {
        this.ensureTimePresence({
          correctionType: dto.correctionType,
          requestedCheckInTime:
            dto.requestedCheckInTime ??
            existing.requestedCheckInTime ??
            undefined,
          requestedCheckOutTime:
            dto.requestedCheckOutTime ??
            existing.requestedCheckOutTime ??
            undefined,
        });
      }
      if (dto.status === AttendanceCorrectionStatus.APPROVED) {
        const job =
          existing.employee.jobDetails?.find((j) => j.isActive) ??
          existing.employee.jobDetails?.[0] ??
          null;

        const workTimings = job?.workTimings ?? null;

        const corrected = await calculateMetricsUsingShift(
          dto.requestedCheckInTime ?? null,
          dto.requestedCheckOutTime ?? null,
          workTimings,
          10,
        );
        console.log(corrected);
        // Find the attendance day record for that employee and date
        const attendanceDay = await this.attendanceDayRepo.findOne({
          where: {
            employeeId: dto.employeeId,
            date: dto.date,
          },
        });

        if (!attendanceDay) {
          throw new NotFoundException(
            'Attendance record not found for this date',
          );
        }

        // Update the record with corrected metrics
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
        attendanceDay.status = corrected.status ?? AttendanceStatus.ABSENT;

        // Save the updated record
      }
      // Determine Approver Role
      const jobDetail = existing.employee.jobDetails?.[0];
      const approverRole = dto.hrApproverId ? 'HR' : 'Manager';

      // Determine Approver Name
      const approverName = dto.hrApproverId
        ? (jobDetail?.hr ?? null)
        : (jobDetail?.manager ?? null);
      // Build Email Details
      const details = {
        correctionId: id,
        status: dto.status ?? null,
        requestedClockInTime: dto.requestedCheckInTime ?? null,
        requestedClockOutTime: dto.requestedCheckOutTime ?? null,
        date: dto.date ?? null,
        approverRole,
        approverName,
        employeeName:
          existing.employee.personalDetails?.displayName ?? 'Employee',
      };

      // Receiver Email
      const to = jobDetail?.workEmail ?? '';

      if (to.length > 0) {
        await this.emailService.sendCorrectionStatusUpdate(to, details);
      }

      const updated = await this.repo.preload({
        id,
        ...dto,
        approvedAt:
          dto.status === AttendanceCorrectionStatus.APPROVED
            ? new Date()
            : existing.approvedAt,
      });
      if (!updated)
        throw new NotFoundException('Attendance correction request not found');
      return await this.repo.save(updated);
    } catch (err) {
      if (
        err instanceof BadRequestException ||
        err instanceof ConflictException ||
        err instanceof NotFoundException
      )
        throw err;
      throw new InternalServerErrorException('Failed to update request');
    }
  }

  async submit(
    id: string,
    dto: SubmitAttendanceCorrectionDto,
  ): Promise<AttendanceCorrection> {
    try {
      const existing = await this.findOne(id);
      if (existing.status !== AttendanceCorrectionStatus.DRAFT) {
        throw new ConflictException('Only draft requests can be submitted');
      }
      if (existing.submittedByUserId !== dto.submitterId) {
        throw new ConflictException(
          'Only the submitter can submit this request',
        );
      }
      const initialStage = this.determineInitialStage(
        existing.managerApproverId ?? undefined,
        existing.hrApproverId ?? undefined,
      );
      existing.status =
        initialStage === AttendanceCorrectionStage.MANAGER
          ? AttendanceCorrectionStatus.PENDING_MANAGER
          : AttendanceCorrectionStatus.PENDING_HR;
      existing.currentStage = initialStage;
      existing.currentAssigneeId =
        initialStage === AttendanceCorrectionStage.MANAGER
          ? (existing.managerApproverId ?? null)
          : (existing.hrApproverId ?? null);
      existing.submittedAt = new Date();
      return await this.repo.save(existing);
    } catch (err) {
      if (
        err instanceof ConflictException ||
        err instanceof BadRequestException ||
        err instanceof NotFoundException
      )
        throw err;
      throw new InternalServerErrorException('Failed to submit request');
    }
  }

  async cancel(
    id: string,
    dto: CancelAttendanceCorrectionDto,
  ): Promise<AttendanceCorrection> {
    try {
      const actorId = dto.actorId;
      if (!actorId) {
        throw new BadRequestException('actorId is required to cancel');
      }
      const existing = await this.findOne(id);
      if (
        ![
          AttendanceCorrectionStatus.PENDING,
          AttendanceCorrectionStatus.PENDING_MANAGER,
          AttendanceCorrectionStatus.PENDING_HR,
        ].includes(existing.status)
      ) {
        throw new ConflictException('Only pending requests can be cancelled');
      }
      if (
        existing.employeeId !== actorId &&
        existing.submittedByUserId !== actorId
      ) {
        throw new ConflictException('Only owner can cancel this request');
      }
      existing.status = AttendanceCorrectionStatus.CANCELLED;
      existing.currentStage = AttendanceCorrectionStage.NONE;
      existing.currentAssigneeId = null;
      existing.cancelledAt = new Date();
      existing.cancelledByUserId = actorId;
      return await this.repo.save(existing);
    } catch (err) {
      if (err instanceof ConflictException || err instanceof NotFoundException)
        throw err;
      throw new InternalServerErrorException('Failed to cancel request');
    }
  }

  async review(
    id: string,
    dto: ReviewAttendanceCorrectionDto,
  ): Promise<AttendanceCorrection> {
    try {
      const request = await this.findOne(id);
      if (
        request.status !== AttendanceCorrectionStatus.PENDING_MANAGER &&
        request.status !== AttendanceCorrectionStatus.PENDING_HR
      ) {
        throw new ConflictException('Request is not awaiting review');
      }

      if (
        dto.reviewerRole === AttendanceCorrectionStage.MANAGER &&
        request.status !== AttendanceCorrectionStatus.PENDING_MANAGER
      ) {
        throw new ConflictException('Request is not pending manager review');
      }
      if (
        dto.reviewerRole === AttendanceCorrectionStage.HR &&
        request.status !== AttendanceCorrectionStatus.PENDING_HR
      ) {
        throw new ConflictException('Request is not pending HR review');
      }

      if (
        dto.reviewerRole === AttendanceCorrectionStage.MANAGER &&
        request.managerApproverId &&
        request.managerApproverId !== dto.reviewerId
      ) {
        throw new ConflictException('Only assigned manager can review');
      }
      if (
        dto.reviewerRole === AttendanceCorrectionStage.HR &&
        request.hrApproverId &&
        request.hrApproverId !== dto.reviewerId
      ) {
        throw new ConflictException('Only assigned HR can review');
      }

      if (dto.decision === AttendanceCorrectionDecision.REJECT) {
        request.status = AttendanceCorrectionStatus.REJECTED;
        request.currentStage = AttendanceCorrectionStage.NONE;
        request.currentAssigneeId = null;
        request.rejectionReason = dto.comment ?? null;
        request.decisionComment = dto.comment ?? null;
        if (dto.reviewerRole === AttendanceCorrectionStage.MANAGER) {
          request.managerReviewerId = dto.reviewerId;
          request.managerReviewedAt = new Date();
        } else {
          request.hrReviewerId = dto.reviewerId;
          request.hrReviewedAt = new Date();
        }
        return await this.repo.save(request);
      }

      // APPROVE flow
      if (dto.reviewerRole === AttendanceCorrectionStage.MANAGER) {
        request.managerReviewerId = dto.reviewerId;
        request.managerReviewedAt = new Date();
        request.decisionComment = dto.comment ?? null;
        if (request.hrApproverId) {
          request.status = AttendanceCorrectionStatus.PENDING_HR;
          request.currentStage = AttendanceCorrectionStage.HR;
          request.currentAssigneeId = request.hrApproverId;
        } else {
          request.status = AttendanceCorrectionStatus.APPROVED;
          request.currentStage = AttendanceCorrectionStage.NONE;
          request.currentAssigneeId = null;
          request.approvedAt = new Date();
        }
      } else if (dto.reviewerRole === AttendanceCorrectionStage.HR) {
        request.hrReviewerId = dto.reviewerId;
        request.hrReviewedAt = new Date();
        request.decisionComment = dto.comment ?? null;
        request.status = AttendanceCorrectionStatus.APPROVED;
        request.currentStage = AttendanceCorrectionStage.NONE;
        request.currentAssigneeId = null;
        request.approvedAt = new Date();
      }

      return await this.repo.save(request);
    } catch (err) {
      if (
        err instanceof ConflictException ||
        err instanceof NotFoundException ||
        err instanceof BadRequestException
      )
        throw err;
      throw new InternalServerErrorException('Failed to review request');
    }
  }
}
