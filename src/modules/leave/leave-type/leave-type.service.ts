import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, DataSource, Like, Repository } from 'typeorm';
import { LeaveType } from './entities/leave-type.entity';
import { CreateLeaveTypeDto } from './dto/create-leave-type.dto';
import { UpdateLeaveTypeDto } from './dto/update-leave-type.dto';
import { QueryLeaveTypeDto } from './dto/query-leave-type.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { LeaveBalanceListener } from '../leave-balance/listeners/leave-balance.listener';
import { runWithTransaction } from 'src/common/utils/transaction.util';
import { OrganizationLeaveTypeMappingService } from 'src/modules/apex/mapping/organization-leave-type/organization-leave-type-mapping.service';

@Injectable()
export class LeaveTypeService {
  constructor(
    private readonly OrganizationLeaveTypeMapping: OrganizationLeaveTypeMappingService,

    @InjectRepository(LeaveType)
    private readonly repo: Repository<LeaveType>,
    private readonly eventEmitter: EventEmitter2,
    private readonly dataSource: DataSource,
    private readonly leaveBalanceListener: LeaveBalanceListener,


  ) { }

  //  Check for duplicate constraint error (MySQL or Postgres)
  private isDuplicateError(err: any): boolean {
    return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
  }

  //  Ensure unique name and code
  private async ensureUniqueFields(
    dto: { name?: string; code?: string },
    excludeId?: string,
  ) {
    if (dto.name) {
      const existing = await this.repo.findOne({ where: { name: dto.name } });
      if (existing && existing.id !== excludeId) {
        throw new ConflictException('Leave type name already exists');
      }
    }
    if (dto.code) {
      const existing = await this.repo.findOne({ where: { code: dto.code } });
      if (existing && existing.id !== excludeId) {
        throw new ConflictException('Leave type code already exists');
      }
    }
  }

  // // Create new leave type
  async create(dto: CreateLeaveTypeDto): Promise<LeaveType> {
    try {
      return runWithTransaction(this.dataSource, async (queryRunner) => {
        try {
          await this.ensureUniqueFields({ name: dto.name, code: dto.code });

          const entity = this.repo.create({
            ...dto,
            eligibilityRule: dto.eligibilityRule ?? {},
            maxDaysPerYear: Number(dto.maxDaysPerYear) || 0,
            maxCarryForward: Number(dto.maxCarryForward) || 0,
            totalLeaves: Number(dto.totalLeaves) || 0,
          });

          const saved = await queryRunner.manager.save(entity);

          const companies = dto.companies || [];
          if (companies.length > 0) {

            const entries = companies
              .filter((c) => !!c.organizationId)
              .map((company) => ({
                organizationId: company.organizationId!,
                leaveTypeId: saved.id!,
              }));

            await this.OrganizationLeaveTypeMapping.bulkUpsert({ entries },queryRunner.manager, );
          }

          // Trigger leave balance listener inside transaction
          await this.leaveBalanceListener.handleLeaveTypeCreated(saved, queryRunner);

          return saved;
        } catch (err) {
          console.error('❌ Inner Transaction Error:', err?.message);
          console.error('❌ Full Inner Error:', err);
          throw err;
        }
      });
    } catch (err) {
      console.error('❌ Outer Catch Error:', err?.message);
      console.error('❌ Full Outer Error:', err);

      if (this.isDuplicateError(err))
        throw new ConflictException('Duplicate leave type detected');

      throw new InternalServerErrorException('Failed to create leave type');
    }
  }



  //  Get all leave types (with search, filters, pagination)
  async findAll(query: QueryLeaveTypeDto = {} as QueryLeaveTypeDto): Promise<LeaveType[]> {
    try {
      const where: any[] = [];
      if (query.search) {
        const term = `%${query.search}%`;
        where.push({ name: Like(term) });
        where.push({ code: Like(term) });
        where.push({ description: Like(term) });
      }

      const baseWhere: any = {};
      if (typeof query.isActive === 'boolean') baseWhere.isActive = query.isActive;
      if (typeof query.isPaid === 'boolean') baseWhere.isPaid = query.isPaid;
      if (typeof query.requiresApproval === 'boolean')
        baseWhere.requiresApproval = query.requiresApproval;

      if (query.minDays !== undefined || query.maxDays !== undefined) {
        const min = query.minDays ?? 0;
        const max = query.maxDays ?? 99999;
        baseWhere.maxDaysPerYear = Between(min, max);
      }

      const orderBy = query.sortBy ?? 'createdAt';
      const orderDir: 'ASC' | 'DESC' = (query.sortOrder ?? 'DESC') as any;

      const options: any = {
        where: where.length ? where.map((w) => ({ ...w, ...baseWhere })) : baseWhere,
        order: { [orderBy]: orderDir },
      };

      if (query.page && query.limit) {
        options.skip = (query.page - 1) * query.limit;
        options.take = query.limit;
      }

      return await this.repo.find(options);
    } catch (err) {
      throw new InternalServerErrorException('Failed to fetch leave types');
    }
  }

  //  Get single leave type by ID
  async findOne(id: string): Promise<LeaveType> {
    try {
      const entity = await this.repo.findOne({ where: { id } });
      if (!entity) throw new NotFoundException('Leave type not found');
      return entity;
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new InternalServerErrorException('Failed to fetch leave type');
    }
  }

  // Update leave type
  async update(id: string, dto: UpdateLeaveTypeDto): Promise<LeaveType> {
    try {
      if (dto.name || dto.code) {
        await this.ensureUniqueFields({ name: dto.name, code: dto.code }, id);
      }

      const updated = await this.repo.preload({
        id,
        ...dto,
        maxDaysPerYear:
          dto.maxDaysPerYear !== undefined ? dto.maxDaysPerYear : undefined,
        maxCarryForward:
          dto.maxCarryForward !== undefined ? dto.maxCarryForward : undefined,
        totalLeaves:
          dto.totalLeaves !== undefined ? Number(dto.totalLeaves) : undefined,
      });

      if (!updated) throw new NotFoundException('Leave type not found');


      const leaveType = await this.repo.save(updated);
      const companies = dto.companies || [];
      if (companies.length > 0) {

        const entries = companies
          .filter((c) => !!c.organizationId)
          .map((company) => ({
            organizationId: company.organizationId!,
            leaveTypeId: leaveType.id!,
          }));

        await this.OrganizationLeaveTypeMapping.bulkUpsert({ entries });
      }
      return leaveType
    } catch (err: any) {
      if (this.isDuplicateError(err))
        throw new ConflictException('Duplicate leave type detected');
      if (err instanceof NotFoundException || err instanceof ConflictException)
        throw err;
      throw new InternalServerErrorException('Failed to update leave type');
    }
  }

  //  Delete leave type
  async remove(id: string): Promise<void> {
    try {
      const result = await this.repo.delete(id);
      if (!result.affected) throw new NotFoundException('Leave type not found');
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new InternalServerErrorException('Failed to delete leave type');
    }
  }
}
