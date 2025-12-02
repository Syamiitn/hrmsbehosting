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
exports.QueryHolidayDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const holiday_entity_1 = require("../entities/holiday.entity");
class QueryHolidayDto {
    page;
    limit;
    search;
    type;
    country;
    state;
    city;
    isRecurring;
    isActive;
    dateFrom;
    dateTo;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, search: { required: false, type: () => String, maxLength: 120 }, type: { required: false, enum: require("../entities/holiday.entity").HolidayType }, country: { required: false, type: () => String, maxLength: 3 }, state: { required: false, type: () => String, maxLength: 120 }, city: { required: false, type: () => String, maxLength: 120 }, isRecurring: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, dateFrom: { required: false, type: () => String }, dateTo: { required: false, type: () => String }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'date', 'name'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryHolidayDto = QueryHolidayDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryHolidayDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryHolidayDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryHolidayDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(holiday_entity_1.HolidayType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryHolidayDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(3),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryHolidayDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryHolidayDto.prototype, "state", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(120),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryHolidayDto.prototype, "city", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryHolidayDto.prototype, "isRecurring", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() === 'true' : value),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryHolidayDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryHolidayDto.prototype, "dateFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryHolidayDto.prototype, "dateTo", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'date', 'name']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryHolidayDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryHolidayDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-holiday.dto.js.map