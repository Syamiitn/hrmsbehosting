import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Repository,
  In,
  LessThanOrEqual,
  MoreThanOrEqual,
  DataSource,
} from 'typeorm';
import {
  LeaveRequest,
  LeaveRequestStatus,
} from '../entities/leave-request.entity';
import { LeaveBalance } from '../../leave-balance/entities/leave-balance.entity';
import { OverlapPreviewDto } from './dto/overlap-preview.dto';
import { OverlapApplyDto } from './dto/overlap-apply.dto';
 
// =======================
// Types / Interfaces
// =======================
export interface OverlapPair {
  employeeId: string;
  requests: LeaveRequest[];
}
 
export interface VisualizationRange {
  startDate: string;
  endDate: string;
}
 
@Injectable()
export class OverlapResolverService {
  constructor(
    @InjectRepository(LeaveRequest)
    private readonly leaveRepo: Repository<LeaveRequest>,
 
    @InjectRepository(LeaveBalance)
    private readonly leaveBalanceRepo: Repository<LeaveBalance>,
 
    private readonly dataSource: DataSource,
  ) {}
 
  // =========================================================
  // Find all overlapping requests grouped by employee (optional hrId filter)
  // Returns: [{ employeeId, request: formattedLatestRequest }, ...]
  // =========================================================
  async findOverlappingRequests(hrId?: string) {
    const qb = this.leaveRepo
      .createQueryBuilder('lr')
      .leftJoin('employees', 'emp', 'emp.id = lr.employeeId')
      .leftJoin(
        'employee_personal_details',
        'pd',
        'pd.employeeId = emp.id',
      )
      .leftJoin('leave_types', 'lt', 'lt.id = lr.leaveTypeId')
      .leftJoin(
        'leave_balances',
        'lb',
        'lb.employeeId = lr.employeeId AND lb.leaveTypeId = lr.leaveTypeId',
      )
      .select([
        'lr.id AS id',
        'lr.startDate AS startDate',
        'lr.endDate AS endDate',
        'lr.totalDays AS totalDays',
        'lr.status AS status',
        'lr.reason AS reason',
        'lr.isHalfDay AS isHalfDay',
        'lr.approvedBy AS approvedBy',
        'lr.approvedAt AS approvedAt',
        'lr.isActive AS isActive',
        'lr.createdAt AS createdAt',
        'lr.updatedAt AS updatedAt',
        'lr.managerId AS managerId',
        'lr.hrId AS hrId',
        'lr.isManagerApproval AS isManagerApproval',
        'lr.ishrApproval AS ishrApproval',
 
        'emp.id AS employeeId',
        'pd.firstName AS firstName',
        'pd.lastName AS lastName',
        'pd.profilePicUrl AS profilePicUrl',
 
        'lt.id AS leaveTypeId',
        'lt.name AS leaveTypeName',
        'lb.totalDays AS totalDaysBalance',
        'lb.usedDays AS usedDaysBalance',
        'lb.carryForward AS carryforward',
      ])
      .where('lr.status IN (:...statuses)', {
        statuses: [LeaveRequestStatus.PENDING, LeaveRequestStatus.APPROVED],
      })
      .andWhere('lr.isActive = :active', { active: true })
      .orderBy('lr.employeeId', 'ASC')
      .addOrderBy('lr.startDate', 'ASC');
 
    if (hrId) qb.andWhere('lr.hrId = :hrId', { hrId });
 
    const rows = await qb.getRawMany();
 
    // group overlaps by employee (pairwise check)
    const map = new Map<string, any[]>();
 
    for (let i = 0; i < rows.length; i++) {
      const a = rows[i];
      for (let j = i + 1; j < rows.length; j++) {
        const b = rows[j];
 
        if (a.employeeId !== b.employeeId) continue;
 
        const isOverlap =
          a.startDate <= b.endDate && a.endDate >= b.startDate;
 
        if (isOverlap) {
          if (!map.has(a.employeeId)) map.set(a.employeeId, []);
          map.get(a.employeeId)!.push(a, b);
        }
      }
    }
 
    // convert map -> array and format single latest request per employee
    return Array.from(map.entries()).map(([employeeId, list]) => {
      const unique = Array.from(new Map(list.map(x => [x.id, x])).values());
 
      // latest by createdAt
      unique.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      const latest = unique[0];
 
      const formatted = {
        id: latest.id,
        startDate: latest.startDate,
        endDate: latest.endDate,
        totalDays: Number(latest.totalDays),
        status: latest.status,
        reason: latest.reason,
        isHalfDay: latest.isHalfDay,
        approvedBy: latest.approvedBy,
        approvedAt: latest.approvedAt,
        isActive: latest.isActive,
        createdAt: latest.createdAt,
        updatedAt: latest.updatedAt,
        managerId: latest.managerId,
        hrId: latest.hrId,
        isManagerApproval: latest.isManagerApproval,
        ishrApproval: latest.ishrApproval,
 
        employee: {
          id: latest.employeeId,
          firstName: latest.firstName,
          lastName: latest.lastName,
          profilePicUrl: latest.profilePicUrl,
        },
 
        leaveType: {
          id: latest.leaveTypeId,
          name: latest.leaveTypeName,
          totalDays: latest.totalDaysBalance ?? 0,
          usedDays: latest.usedDaysBalance ?? 0,
          carryforward: latest.carryforward ?? 0,
        },
      };
 
      return {
        employeeId,
        request: formatted,
      };
    });
  }
 
  // =========================================================
  // Find approved conflicts for a given request
  // =========================================================
  private async findConflicts(original: LeaveRequest): Promise<LeaveRequest[]> {
  const conflicts = await this.leaveRepo.find({
    where: {
      employeeId: original.employeeId,
      isActive: true,
      startDate: LessThanOrEqual(original.endDate),
      endDate: MoreThanOrEqual(original.startDate),
    },
  });
 
  // remove original request
  return conflicts.filter(c => c.id !== original.id);
}
 
 
 
 
  // =========================================================
  // Build visualization as ranges: original + each conflicting request
  // returns VisualizationRange[]
  // =========================================================
  private buildVisualization(original: LeaveRequest, conflicts: LeaveRequest[]): VisualizationRange[] {
    const allRanges: VisualizationRange[] = [];
 
    // original
    allRanges.push({
      startDate: original.startDate,
      endDate: original.endDate,
    });
 
    // each conflict
    for (const c of conflicts) {
      allRanges.push({
        startDate: c.startDate,
        endDate: c.endDate,
      });
    }
 
    return allRanges;
  }
 
  // =========================================================
  // Helper: (optional) build daily segments from ranges (not used in preview A)
  // kept for internal previewSplit logic if needed
  // =========================================================
  private buildSegments(days: VisualizationRange[]): { startDate: string; endDate: string }[] {
    const segments: { startDate: string; endDate: string }[] = [];
    if (!days || days.length === 0) return segments;
 
    // normalize sort by startDate ascending
    const sorted = [...days].sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
 
    let currentStart = sorted[0].startDate;
    let currentEnd = sorted[0].endDate;
 
    for (let i = 1; i < sorted.length; i++) {
      const r = sorted[i];
      const nextExpected = new Date(currentEnd);
      nextExpected.setDate(nextExpected.getDate() + 1);
      const nextDate = nextExpected.toISOString().slice(0, 10);
 
      // If next range starts on or immediately after currentEnd + 1 (continuous) extend; else flush
      if (r.startDate === nextDate) {
        // extend end to r.endDate
        currentEnd = r.endDate;
      } else {
        segments.push({ startDate: currentStart, endDate: currentEnd });
        currentStart = r.startDate;
        currentEnd = r.endDate;
      }
    }
 
    // push last
    if (currentStart && currentEnd) segments.push({ startDate: currentStart, endDate: currentEnd });
 
    return segments;
  }
 
  // =========================================================
  // PREVIEW helpers (split / trim / reject). These are used by apply preview logic
  // =========================================================
  private previewSplit(
    original: LeaveRequest,
    segments: { start: string; end: string }[] = [],
    visualization: VisualizationRange[] = [],
  ) {
    if (!Array.isArray(segments) || segments.length === 0)
      throw new BadRequestException('Segments required for split');
 
    const resultSegments = segments.map((seg) => {
      const days = this.calculateDays(seg.start, seg.end);
      return { start: seg.start, end: seg.end, days, hrStep: days > 3 };
    });
 
    return {
      original: {
        start: original.startDate,
        end: original.endDate,
        days: original.totalDays,
      },
      segments: resultSegments,
      deltas: this.computeSplitDeltas(original, resultSegments),
      payroll: this.computePayrollPeriods(resultSegments),
      warnings: [],
      visualization,
    };
  }
 
  private previewTrim(original: LeaveRequest, visualization: VisualizationRange[] = []) {
    const trimmed = this.calculateTrim(original);
 
    return {
      original: {
        start: original.startDate,
        end: original.endDate,
        days: original.totalDays,
      },
      segments: [trimmed],
      deltas: this.computeTrimDeltas(original, trimmed),
      payroll: this.computePayrollPeriods([trimmed]),
      warnings: [],
      visualization,
    };
  }
 
  private previewReject(original: LeaveRequest, visualization: VisualizationRange[] = []) {
    return {
      original: {
        start: original.startDate,
        end: original.endDate,
        days: original.totalDays,
      },
      segments: [],
      deltas: {
        credit: [{ type: original.leaveTypeId, days: Number(original.totalDays) }],
        debit: [],
      },
      payroll: [],
      warnings: ['Request will be fully removed'],
      visualization,
    };
  }
 
  // =========================================================
  // PREVIEW entry (FORMAT A)
  // Returns original + visualization (list of ranges) — frontend expects ranges only
  // =========================================================
  async preview(id: string) {
    const original = await this.leaveRepo.findOne({ where: { id } });
    if (!original) throw new BadRequestException('Leave request not found');
 
    const conflicts = await this.findConflicts(original);
    const visualization = this.buildVisualization(original, conflicts);
 
    return {
      original: {
        start: original.startDate,
        end: original.endDate,
        days: original.totalDays,
      },
      visualization, // array of { startDate, endDate } for original + each overlapping approved request
      segments: [],
      deltas: null,
      payroll: [],
      warnings: [],
    };
  }
 
  // =========================================================
  // APPLY — transactional: split / trim / reject
  // - reverses previous debit (if approved)
  // - cancels original
  // - creates child requests for split/trim and debits usedDays
  // =========================================================
  async apply(id: string, dto: OverlapApplyDto) {
    const original = await this.leaveRepo.findOne({ where: { id } });
    if (!original) throw new BadRequestException('Leave request not found');
 
    // determine action segments
    const actionSegments =
      dto.action === 'split'
        ? Array.isArray(dto.segments) ? dto.segments : []
        : dto.action === 'trim'
        ? [this.calculateTrim(original)]
        : [];
 
    if (dto.action === 'split' && (!actionSegments || actionSegments.length === 0))
      throw new BadRequestException('Segments required for split');
 
    // compute preview result for return
    const previewResult =
      dto.action === 'split'
        ? this.previewSplit(original, actionSegments as any, [])
        : dto.action === 'trim'
        ? this.previewTrim(original, [])
        : this.previewReject(original, []);
 
    try {
      await this.dataSource.transaction(async (manager) => {
        const lrRepo = manager.getRepository(LeaveRequest);
        const lbRepo = manager.getRepository(LeaveBalance);
 
        // reload inside transaction
        const txOriginal = await lrRepo.findOne({ where: { id } });
        if (!txOriginal) throw new BadRequestException('Leave request not found (tx)');
 
        const leaveBalance = await lbRepo.findOne({
          where: {
            employee: { id: txOriginal.employeeId } as any,
            leaveType: { id: txOriginal.leaveTypeId } as any,
          } as any,
        });
 
        if (!leaveBalance)
          throw new BadRequestException('Leave balance not found for this employee & leave type');
 
        // Reverse original debit if previously approved
        const origDays = Number(txOriginal.totalDays ?? 0);
        if (txOriginal.status === LeaveRequestStatus.APPROVED && origDays > 0) {
          leaveBalance.usedDays = Math.max(0, Number(leaveBalance.usedDays ?? 0) - origDays);
          await lbRepo.save(leaveBalance);
        }
 
        // cancel original
        txOriginal.status = LeaveRequestStatus.CANCELED;
        txOriginal.isActive = false;
        await lrRepo.save(txOriginal);
 
        // if reject → done
        if (dto.action === 'reject') return;
 
        // create child requests and debit balances
        for (const seg of actionSegments) {
          if (!seg || !seg.start || !seg.end) throw new BadRequestException('Invalid segment');
 
          const days = this.calculateDays(seg.start, seg.end);
 
          const child = lrRepo.create({
            employeeId: txOriginal.employeeId,
            leaveTypeId: txOriginal.leaveTypeId,
            startDate: seg.start,
            endDate: seg.end,
            totalDays: days.toFixed(2),
            status: LeaveRequestStatus.PENDING,
            reason: txOriginal.reason,
            isHalfDay: false,
            isActive: true,
            managerId: txOriginal.managerId ?? null,
            hrId: txOriginal.hrId ?? null,
            isManagerApproval: txOriginal.isManagerApproval,
            ishrApproval: txOriginal.ishrApproval,
            approvedAt: null,
            approvedBy: null,
          } as Partial<LeaveRequest>);
 
          await lrRepo.save(child);
 
          // debit leave balance for each child
          leaveBalance.usedDays = Number(leaveBalance.usedDays ?? 0) + days;
          await lbRepo.save(leaveBalance);
        }
      });
 
      return { success: true, result: previewResult };
    } catch (err) {
      console.error('Failed to apply overlap resolution', err);
      throw new InternalServerErrorException('Failed to apply overlap resolution');
    }
  }
 
  // =========================================================
  // Utilities
  // =========================================================
  private calculateDays(start: string, end: string): number {
    const s = new Date(start);
    const e = new Date(end);
    const diff = (e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24);
    return Math.floor(diff) + 1;
  }
 
  private calculateTrim(original: LeaveRequest) {
    const days = this.calculateDays(original.startDate, original.endDate);
    return { start: original.startDate, end: original.endDate, days, hrStep: days > 3 };
  }
 
  private computeSplitDeltas(original: LeaveRequest, segments: any[]) {
    const originalDays = Number(original.totalDays);
    const newDays = segments.reduce((sum, s) => sum + (s.days || 0), 0);
 
    return {
      credit: [{ type: original.leaveTypeId, days: originalDays }],
      debit: [{ type: original.leaveTypeId, days: newDays }],
    };
  }
 
  private computeTrimDeltas(original: LeaveRequest, trimmed: any) {
    const originalDays = Number(original.totalDays);
    const trimmedDays = trimmed.days ?? 0;
    return {
      credit: [{ type: original.leaveTypeId, days: originalDays }],
      debit: [{ type: original.leaveTypeId, days: trimmedDays }],
    };
  }
 
  private computePayrollPeriods(segments: any[]) {
    const periods = new Set<string>();
    for (const seg of segments) {
      let d = new Date(seg.start);
      const end = new Date(seg.end);
      while (d <= end) {
        periods.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
        d.setDate(d.getDate() + 1);
      }
    }
    return Array.from(periods);
  }
}
 
 