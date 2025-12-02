import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotAcceptableException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LeaveBalance } from './entities/leave-balance.entity';
import { Brackets,QueryFailedError, Repository } from 'typeorm';
import { CreateLeaveBalanceDto } from './dto/create-leave-balance.dto';
import { UpdateLeaveBalanceDto } from './dto/update-leave-balance.dto';
import { QueryLeaveRequestDto } from '../leave-request/dto/query-leave-request.dto';
import { JoinMap } from 'src/common/pipes/field-select.pipe';
import { QueryLeaveBalanceDto } from './dto/query-leave-balance.dto';
import { AdjustLeaveBalanceDto } from './dto/adjust-leave-balance.dto';
import { ConvertLeaveBalanceDto } from './dto/convert-leave-balance.dto';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
import { LeaveRequest } from '../leave-request/entities/leave-request.entity';
import { LeaveType } from '../leave-type/entities/leave-type.entity';

@Injectable()
export class LeaveBalanceService {
  constructor(
    @InjectRepository(Employee) private readonly employeeRepo: Repository<Employee>,
    @InjectRepository(LeaveBalance)
    private readonly repo: Repository<LeaveBalance>,
    @InjectRepository(LeaveRequest) private readonly leaveRequestRepo: Repository<LeaveRequest>,
    @InjectRepository(LeaveType) private readonly leaveTypeRepo: Repository<LeaveType>,
  ) {}

  async create(dto: CreateLeaveBalanceDto) {
      const balance = await this.repo.create({
        employee: { id: dto.employeeId },
        leaveType: { id: dto.leaveTypeId },
        totalDays: dto.totalDays,
        usedDays: dto.usedDays,
        carryForward: dto.carryForward,
      });
      return await this.repo.save(balance);
  }

  async find() {
    return this.repo.find();
  }
//new findall method 

async findAll(query: QueryLeaveBalanceDto) {
  try {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    /**
     *  PAGINATE EMPLOYEES ONLY
     */
    const empQb = this.employeeRepo
      .createQueryBuilder("employee")
      .leftJoin("employee.jobDetails", "jobDetails")
      .leftJoin("employee.personalDetails", "personalDetails")
      .select("employee.id")
      .skip(skip)
      .take(limit);

    // HR filter
    if (query.hrId) {
      empQb.andWhere("jobDetails.hrId = :hrId", { hrId: query.hrId });
    }

    // Manager filter
    if (query.managerId) {
      empQb.andWhere("jobDetails.managerId = :managerId", { managerId: query.managerId });
    }

    // Employee filter
    if (query.employeeId) {
      empQb.andWhere("employee.id = :employeeId", { employeeId: query.employeeId });
    }

    // Search
    if (query.search) {
      const term = `%${query.search.toLowerCase()}%`;
      empQb.andWhere(
        new Brackets((qb) => {
          qb.where("LOWER(employee.employeeCode) LIKE :term", { term })
            .orWhere("LOWER(personalDetails.firstName) LIKE :term", { term })
            .orWhere("LOWER(personalDetails.lastName) LIKE :term", { term });
        })
      );
    }

    const employeeRows = await empQb.getRawMany();
    const employeeIds = employeeRows.map((e) => e.employee_id);

    if (employeeIds.length === 0) {
      return { data: [], page, limit, totalCount: 0, hasNextPage: false };
    }

    /**
     *  COUNT TOTAL EMPLOYEES (NOT leave balances)
     */
    const totalCount = await empQb.getCount();

    /**
     * 3 Fetch Leave Balances for Those Employees
     */
    const lbQb = this.repo
      .createQueryBuilder("lb")
      .leftJoinAndSelect("lb.employee", "employee")
      .leftJoinAndSelect("employee.personalDetails", "personalDetails")
      .leftJoinAndSelect("employee.jobDetails", "jobDetails")
      .leftJoinAndSelect("lb.leaveType", "leaveType")
      .where("employee.id IN (:...employeeIds)", { employeeIds });

    // extra filters
    if (query.leaveTypeId) {
      lbQb.andWhere("leaveType.id = :leaveTypeId", { leaveTypeId: query.leaveTypeId });
    }

    if (query.isLimitReached) {
      lbQb.andWhere("lb.totalDays - lb.usedDays > 0");
    }

    const leaveBalances = await lbQb.getMany();

    /**
     *  Group Leave Balances by Employee
     */
    const data = Object.values(
      leaveBalances.reduce((acc, record) => {
        const empId = record.employee.id;

        if (!acc[empId]) {
          acc[empId] = {
            ...record.employee,
            leaveBalances: [],
          };
        }

        acc[empId].leaveBalances.push(record);
        return acc;
      }, {})
    );

    const hasNextPage = page * limit < totalCount;

    return {
      data,
      page,
      limit,
      totalCount,
      hasNextPage,
    };
  } catch (err) {
    throw err;
  }
}


  //updated findAll
  // async findAll(
  //   query: QueryLeaveBalanceDto,
  // ): Promise<{
  //   data: any[];
  //   page: number;
  //   limit: number;
  //   totalCount: number;
  //   hasNextPage: boolean;
  // }> {
  //   try {
  //     const page = query.page ?? 1;
  //     const limit = query.limit ?? 20;
  //     const skip = (page - 1) * limit;
  
  //     const allowedSortColumns = ['updatedAt', 'totalDays', 'usedDays', 'carryForward'];
  //     const sortBy = query.sortBy && allowedSortColumns.includes(query.sortBy)
  //       ? query.sortBy
  //       : 'updatedAt';
  //     const sortOrder = (query.sortOrder ?? 'DESC').toUpperCase() as 'ASC' | 'DESC';
  
  
  //     //Paginate EMPLOYEES (NOT leave balances)
  //     const employeeQb = this.repo
  //       .createQueryBuilder('lb')
  //       .select('employee.id', 'id')
  //       .leftJoin('lb.employee', 'employee')
  //       .leftJoin('employee.jobDetails', 'jobDetails')
  //       .groupBy('employee.id')
  //       .skip(skip)
  //       .take(limit);
  
  //     // Apply HR filter
  //     if (query.hrId) {
  //       employeeQb.andWhere('jobDetails.hrId = :hrId', { hrId: query.hrId });
  //     }

  //     // Apply Manager filter
  //     if (query.managerId) {
  //       employeeQb.andWhere('jobDetails.managerId = :managerId', { managerId: query.managerId });
  //     }

  //     if (query.search) {
  //       const term = `%${query.search.toLowerCase()}%`;
  //       employeeQb.andWhere(
  //         new Brackets((qb) => {
  //           qb.where('LOWER(employee.employeeCode) LIKE :term', { term })
  //             .orWhere('LOWER(jobDetails.designation) LIKE :term', { term });
  //         }),
  //       );
  //     }
  
  //     const employeeRows = await employeeQb.getRawMany();
  //     const employeeIds = employeeRows.map((e) => e.id);
  
  //     if (employeeIds.length === 0) {
  //       return { data: [], page, limit, totalCount: 0, hasNextPage: false };
  //     }
  
  
  //     //Count TOTAL employees (not leave balance rows)
    
  //     const totalCount = await this.repo
  //       .createQueryBuilder('lb')
  //       .leftJoin('lb.employee', 'employee')
  //       .leftJoin('employee.jobDetails', 'jobDetails')
  //       .select('employee.id')
  //       .groupBy('employee.id')
  //       .getCount();
  
  //     const qb = this.repo
  //       .createQueryBuilder('leaveBalance')
  //       .leftJoinAndSelect('leaveBalance.employee', 'employee')
  //       .leftJoinAndSelect('employee.personalDetails', 'personalDetails')
  //       .leftJoinAndSelect('employee.jobDetails', 'jobDetails')
  //       .leftJoinAndSelect('leaveBalance.leaveType', 'leaveType')
  //       .where('employee.id IN (:...ids)', { ids: employeeIds });
  
  //     if (query.leaveTypeId) {
  //       qb.andWhere('leaveType.id = :leaveTypeId', { leaveTypeId: query.leaveTypeId });
  //     }
  
  //     if (query.isLimitReached) {
  //       qb.andWhere('leaveBalance.totalDays - leaveBalance.usedDays > 0');
  //     }
  
  //     qb.orderBy(`leaveBalance.${sortBy}`, sortOrder);
  
  //     const leaveBalances = await qb.getMany();
  
  //     const data = Object.values(
  //       leaveBalances.reduce((acc, record) => {
  //         const empId = record.employee.id;
  
  //         if (!acc[empId]) {
  //           acc[empId] = {
  //             ...record.employee,
  //             leaveBalances: [],
  //           };
  //         }
  
  //         acc[empId].leaveBalances.push({
  //           id: record.id,
  //           totalDays: record.totalDays,
  //           usedDays: record.usedDays,
  //           carryForward: record.carryForward,
  //           updatedAt: record.updatedAt,
  //           leaveType: record.leaveType,
  //         });
  
  //         return acc;
  //       }, {} as Record<string, any>),
  //     );
  
  //     const hasNextPage = page * limit < totalCount;
  
  //     return {
  //       data,
  //       page,
  //       limit,
  //       totalCount,
  //       hasNextPage,
  //     };
  //   } catch (err) {
  //     throw err;
  //   }
  // }


  async findOne(id: string) {
    return this.repo.findOneBy({ id });
  }

  async update(dto: UpdateLeaveBalanceDto) {
    await this.repo.update(dto.id, {
      totalDays: dto.totalDays,
      usedDays: dto.usedDays,
      carryForward: dto.carryForward,
    });
    return this.findOne(dto.id);
  }

  async remove(id: string) {
    return this.repo.delete(id);
  }

  //new changes
  async adjustBalance(dto: AdjustLeaveBalanceDto) {
    const { employeeId, leaveTypeId, adjustment, reason, reference, createdByUserId, isCompOff, earnedFrom } = dto;

    // 1. If comp-off credit, earnedFrom is mandatory
    if (isCompOff && adjustment > 0 && !earnedFrom) {
      throw new BadRequestException('earnedFrom is required for comp-off credit');
    }

    // 2. Find leave balance for this employee & leave type
    const balance = await this.repo.findOne({
      where: {
        employee: { id: employeeId },
        leaveType: { id: leaveTypeId },
      },
      relations: ['employee', 'leaveType'],
    });

    if (!balance) {
      throw new NotFoundException(
        `Leave balance not found for employee ${employeeId} and type ${leaveTypeId}`,
      );
    }

    const before = balance.usedDays;
    let after = before - adjustment;
    

    // 3. Validation: deduction cannot violate usedDays
    // if (after < balance.usedDays) {
    //   throw new BadRequestException(
    //     `Cannot deduct. Used leave (${balance.usedDays}) is greater than new balance (${after}).`,
    //   );
    // }

    // 4. Cannot go negative
    if (after < 0) {
      throw new BadRequestException('Leave balance cannot be negative.');
    }

    // 5. Apply changes
    balance.usedDays = after;
    balance.updatedAt = new Date();

    let reasons = JSON.parse(balance.reason)??{};
    reasons[reason]= new Date();

    balance.reason =JSON.stringify(reasons);

    // store comp-off flags and earnedFrom on positive comp-off credit
    balance.isCompOff = !!isCompOff;
    balance.compOffEarnedFrom = (isCompOff && adjustment > 0 && earnedFrom) ? new Date(earnedFrom) : null;

    // record who updated
    balance.lastUpdatedByUserId = createdByUserId;

    await this.repo.save(balance);

    // 6. Response summary (keeps your original shape)
    return {
      message: adjustment >= 0 ? 'Leave credited successfully' : 'Leave deducted successfully',
      employeeId,
      leaveTypeId,
      before,
      change: adjustment,
      after,
      reason,
      reference,
      updatedAt: balance.updatedAt,
      isCompOff: balance.isCompOff,
      compOffEarnedFrom: balance.compOffEarnedFrom,
    };
  }


  async convert(dto: ConvertLeaveBalanceDto) {
  const queryRunner = this.repo.manager.connection.createQueryRunner();

  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const fromRecord = await queryRunner.manager.findOne(LeaveBalance, {
      where: { employee: { id: dto.employeeId }, leaveType: { id: dto.fromLeaveTypeId } },
      lock: { mode: 'pessimistic_write' },
    });

    if (!fromRecord) {
      throw new NotFoundException('FROM leave type balance not found for this employee');
    }

    const toRecord = await queryRunner.manager.findOne(LeaveBalance, {
      where: { employee: { id: dto.employeeId }, leaveType: { id: dto.toLeaveTypeId } },
      lock: { mode: 'pessimistic_write' },
    });

    if (!toRecord) {
      throw new NotFoundException('TO leave type balance not found for this employee');
    }

    const availableFromDays = Number(fromRecord.totalDays ?? 0) - Number(fromRecord.usedDays ?? 0);
    if (availableFromDays < dto.duration) {
      throw new BadRequestException(
        `Cannot move ${dto.duration} days. Only ${availableFromDays} days available in FROM type.`,
      );
    }

    fromRecord.usedDays = Number(fromRecord.usedDays ?? 0) + dto.duration;
    toRecord.usedDays = Number(toRecord.usedDays ?? 0) - dto.duration;
    if (toRecord.usedDays < 0) toRecord.usedDays = 0;

    fromRecord.updatedAt = new Date();
    toRecord.updatedAt = new Date();

    await queryRunner.manager.save(LeaveBalance, fromRecord);
    await queryRunner.manager.save(LeaveBalance, toRecord);

    let updatedLeaveRequest: LeaveRequest | null = null;

    if (dto.leaveRequestId) {
      const lr = await queryRunner.manager.findOne(LeaveRequest, { where: { id: dto.leaveRequestId } });
      if (!lr) throw new NotFoundException('Leave request not found');
      lr.leaveTypeId = dto.toLeaveTypeId;
      await queryRunner.manager.save(LeaveRequest, lr);
      updatedLeaveRequest = lr;
    }

    await queryRunner.commitTransaction();

    return {
      message: 'Leave conversion successful',
      movedDays: dto.duration,
      from: fromRecord,
      to: toRecord,
      updatedLeaveRequest,
    };
  } catch (err) {
    await queryRunner.rollbackTransaction();
    throw err;
  } finally {
    await queryRunner.release();
  }
}

  // team insights
  private async getEmployeesUnderManager(managerId: string) {
    return await this.employeeRepo
      .createQueryBuilder('e')
      .innerJoin('employee_job_details', 'jd', 'jd.employeeId = e.id')
      .where('jd.managerId = :managerId', { managerId })
      .getMany();
  }

  private getCurrentMonthRange() {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 1, 0, 0, 0, 0);
    return { start, end };
  }

  private async getTotalAllocatedDays(employeeIds: string[]) {
    return await this.repo
      .createQueryBuilder('lb')
      .select('lb.leaveTypeId', 'leaveTypeId')
      .addSelect('SUM(lb.totalDays)', 'totalDays')
      .where('lb.employeeId IN (:...ids)', { ids: employeeIds })
      .groupBy('lb.leaveTypeId')
      .getRawMany();
  }

  private async getMonthlyUsedDays(employeeIds: string[], start: Date, end: Date) {
    return await this.leaveRequestRepo
      .createQueryBuilder('lr')
      .select('lr.leaveTypeId', 'leaveTypeId')
      .addSelect('SUM(lr.totalDays)', 'usedDays')   // ✅ FIXED
      .where('lr.employeeId IN (:...ids)', { ids: employeeIds })
      .andWhere('lr.status = :status', { status: 'approved' }) // ✔ lowercase, matches enum
      .andWhere('lr.startDate >= :start', { start })
      .andWhere('lr.startDate < :end', { end })
      .groupBy('lr.leaveTypeId')
      .getRawMany();
  }

  private async getMonthlyLeaveTrend(employeeIds: string[]) {

    const now = new Date();

    const months: { label: string; year: number; month: number }[] = []; // FIXED

    // last 6 months including current month
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);

      months.push({
        label: d.toLocaleString('en-US', { month: 'short' }),
        year: d.getFullYear(),
        month: d.getMonth()
      });
    }

    const trend: { month: string; value: number }[] = []; // ✅ FIXED

    for (const m of months) {
      const start = new Date(m.year, m.month, 1);
      const end = new Date(m.year, m.month + 1, 1);

      const result = await this.leaveRequestRepo
        .createQueryBuilder('lr')
        .select('SUM(lr.totalDays)', 'usedDays')
        .where('lr.employeeId IN (:...ids)', { ids: employeeIds })
        .andWhere('lr.status = :status', { status: 'approved' })
        .andWhere('lr.startDate >= :start', { start })
        .andWhere('lr.startDate < :end', { end })
        .getRawOne();

      trend.push({
        month: m.label,
        value: Number(result?.usedDays || 0)
      });
    }

    return trend;
  }

  async getTeamSummary(managerId: string) {
    const employees = await this.getEmployeesUnderManager(managerId);
    if (employees.length === 0) {
      return {
        leaveUtilization: [],
        monthlyTrend: []
      };
    }

    const employeeIds = employees.map(e => e.id);

    const { start, end } = this.getCurrentMonthRange();

    // Leave Utilization
    const allocated = await this.getTotalAllocatedDays(employeeIds);
    const used = await this.getMonthlyUsedDays(employeeIds, start, end);

    const allocatedMap = {};
    allocated.forEach(a => allocatedMap[a.leaveTypeId] = Number(a.totalDays));

    const usedMap = {};
    used.forEach(u => usedMap[u.leaveTypeId] = Number(u.usedDays));

    const leaveTypeIds = [
      ...new Set([...Object.keys(allocatedMap), ...Object.keys(usedMap)])
    ];

    const leaveTypes = await this.leaveTypeRepo.findByIds(leaveTypeIds);
    const leaveTypeMap = {};
    leaveTypes.forEach(lt => leaveTypeMap[lt.id] = lt.name);

    const leaveUtilization = leaveTypeIds.map(ltId => ({
      leaveTypeId: ltId,
      leaveTypeName: leaveTypeMap[ltId] ?? 'Unknown',
      totalDays: allocatedMap[ltId] ?? 0,
      totalUsedDays: usedMap[ltId] ?? 0
    }));

    // Monthly Trend Graph
    const monthlyTrend = await this.getMonthlyLeaveTrend(employeeIds);

    return {
      leaveUtilization,
      monthlyTrend
    };
  }

}