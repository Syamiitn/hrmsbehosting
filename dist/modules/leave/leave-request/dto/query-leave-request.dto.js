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
exports.QueryLeaveRequestDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const leave_request_entity_1 = require("../entities/leave-request.entity");
class QueryLeaveRequestDto {
    page;
    limit;
    employeeId;
    leaveTypeId;
    status;
    startFrom;
    endTo;
    search;
    sortBy;
    sortOrder;
    managerId;
    hrId;
    outdated;
    overlapped;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, employeeId: { required: false, type: () => String }, leaveTypeId: { required: false, type: () => String }, status: { required: false, enum: require("../entities/leave-request.entity").LeaveRequestStatus }, startFrom: { required: false, type: () => String }, endTo: { required: false, type: () => String }, search: { required: false, type: () => String, maxLength: 1000 }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'startDate', 'endDate'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] }, managerId: { required: false, type: () => String }, hrId: { required: false, type: () => String }, outdated: { required: false, type: () => Boolean }, overlapped: { required: false, type: () => Boolean } };
    }
}
exports.QueryLeaveRequestDto = QueryLeaveRequestDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryLeaveRequestDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryLeaveRequestDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryLeaveRequestDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryLeaveRequestDto.prototype, "leaveTypeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(leave_request_entity_1.LeaveRequestStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryLeaveRequestDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryLeaveRequestDto.prototype, "startFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryLeaveRequestDto.prototype, "endTo", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryLeaveRequestDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'startDate', 'endDate']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryLeaveRequestDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryLeaveRequestDto.prototype, "sortOrder", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryLeaveRequestDto.prototype, "managerId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryLeaveRequestDto.prototype, "hrId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    __metadata("design:type", Boolean)
], QueryLeaveRequestDto.prototype, "outdated", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    __metadata("design:type", Boolean)
], QueryLeaveRequestDto.prototype, "overlapped", void 0);
//# sourceMappingURL=query-leave-request.dto.js.map