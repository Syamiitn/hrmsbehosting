import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Like, Repository } from 'typeorm';
import { User, UserRole } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { JoinMap } from 'src/common/pipes/field-select.pipe';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
    private readonly config: ConfigService,
  ) {}

  private isDuplicateError(err: any): boolean {
    return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
  }

  private async ensureUniqueFields(
    dto: { email?: string; phone?: string },
    excludeId?: string,
  ) {
    if (dto.email) {
      const existing = await this.repo.findOne({ where: { email: dto.email } });
      if (existing && existing.id !== excludeId) {
        throw new ConflictException('Email already exists');
      }
    }
    if (dto.phone) {
      const existing = await this.repo.findOne({
        where: { phone: dto.phone },
      });
      if (existing && existing.id !== excludeId) {
        throw new ConflictException('Phone Number already exists');
      }
    }
  }

  private hashPassword(password: string): string {
    if (!password || password.length < 8)
      throw new BadRequestException('Password must be at least 8 characters');
    const rounds = this.config.get<number>('auth.saltRounds', 10);
    return bcrypt.hashSync(password, rounds);
  }

  async create(dto: CreateUserDto): Promise<Omit<User, 'passwordHash'>> {
    try {
      console.log(`111111111111111111 create method in user service`);
      await this.ensureUniqueFields({
        email: dto.email,
        phone: dto.phone,
      });
      console.log(`22222222222222222 create method in user service`);
      const hash = this.hashPassword(dto.password);
      console.log(`33333333333333333 create method in user service`);
      const entity = this.repo.create({
        employee: { id: dto.employeeId },
        email: dto.email,
        phone: dto.phone,
        role: dto.role ?? UserRole.USER,
        passwordHash: hash,
        isEmailVerified: dto.isEmailVerified ?? false,
        isActive: dto.isActive ?? true,
        ...(typeof dto.twoFactorEnabled === 'boolean'
          ? { twoFactorEnabled: dto.twoFactorEnabled }
          : {}),
        ...(dto.twoFactorMethod
          ? { twoFactorMethod: dto.twoFactorMethod }
          : {}),
      } as any);
      console.log(`4444444444444444 create method in user service`);
      const saved = await this.repo.save(entity);
      // Exclude passwordHash from return
      const { passwordHash, ...rest } = saved as any;
      console.log(`55555555555555555 create method in user service`);
      return rest;
    } catch (err: any) {
      throw err;
    }
  }

  async findAll(
    query: QueryUserDto,
    selected: JoinMap,
  ): Promise<{
    data: Partial<User>[];
    page: number;
    limit: number;
    totalCount: number;
    hasNextPage: boolean;
  }> {
    try {
      const page = query.page ?? 1;
      const limit = query.limit ?? 20;
      const skip = (page - 1) * limit;

      const qb = this.repo
        .createQueryBuilder('user')
        // .orderBy(
        //    `user.${query.sortBy ?? 'createdAt'}`,
        //   (query.sortOrder ?? 'DESC').toUpperCase() as 'ASC' | 'DESC',
        // )
        .skip(skip)
        .take(limit);
        
      // Filters
      if (query.role) qb.andWhere('user.role = :role', { role: query.role });
      if (typeof query.isActive === 'boolean')
        qb.andWhere('user.isActive = :active', { active: query.isActive });
      if (typeof query.isEmailVerified === 'boolean')
        qb.andWhere('user.isEmailVerified = :verified', {
          verified: query.isEmailVerified,
        });

      // Fuzzy search
      if (query.search) {
        const term = `%${query.search}%`;
        qb.andWhere(
          new Brackets((qb) => {
            qb.where('LOWER(user.email) LIKE LOWER(:term)', { term }).orWhere(
              'LOWER(user.phone) LIKE LOWER(:term)',
              { term },
            );
          }),
        );
      }

      // Apply joins and selects
      const { user: userFields = [], ...joinedFields } = selected;
      if (userFields.length) {
        qb.select(userFields.map((f) => `user.${f}`));
      }
      for (const path of Object.keys(joinedFields)) {
        const alias = path.split('.').at(-1)!;
        qb.leftJoin(`user.${path}`, alias);
        qb.addSelect(joinedFields[path].map((f) => `${alias}.${f}`));
      }

      const [data, totalCount] = await qb.getManyAndCount();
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

  async findOne(id: string): Promise<Partial<User>> {
    try {
      const user = await this.repo.findOne({
        where: { id },
        select: [
          'id',
          'email',
          'phone',
          'role',
          'isEmailVerified',
          'isPhoneVerified',
          'twoFactorMethod',
          'twoFactorEnabled',
          'isActive',
          'lastLoginAt',
          'createdAt',
          'updatedAt',
          'employee',
        ],
      });
      if (!user) throw new NotFoundException('User not found');
      return user;
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new InternalServerErrorException('Failed to fetch user');
    }
  }

  async update(id: string, dto: UpdateUserDto): Promise<Partial<User>> {
    try {
      const current = await this.repo.findOne({ where: { id } });
      if (!current) throw new NotFoundException('User not found');

      if (dto.email || dto.phone) {
        await this.ensureUniqueFields(
          { email: dto.email, phone: dto.phone },
          id,
        );
      }

      let passwordHash: string | undefined = undefined;
      if (dto.password) {
        passwordHash = this.hashPassword(dto.password);
      }

      const updated = await this.repo.preload({
        id,
        email: dto.email ?? current.email,
        phone: dto.phone ?? current.phone,
        role: (dto.role as any) ?? current.role,
        isEmailVerified: dto.isEmailVerified ?? current.isEmailVerified,
        isActive: dto.isActive ?? current.isActive,
        twoFactorEnabled:
          typeof dto.twoFactorEnabled === 'boolean'
            ? dto.twoFactorEnabled
            : current.twoFactorEnabled,
        twoFactorMethod: dto.twoFactorMethod ?? current.twoFactorMethod,
        ...(passwordHash ? { passwordHash } : {}),
      } as any);
      if (!updated) throw new NotFoundException('User not found');
      const saved = await this.repo.save(updated);
      const { passwordHash: _, ...rest } = saved as any;
      return rest;
    } catch (err: any) {
      if (
        err instanceof BadRequestException ||
        err instanceof NotFoundException ||
        err instanceof ConflictException
      )
        throw err;
      if (this.isDuplicateError(err))
        throw new ConflictException('Duplicate user detected');
      throw new InternalServerErrorException('Failed to update user');
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const result = await this.repo.delete(id);
      if (!result.affected) throw new NotFoundException('User not found');
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw new InternalServerErrorException('Failed to delete user');
    }
  }

  async updateUserRoleByEmployeeId(
    employeeId: string,
    newRole: UserRole,
  ): Promise<void> {
    try {
      const user = await this.repo.findOne({
        where: { employee: { id: employeeId } },
      });
      if (!user) {
        throw new NotFoundException('User not found for the given employee ID');
      }
      user.role = newRole;
      await this.repo.save(user);
    } catch (err) {
      throw err;
    }
  }
}
