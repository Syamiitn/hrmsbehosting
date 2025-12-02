import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { LeaveType } from '../../leave-type/entities/leave-type.entity';
import { LeaveBalance } from '../entities/leave-balance.entity';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
import { OnEvent } from '@nestjs/event-emitter';
import type { EligibilityRule } from '../../leave-type/interfaces/elegibility-rule.interface';

@Injectable()
export class LeaveBalanceListener {
  constructor(
    @InjectRepository(LeaveType)
    private readonly leaveTypeRepo: Repository<LeaveType>,

    @InjectRepository(Employee)
    private readonly employeeRepo: Repository<Employee>,

    @InjectRepository(LeaveBalance)
    private readonly balanceRepo: Repository<LeaveBalance>,

    private readonly dataSource: DataSource,
  ) {}

  //  Triggered when a new employee is created
  @OnEvent('employee.created')
  async handleEmployeeCreated(employee: Employee) {
    const leaveTypes = await this.leaveTypeRepo.find();
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      for (const type of leaveTypes) {
        const balance = queryRunner.manager.create(LeaveBalance, {
          employee,
          leaveType: type,
          // No need for parseInt — it's already a number
          totalDays: Number(type.maxDaysPerYear) || 0,
          usedDays: 0,
        });
        await queryRunner.manager.save(balance);
      }
      await queryRunner.commitTransaction();
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  //  Triggered when a new leave type is created
  @OnEvent('leaveType.created')
  async handleLeaveTypeCreated(leaveType: LeaveType, queryRunner: any) {
    try {
      const manager = queryRunner?.manager;
      const { isGloballyEligible, eligibilityRule } = leaveType;
      const rule = eligibilityRule as EligibilityRule;

      const qb = this.employeeRepo.createQueryBuilder('employee');

      // Dynamically include all relations (for eligibility filtering)
      const metadata = this.employeeRepo.metadata;
      const allRelations = metadata.relations.map((rel) => rel.propertyName);
      for (const relation of allRelations) {
        qb.leftJoinAndSelect(`employee.${relation}`, relation);
      }

      // Apply eligibility filters (if not globally eligible)
      if (!isGloballyEligible) {
        if (
          !rule?.gender &&
          !rule?.time &&
          !rule?.department
        ) {
          throw new Error(
            'Eligibility rule must contain at least one filter (gender, time, department).',
          );
        }

        const filters: Array<{
          condition: string;
          params: Record<string, unknown>;
        }> = [];

        if (rule.gender) {
          filters.push({
            condition: 'personalDetails.gender = :gender',
            params: { gender: rule.gender },
          });
        }

        if (rule.time) {
          filters.push({
            condition: 'personalDetails.time = :time',
            params: { time: rule.time },
          });
        }

        if (rule.department) {
          filters.push({
            condition: 'jobDetails.department = :department',
            params: { department: rule.department },
          });
        }

        for (const { condition, params } of filters) {
          qb.andWhere(condition, params);
        }
      }

      //  Fetch eligible employees
      const [employees] = await qb.getManyAndCount();

      //  Create LeaveBalance for each employee
      for (const employee of employees) {
        const balance = manager.create(LeaveBalance, {
          employee,
          leaveType,
          totalDays: Number(leaveType.maxDaysPerYear) || 0,
          usedDays: 0,
        });
        await manager.save(balance);
      }
    } catch (err) {
      throw err;
    }
  }
}
