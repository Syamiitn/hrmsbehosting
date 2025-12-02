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
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueryAttendanceTimeEntryDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const class_transformer_2 = require("class-transformer");
const attendance_time_entry_entity_1 = require("../entities/attendance-time-entry.entity");
class QueryAttendanceTimeEntryDto {
    page;
    limit;
    employeeId;
    dateFrom;
    dateTo;
    type;
    source;
    search;
    sortBy;
    sortOrder;
    isApproved;
    hrId;
    managerId;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, employeeId: { required: false, type: () => String }, dateFrom: { required: false, type: () => String }, dateTo: { required: false, type: () => String }, type: { required: false, enum: require("../entities/attendance-time-entry.entity").TimeEntryType }, source: { required: false, enum: require("../entities/attendance-time-entry.entity").TimeEntrySource }, search: { required: false, type: () => String, maxLength: 120 }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'date', 'startTime'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] }, isApproved: { required: false, type: () => Boolean }, hrId: { required: false, type: () => String }, managerId: { required: false, type: () => String } };
    }
}
exports.QueryAttendanceTimeEntryDto = QueryAttendanceTimeEntryDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryAttendanceTimeEntryDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryAttendanceTimeEntryDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceTimeEntryDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceTimeEntryDto.prototype, "dateFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceTimeEntryDto.prototype, "dateTo", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(attendance_time_entry_entity_1.TimeEntryType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceTimeEntryDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(attendance_time_entry_entity_1.TimeEntrySource),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceTimeEntryDto.prototype, "source", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceTimeEntryDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'date', 'startTime']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceTimeEntryDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceTimeEntryDto.prototype, "sortOrder", void 0);
__decorate([
    (0, class_transformer_2.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryAttendanceTimeEntryDto.prototype, "isApproved", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceTimeEntryDto.prototype, "hrId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryAttendanceTimeEntryDto.prototype, "managerId", void 0);
//# sourceMappingURL=query-attendance-time-entry.dto.js.map