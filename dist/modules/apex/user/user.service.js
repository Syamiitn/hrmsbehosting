"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./entities/user.entity");
const bcrypt = __importStar(require("bcrypt"));
const config_1 = require("@nestjs/config");
let UserService = class UserService {
    repo;
    config;
    constructor(repo, config) {
        this.repo = repo;
        this.config = config;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    async ensureUniqueFields(dto, excludeId) {
        if (dto.email) {
            const existing = await this.repo.findOne({ where: { email: dto.email } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Email already exists');
            }
        }
        if (dto.phone) {
            const existing = await this.repo.findOne({
                where: { phone: dto.phone },
            });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Phone Number already exists');
            }
        }
    }
    hashPassword(password) {
        if (!password || password.length < 8)
            throw new common_1.BadRequestException('Password must be at least 8 characters');
        const rounds = this.config.get('auth.saltRounds', 10);
        return bcrypt.hashSync(password, rounds);
    }
    async create(dto) {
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
                role: dto.role ?? user_entity_1.UserRole.USER,
                passwordHash: hash,
                isEmailVerified: dto.isEmailVerified ?? false,
                isActive: dto.isActive ?? true,
                ...(typeof dto.twoFactorEnabled === 'boolean'
                    ? { twoFactorEnabled: dto.twoFactorEnabled }
                    : {}),
                ...(dto.twoFactorMethod
                    ? { twoFactorMethod: dto.twoFactorMethod }
                    : {}),
            });
            console.log(`4444444444444444 create method in user service`);
            const saved = await this.repo.save(entity);
            const { passwordHash, ...rest } = saved;
            console.log(`55555555555555555 create method in user service`);
            return rest;
        }
        catch (err) {
            throw err;
        }
    }
    async findAll(query, selected) {
        try {
            const page = query.page ?? 1;
            const limit = query.limit ?? 20;
            const skip = (page - 1) * limit;
            const qb = this.repo
                .createQueryBuilder('user')
                .skip(skip)
                .take(limit);
            if (query.role)
                qb.andWhere('user.role = :role', { role: query.role });
            if (typeof query.isActive === 'boolean')
                qb.andWhere('user.isActive = :active', { active: query.isActive });
            if (typeof query.isEmailVerified === 'boolean')
                qb.andWhere('user.isEmailVerified = :verified', {
                    verified: query.isEmailVerified,
                });
            if (query.search) {
                const term = `%${query.search}%`;
                qb.andWhere(new typeorm_2.Brackets((qb) => {
                    qb.where('LOWER(user.email) LIKE LOWER(:term)', { term }).orWhere('LOWER(user.phone) LIKE LOWER(:term)', { term });
                }));
            }
            const { user: userFields = [], ...joinedFields } = selected;
            if (userFields.length) {
                qb.select(userFields.map((f) => `user.${f}`));
            }
            for (const path of Object.keys(joinedFields)) {
                const alias = path.split('.').at(-1);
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
        }
        catch (err) {
            throw err;
        }
    }
    async findOne(id) {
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
            if (!user)
                throw new common_1.NotFoundException('User not found');
            return user;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch user');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('User not found');
            if (dto.email || dto.phone) {
                await this.ensureUniqueFields({ email: dto.email, phone: dto.phone }, id);
            }
            let passwordHash = undefined;
            if (dto.password) {
                passwordHash = this.hashPassword(dto.password);
            }
            const updated = await this.repo.preload({
                id,
                email: dto.email ?? current.email,
                phone: dto.phone ?? current.phone,
                role: dto.role ?? current.role,
                isEmailVerified: dto.isEmailVerified ?? current.isEmailVerified,
                isActive: dto.isActive ?? current.isActive,
                twoFactorEnabled: typeof dto.twoFactorEnabled === 'boolean'
                    ? dto.twoFactorEnabled
                    : current.twoFactorEnabled,
                twoFactorMethod: dto.twoFactorMethod ?? current.twoFactorMethod,
                ...(passwordHash ? { passwordHash } : {}),
            });
            if (!updated)
                throw new common_1.NotFoundException('User not found');
            const saved = await this.repo.save(updated);
            const { passwordHash: _, ...rest } = saved;
            return rest;
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate user detected');
            throw new common_1.InternalServerErrorException('Failed to update user');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('User not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete user');
        }
    }
    async updateUserRoleByEmployeeId(employeeId, newRole) {
        try {
            const user = await this.repo.findOne({
                where: { employee: { id: employeeId } },
            });
            if (!user) {
                throw new common_1.NotFoundException('User not found for the given employee ID');
            }
            user.role = newRole;
            await this.repo.save(user);
        }
        catch (err) {
            throw err;
        }
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        config_1.ConfigService])
], UserService);
//# sourceMappingURL=user.service.js.map