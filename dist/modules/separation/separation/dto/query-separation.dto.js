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
exports.QuerySeparationDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const separation_entity_1 = require("../entities/separation.entity");
class QuerySeparationDto {
    page;
    limit;
    employeeId;
    managerId;
    status;
    assetStatus;
    type;
    intendedFrom;
    intendedTo;
    lastWorkingFrom;
    lastWorkingTo;
    search;
    sortBy;
    sortOrder;
    reasonId;
    managerApproval;
    hrId;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, employeeId: { required: false, type: () => String }, managerId: { required: false, type: () => String }, status: { required: false, enum: require("../entities/separation.entity").SeparationStatus }, assetStatus: { required: false, enum: require("../entities/separation.entity").AssetClearanceStatus }, type: { required: false, enum: require("../entities/separation.entity").Types }, intendedFrom: { required: false, type: () => String }, intendedTo: { required: false, type: () => String }, lastWorkingFrom: { required: false, type: () => String }, lastWorkingTo: { required: false, type: () => String }, search: { required: false, type: () => String, maxLength: 4000 }, sortBy: { required: false, type: () => Object, enum: [
                    'createdAt',
                    'intendedDate',
                    'intendedLastWorkingDate',
                    'approvedLastWorkingDate',
                    'noticePeriodEndDate',
                    'changedAt',
                    'finalizedAt',
                ] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] }, reasonId: { required: false, type: () => String, pattern: "/^[0-9a-fA-F-]{36}$/" }, managerApproval: { required: false, type: () => Boolean }, hrId: { required: false, type: () => String } };
    }
}
exports.QuerySeparationDto = QuerySeparationDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySeparationDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySeparationDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "managerId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(separation_entity_1.SeparationStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(separation_entity_1.AssetClearanceStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "assetStatus", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(separation_entity_1.Types),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "intendedFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "intendedTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "lastWorkingFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "lastWorkingTo", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(4000),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsIn)([
        'createdAt',
        'intendedDate',
        'intendedLastWorkingDate',
        'approvedLastWorkingDate',
        'noticePeriodEndDate',
        'changedAt',
        'finalizedAt',
    ]),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "sortOrder", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[0-9a-fA-F-]{36}$/),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "reasonId", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QuerySeparationDto.prototype, "managerApproval", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationDto.prototype, "hrId", void 0);
//# sourceMappingURL=query-separation.dto.js.map