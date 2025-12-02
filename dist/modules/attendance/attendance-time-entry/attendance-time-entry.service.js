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
exports.AttendanceTimeEntryService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const attendance_time_entry_entity_1 = require("./entities/attendance-time-entry.entity");
let AttendanceTimeEntryService = class AttendanceTimeEntryService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    parseTime(t) {
        if (!t)
            return null;
        const m = /^([0-1]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(t);
        if (!m)
            throw new common_1.BadRequestException('Invalid time format, expected HH:MM[:SS]');
        return {
            h: parseInt(m[1], 10),
            m: parseInt(m[2], 10),
            s: parseInt(m[3] || '0', 10),
        };
    }
    minutesBetween(start, end) {
        const a = this.parseTime(start);
        const b = this.parseTime(end);
        const startMin = a.h * 60 + a.m + Math.floor(a.s / 60);
        const endMin = b.h * 60 + b.m + Math.floor(b.s / 60);
        if (endMin < startMin)
            throw new common_1.BadRequestException('endTime cannot be before startTime');
        return endMin - startMin;
    }
    async ensureNoOverlap(employeeId, date, start, end, excludeId) {
        const qb = this.repo
            .createQueryBuilder('e')
            .where('e.employeeId = :employeeId', { employeeId })
            .andWhere('e.date = :date', { date })
            .andWhere('e.startTime < :end AND e.endTime > :start', { start, end });
        if (excludeId)
            qb.andWhere('e.id != :excludeId', { excludeId });
        const conflict = await qb.getOne();
        if (conflict)
            throw new common_1.ConflictException('Overlapping time entry exists for this employee and date');
    }
    normalize(dto) {
        return {
            type: dto.type ?? attendance_time_entry_entity_1.TimeEntryType.WORK,
            source: dto.source ?? attendance_time_entry_entity_1.TimeEntrySource.MANUAL,
        };
    }
    async create(dto) {
        try {
            const d = this.toDate(dto.date);
            let duration = 0;
            if (!d || isNaN(d.getTime()))
                throw new common_1.BadRequestException('Invalid date');
            const isValidTime = (t) => typeof t === 'string' && t.trim() !== '' && /^\d{2}:\d{2}$/.test(t);
            if (isValidTime(dto.startTime) && isValidTime(dto.endTime)) {
                duration = this.minutesBetween(dto.startTime, dto.endTime);
            }
            await this.ensureNoOverlap(dto.employeeId, dto.date, dto.startTime, dto.endTime);
            const { type, source } = this.normalize({
                type: dto.type,
                source: dto.source,
            });
            const entity = this.repo.create({
                ...dto,
                type,
                source,
                durationMinutes: duration,
            });
            return await this.repo.save(entity);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to create attendance time entry');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ notes: (0, typeorm_2.Like)(term) });
            }
            console.log(query);
            console.log(query.isApproved);
            const baseWhere = {};
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.type)
                baseWhere.type = query.type;
            if (query.hrId)
                baseWhere.hrId = query.hrId;
            if (query.managerId)
                baseWhere.managerId = query.managerId;
            if (query.source)
                baseWhere.source = query.source;
            if (typeof query.isApproved === 'boolean')
                baseWhere.isApproved = query.isApproved;
            if (query.dateFrom || query.dateTo) {
                const from = query.dateFrom ?? '0001-01-01';
                const to = query.dateTo ?? '9999-12-31';
                baseWhere.date = (0, typeorm_2.Between)(from, to);
            }
            const orderBy = query.sortBy ?? 'createdAt';
            const orderDir = (query.sortOrder ?? 'DESC');
            const options = {
                where: where.length
                    ? where.map((w) => ({ ...w, ...baseWhere }))
                    : baseWhere,
                order: { [orderBy]: orderDir },
                relations: ['employee'],
            };
            if (query.page && query.limit) {
                options.skip = (query.page - 1) * query.limit;
                options.take = query.limit;
            }
            return await this.repo.find(options);
        }
        catch (err) {
            throw new common_1.InternalServerErrorException('Failed to fetch attendance time entries');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Attendance time entry not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch attendance time entry');
        }
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Attendance time entry not found');
            const employeeId = dto.employeeId ?? current.employeeId;
            const date = dto.date ?? current.date;
            const startTime = dto.startTime ?? current.startTime;
            const endTime = dto.endTime ?? current.endTime;
            const d = this.toDate(date);
            if (!d || isNaN(d.getTime()))
                throw new common_1.BadRequestException('Invalid date');
            const duration = this.minutesBetween(startTime, endTime);
            const { type, source } = this.normalize({
                type: dto.type ?? current.type,
                source: dto.source ?? current.source,
            });
            const updated = await this.repo.preload({
                id,
                ...dto,
                employeeId,
                date,
                startTime,
                endTime,
                durationMinutes: duration,
                type,
                source,
            });
            if (!updated)
                throw new common_1.NotFoundException('Attendance time entry not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update attendance time entry');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Attendance time entry not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete attendance time entry');
        }
    }
};
exports.AttendanceTimeEntryService = AttendanceTimeEntryService;
exports.AttendanceTimeEntryService = AttendanceTimeEntryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(attendance_time_entry_entity_1.AttendanceTimeEntry)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AttendanceTimeEntryService);
//# sourceMappingURL=attendance-time-entry.service.js.map