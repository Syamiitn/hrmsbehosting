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
exports.QueryTemplateDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const template_entity_1 = require("../entities/template.entity");
const toBoolean = ({ value }) => {
    if (typeof value === 'boolean')
        return value;
    if (typeof value === 'string')
        return ['true', '1', 'yes', 'on'].includes(value.toLowerCase());
    return undefined;
};
class QueryTemplateDto {
    page;
    limit;
    search;
    category;
    format;
    ownerUserId;
    isActive;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, search: { required: false, type: () => String, maxLength: 400 }, category: { required: false, enum: require("../entities/template.entity").TemplateCategory }, format: { required: false, enum: require("../entities/template.entity").TemplateFormat }, ownerUserId: { required: false, type: () => String }, isActive: { required: false, type: () => Boolean }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'name', 'code', 'updatedAt'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryTemplateDto = QueryTemplateDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryTemplateDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryTemplateDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(400),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryTemplateDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(template_entity_1.TemplateCategory),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryTemplateDto.prototype, "category", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(template_entity_1.TemplateFormat),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryTemplateDto.prototype, "format", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryTemplateDto.prototype, "ownerUserId", void 0);
__decorate([
    (0, class_transformer_1.Transform)(toBoolean),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryTemplateDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'name', 'code', 'updatedAt']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryTemplateDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryTemplateDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-template.dto.js.map