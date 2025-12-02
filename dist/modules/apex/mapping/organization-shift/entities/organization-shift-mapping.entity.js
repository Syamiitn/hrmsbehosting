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
exports.OrganizationShiftMapping = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../../../organization/entities/organization.entity");
const shift_entity_1 = require("../../../shift/entities/shift.entity");
const user_entity_1 = require("../../../user/entities/user.entity");
const uuid_util_1 = require("../../../../../common/utils/uuid.util");
let OrganizationShiftMapping = class OrganizationShiftMapping {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    organizationId;
    shiftId;
    organization;
    shift;
    order;
    metadata;
    createdByUserId;
    createdByUser;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, organizationId: { required: true, type: () => String }, shiftId: { required: true, type: () => String }, organization: { required: true, type: () => require("../../../organization/entities/organization.entity").Organization }, shift: { required: true, type: () => require("../../../shift/entities/shift.entity").Shift }, order: { required: false, type: () => Number, nullable: true }, metadata: { required: false, type: () => Object }, createdByUserId: { required: false, type: () => String, nullable: true }, createdByUser: { required: false, type: () => require("../../../user/entities/user.entity").User, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.OrganizationShiftMapping = OrganizationShiftMapping;
__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    __metadata("design:type", String)
], OrganizationShiftMapping.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OrganizationShiftMapping.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], OrganizationShiftMapping.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], OrganizationShiftMapping.prototype, "shiftId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId' }),
    __metadata("design:type", organization_entity_1.Organization)
], OrganizationShiftMapping.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => shift_entity_1.Shift, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'shiftId' }),
    __metadata("design:type", shift_entity_1.Shift)
], OrganizationShiftMapping.prototype, "shift", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], OrganizationShiftMapping.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], OrganizationShiftMapping.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OrganizationShiftMapping.prototype, "createdByUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'createdByUserId' }),
    __metadata("design:type", Object)
], OrganizationShiftMapping.prototype, "createdByUser", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], OrganizationShiftMapping.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], OrganizationShiftMapping.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], OrganizationShiftMapping.prototype, "updatedAt", void 0);
exports.OrganizationShiftMapping = OrganizationShiftMapping = __decorate([
    (0, typeorm_1.Entity)({ name: 'organization_shift_mapping' }),
    (0, typeorm_1.Unique)('UQ_org_shift', ['organizationId', 'shiftId']),
    (0, typeorm_1.Index)('IDX_org_shift_orgId', ['organizationId']),
    (0, typeorm_1.Index)('IDX_org_shift_shiftId', ['shiftId']),
    (0, typeorm_1.Index)('IDX_org_shift_order', ['order'])
], OrganizationShiftMapping);
//# sourceMappingURL=organization-shift-mapping.entity.js.map