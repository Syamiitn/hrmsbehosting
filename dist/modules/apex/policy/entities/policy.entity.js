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
exports.Policy = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../user/entities/user.entity");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
let Policy = class Policy {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    policyCode;
    title;
    description;
    category;
    documentUrl;
    version;
    effectiveFrom;
    effectiveTo;
    isMandatory;
    isActive;
    visibleToRoles;
    createdByUserId;
    createdByUser;
    createdAt;
    companies;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, policyCode: { required: true, type: () => String }, title: { required: true, type: () => String }, description: { required: false, type: () => String, nullable: true }, category: { required: true, type: () => String }, documentUrl: { required: false, type: () => String, nullable: true }, version: { required: true, type: () => String }, effectiveFrom: { required: false, type: () => String, nullable: true }, effectiveTo: { required: false, type: () => String, nullable: true }, isMandatory: { required: true, type: () => Boolean }, isActive: { required: true, type: () => Boolean }, visibleToRoles: { required: false, type: () => [String], nullable: true }, createdByUserId: { required: false, type: () => String, nullable: true }, createdByUser: { required: false, type: () => require("../../user/entities/user.entity").User, nullable: true }, createdAt: { required: true, type: () => Date }, companies: { required: false, type: () => [Object] }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.Policy = Policy;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Policy.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Policy.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40, unique: true }),
    __metadata("design:type", String)
], Policy.prototype, "policyCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], Policy.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Policy.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 75 }),
    __metadata("design:type", String)
], Policy.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Policy.prototype, "documentUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, default: 'v1.0' }),
    __metadata("design:type", String)
], Policy.prototype, "version", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Policy.prototype, "effectiveFrom", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Policy.prototype, "effectiveTo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Policy.prototype, "isMandatory", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Policy.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Policy.prototype, "visibleToRoles", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", Object)
], Policy.prototype, "createdByUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { onDelete: 'SET NULL', nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'createdByUserId' }),
    __metadata("design:type", Object)
], Policy.prototype, "createdByUser", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Policy.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Policy.prototype, "companies", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Policy.prototype, "updatedAt", void 0);
exports.Policy = Policy = __decorate([
    (0, typeorm_1.Entity)({ name: 'policy' }),
    (0, typeorm_1.Index)('IDX_policy_category', ['category']),
    (0, typeorm_1.Index)('IDX_policy_isMandatory', ['isMandatory']),
    (0, typeorm_1.Index)('IDX_policy_isActive', ['isActive'])
], Policy);
//# sourceMappingURL=policy.entity.js.map