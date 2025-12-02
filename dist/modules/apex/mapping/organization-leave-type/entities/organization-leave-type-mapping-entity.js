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
exports.OrganizationLeaveTypeMapping = void 0;
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../../../organization/entities/organization.entity");
const leave_type_entity_1 = require("../../../../leave/leave-type/entities/leave-type.entity");
const user_entity_1 = require("../../../user/entities/user.entity");
const uuid_util_1 = require("../../../../../common/utils/uuid.util");
let OrganizationLeaveTypeMapping = class OrganizationLeaveTypeMapping {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    organizationId;
    leaveTypeId;
    organization;
    leaveType;
    order;
    metadata;
    createdByUserId;
    createdByUser;
    isActive;
    createdAt;
    updatedAt;
};
exports.OrganizationLeaveTypeMapping = OrganizationLeaveTypeMapping;
__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    __metadata("design:type", String)
], OrganizationLeaveTypeMapping.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OrganizationLeaveTypeMapping.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], OrganizationLeaveTypeMapping.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], OrganizationLeaveTypeMapping.prototype, "leaveTypeId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId' }),
    __metadata("design:type", organization_entity_1.Organization)
], OrganizationLeaveTypeMapping.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => leave_type_entity_1.LeaveType, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'leaveTypeId' }),
    __metadata("design:type", leave_type_entity_1.LeaveType)
], OrganizationLeaveTypeMapping.prototype, "leaveType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], OrganizationLeaveTypeMapping.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], OrganizationLeaveTypeMapping.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OrganizationLeaveTypeMapping.prototype, "createdByUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'createdByUserId' }),
    __metadata("design:type", Object)
], OrganizationLeaveTypeMapping.prototype, "createdByUser", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], OrganizationLeaveTypeMapping.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], OrganizationLeaveTypeMapping.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], OrganizationLeaveTypeMapping.prototype, "updatedAt", void 0);
exports.OrganizationLeaveTypeMapping = OrganizationLeaveTypeMapping = __decorate([
    (0, typeorm_1.Entity)({ name: 'organization_leave_type_mapping' }),
    (0, typeorm_1.Unique)('UQ_org_leave_type', ['organizationId', 'leaveTypeId']),
    (0, typeorm_1.Index)('IDX_org_leave_type_orgId', ['organizationId']),
    (0, typeorm_1.Index)('IDX_org_leave_type_leaveTypeId', ['leaveTypeId']),
    (0, typeorm_1.Index)('IDX_org_leave_type_order', ['order'])
], OrganizationLeaveTypeMapping);
//# sourceMappingURL=organization-leave-type-mapping-entity.js.map