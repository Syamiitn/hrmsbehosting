import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import {
  EmployeeBankAccount,
  AccountType,
} from './entities/employee-bank-account.entity';
import { CreateEmployeeBankAccountDto } from './dto/create-employee-bank-account.dto';
import { UpdateEmployeeBankAccountDto } from './dto/update-employee-bank-account.dto';
import { QueryEmployeeBankAccountDto } from './dto/query-employee-bank-account.dto';

@Injectable()
export class EmployeeBankAccountService {
  constructor(
    @InjectRepository(EmployeeBankAccount)
    private readonly repo: Repository<EmployeeBankAccount>,
  ) {}

  private isDuplicateError(err: any): boolean {
    // MySQL: ER_DUP_ENTRY, Postgres: 23505
    return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
  }

  async create(
    dto: CreateEmployeeBankAccountDto,
  ): Promise<EmployeeBankAccount> {
    try {
      // Check logical uniqueness: employeeId + accountNumber
      console.log(dto, 1111111111111111111111111);
      const exists = await this.repo.findOne({
        where: { accountNumber: dto.accountNumber },
      });
      if (exists) {
        throw new ConflictException('Account number already exists');
      }
      console.log(exists, 2222222222222222222222);
      const entity = this.repo.create({
        employee: { id: dto.employeeId }, // minimal reference
        accountHolderName: dto.accountHolderName,
        bankName: dto.bankName,
        branchName: dto.branchName,
        accountNumber: dto.accountNumber,
        accountType: dto.accountType ?? AccountType.SAVINGS,
        swiftCode: dto.swiftCode,
        ifsc: dto.ifsc,
        isPrimary: dto.isPrimary,
        isActive: dto.isActive,
      });
      console.log(entity, 33333333333333333333);
      const result = await this.repo.save(entity);
      console.log(result, 44444444444444444444);
      return result;
    } catch (err: any) {
      if (this.isDuplicateError(err)) {
        throw new ConflictException('Duplicate bank account detected');
      }
      if (err instanceof ConflictException) throw err;
      throw new InternalServerErrorException(
        err.message ?? 'Failed to create employee bank account',
      );
    }
  }

  async findAll(
    query: QueryEmployeeBankAccountDto = {} as QueryEmployeeBankAccountDto,
  ): Promise<EmployeeBankAccount[]> {
    try {
      const where: any[] = [];
      if (query.search) {
        const term = `%${query.search}%`;
        where.push({ accountHolderName: Like(term) });
        where.push({ accountNumber: Like(term) });
        where.push({ bankName: Like(term) });
      }

      const baseWhere: any = {};
      if (query.employeeId) baseWhere.employeeId = query.employeeId;
      if (query.bankName) baseWhere.bankName = query.bankName;
      if (query.accountType) baseWhere.accountType = query.accountType;
      if (typeof query.isActive === 'boolean')
        baseWhere.isActive = query.isActive;

      const options: any = {
        where: where.length
          ? where.map((w) => ({ ...w, ...baseWhere }))
          : baseWhere,
        order: { createdAt: 'DESC' },
      };

      if (query.page && query.limit) {
        options.skip = (query.page - 1) * query.limit;
        options.take = query.limit;
      }

      return await this.repo.find(options);
    } catch (err) {
      throw new InternalServerErrorException(
        err.message ?? 'Failed to fetch employee bank accounts',
      );
    }
  }

  async findOne(id: string): Promise<EmployeeBankAccount> {
    try {
      const entity = await this.repo.findOne({ where: { id } });
      if (!entity)
        throw new NotFoundException('Employee bank account not found');
      return entity;
    } catch (err) {
      if (err instanceof NotFoundException) throw err.message;
      throw new InternalServerErrorException(
        err.message ?? 'Failed to fetch employee bank account',
      );
    }
  }

  async update(
    id: string,
    dto: UpdateEmployeeBankAccountDto,
  ): Promise<EmployeeBankAccount> {
    try {
      // Step 1: Fetch existing entity
      const existing = await this.repo.findOne({ where: { id } });
      if (!existing) {
        throw new NotFoundException('Employee bank account not found');
      }

      // Step 2: Enforce uniqueness if accountNumber or employeeId change
      const employeeId = dto.employeeId ?? existing.employeeId;
      const accountNumber = dto.accountNumber ?? existing.accountNumber;

      const isChanged = dto.accountNumber || dto.employeeId;
      if (isChanged) {
        const duplicate = await this.repo.findOne({
          where: { employeeId, accountNumber },
        });
        if (duplicate && duplicate.id !== id) {
          throw new ConflictException(
            'Account number already exists for this employee',
          );
        }
      }

      // Step 3: Merge updates using preload
      const updated = await this.repo.preload({ id, ...dto });
      if (!updated) {
        throw new NotFoundException('Employee bank account not found');
      }

      // Step 4: Save and return updated entity
      const saved = await this.repo.save(updated);

      return saved;
    } catch (err: any) {
      // Step 5: Handle known DB-level duplicate errors
      if (this.isDuplicateError(err)) {
        throw new ConflictException(
          err.message ?? 'Duplicate bank account detected',
        );
      }

      // Step 6: Rethrow known exceptions
      if (
        err instanceof NotFoundException ||
        err instanceof ConflictException
      ) {
        throw err;
      }

      // Step 7: Wrap unknown errors
      throw new InternalServerErrorException(
        err.message ?? 'Failed to update employee bank account',
      );
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const result = await this.repo.delete(id);
      if (!result.affected)
        throw new NotFoundException('Employee bank account not found');
    } catch (err) {
      if (err instanceof NotFoundException) throw err.message;
      throw new InternalServerErrorException(
        err.message ?? 'Failed to delete employee bank account',
      );
    }
  }
}
