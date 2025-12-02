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
exports.Template = exports.TemplateFormat = exports.TemplateCategory = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../common/utils/uuid.util");
var TemplateCategory;
(function (TemplateCategory) {
    TemplateCategory["EMAIL"] = "Email";
    TemplateCategory["SMS"] = "SMS";
    TemplateCategory["OTP"] = "OTP";
    TemplateCategory["DOCUMENT"] = "Document";
    TemplateCategory["OTHER"] = "Other";
})(TemplateCategory || (exports.TemplateCategory = TemplateCategory = {}));
var TemplateFormat;
(function (TemplateFormat) {
    TemplateFormat["TEXT"] = "text";
    TemplateFormat["HTML"] = "html";
    TemplateFormat["MARKDOWN"] = "markdown";
})(TemplateFormat || (exports.TemplateFormat = TemplateFormat = {}));
let Template = class Template {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    name;
    code;
    category;
    format;
    content;
    tags;
    requiredPlaceholders;
    ownerUserId;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, code: { required: true, type: () => String }, category: { required: true, enum: require("./template.entity").TemplateCategory }, format: { required: true, enum: require("./template.entity").TemplateFormat }, content: { required: true, type: () => String }, tags: { required: false, type: () => [String], nullable: true }, requiredPlaceholders: { required: false, type: () => [String], nullable: true }, ownerUserId: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.Template = Template;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Template.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Template.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], Template.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 60 }),
    __metadata("design:type", String)
], Template.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: TemplateCategory }),
    __metadata("design:type", String)
], Template.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: TemplateFormat, default: TemplateFormat.TEXT }),
    __metadata("design:type", String)
], Template.prototype, "format", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Template.prototype, "content", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "tags", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "requiredPlaceholders", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Template.prototype, "ownerUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Template.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Template.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Template.prototype, "updatedAt", void 0);
exports.Template = Template = __decorate([
    (0, typeorm_1.Entity)({ name: 'templates' }),
    (0, typeorm_1.Unique)('UQ_template_code', ['code']),
    (0, typeorm_1.Index)('IDX_template_category', ['category']),
    (0, typeorm_1.Index)('IDX_template_owner', ['ownerUserId']),
    (0, typeorm_1.Index)('IDX_template_isActive', ['isActive'])
], Template);
//# sourceMappingURL=template.entity.js.map