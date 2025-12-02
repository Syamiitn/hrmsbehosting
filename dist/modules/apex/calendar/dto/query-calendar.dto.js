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
exports.QueryCalendarDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class QueryCalendarDto {
    page;
    limit;
    search;
    timezone;
    country;
    region;
    isDefault;
    isActive;
    effectiveFromFrom;
    effectiveFromTo;
    effectiveToFrom;
    effectiveToTo;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, search: { required: false, type: () => String, maxLength: 160 }, timezone: { required: false, type: () => String, maxLength: 64 }, country: { required: false, type: () => String, maxLength: 3 }, region: { required: false, type: () => String, maxLength: 120 }, isDefault: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, effectiveFromFrom: { required: false, type: () => String }, effectiveFromTo: { required: false, type: () => String }, effectiveToFrom: { required: false, type: () => String }, effectiveToTo: { required: false, type: () => String }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'name', 'effectiveFrom'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryCalendarDto = QueryCalendarDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryCalendarDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryCalendarDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryCalendarDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryCalendarDto.prototype, "timezone", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(3),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryCalendarDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryCalendarDto.prototype, "region", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryCalendarDto.prototype, "isDefault", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryCalendarDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryCalendarDto.prototype, "effectiveFromFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryCalendarDto.prototype, "effectiveFromTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryCalendarDto.prototype, "effectiveToFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryCalendarDto.prototype, "effectiveToTo", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'name', 'effectiveFrom']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryCalendarDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryCalendarDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-calendar.dto.js.map