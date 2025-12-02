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
exports.AttendanceDayController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const attendance_day_service_1 = require("./attendance-day.service");
const create_attendance_day_dto_1 = require("./dto/create-attendance-day.dto");
const update_attendance_day_dto_1 = require("./dto/update-attendance-day.dto");
const query_attendance_day_dto_1 = require("./dto/query-attendance-day.dto");
let AttendanceDayController = class AttendanceDayController {
    service;
    constructor(service) {
        this.service = service;
    }
    async create(dto) {
        try {
            return await this.service.create(dto);
        }
        catch (err) {
            throw err;
        }
    }
    async findAll(query) {
        try {
            return await this.service.findAll(query);
        }
        catch (err) {
            throw err;
        }
    }
    async findOne(id) {
        try {
            return await this.service.findOne(id);
        }
        catch (err) {
            throw err;
        }
    }
    async update(id, dto) {
        try {
            return await this.service.update(id, dto);
        }
        catch (err) {
            throw err;
        }
    }
    async remove(id) {
        try {
            await this.service.remove(id);
        }
        catch (err) {
            throw err;
        }
    }
    async cronTrigger(date) {
        try {
            await this.service.consolidateDailyAttendance(date);
        }
        catch (err) {
            throw err;
        }
    }
};
exports.AttendanceDayController = AttendanceDayController;
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: Object }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_attendance_day_dto_1.CreateAttendanceDayDto]),
    __metadata("design:returntype", Promise)
], AttendanceDayController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./entities/attendance-day.entity").AttendanceDay] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_attendance_day_dto_1.QueryAttendanceDayDto]),
    __metadata("design:returntype", Promise)
], AttendanceDayController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/attendance-day.entity").AttendanceDay }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AttendanceDayController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/attendance-day.entity").AttendanceDay }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_attendance_day_dto_1.UpdateAttendanceDayDto]),
    __metadata("design:returntype", Promise)
], AttendanceDayController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AttendanceDayController.prototype, "remove", null);
__decorate([
    (0, common_1.Patch)('cronTrigger/:date'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AttendanceDayController.prototype, "cronTrigger", null);
exports.AttendanceDayController = AttendanceDayController = __decorate([
    (0, common_1.Controller)('attendance-days'),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    })),
    __metadata("design:paramtypes", [attendance_day_service_1.AttendanceDayService])
], AttendanceDayController);
//# sourceMappingURL=attendance-day.controller.js.map