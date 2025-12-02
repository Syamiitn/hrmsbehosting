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
exports.OrganizationJobTypeMapping = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../../../organization/entities/organization.entity");
const job_type_entity_1 = require("../../../job-type/entities/job-type.entity");
const user_entity_1 = require("../../../user/entities/user.entity");
const uuid_util_1 = require("../../../../../common/utils/uuid.util");
let OrganizationJobTypeMapping = class OrganizationJobTypeMapping {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    organizationId;
    jobTypeId;
    organization;
    jobType;
    order;
    metadata;
    createdByUserId;
    createdByUser;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, organizationId: { required: true, type: () => String }, jobTypeId: { required: true, type: () => String }, organization: { required: true, type: () => require("../../../organization/entities/organization.entity").Organization }, jobType: { required: true, type: () => require("../../../job-type/entities/job-type.entity").JobType }, order: { required: false, type: () => Number, nullable: true }, metadata: { required: false, type: () => Object }, createdByUserId: { required: false, type: () => String, nullable: true }, createdByUser: { required: false, type: () => require("../../../user/entities/user.entity").User, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.OrganizationJobTypeMapping = OrganizationJobTypeMapping;
__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    __metadata("design:type", String)
], OrganizationJobTypeMapping.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OrganizationJobTypeMapping.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], OrganizationJobTypeMapping.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], OrganizationJobTypeMapping.prototype, "jobTypeId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId' }),
    __metadata("design:type", organization_entity_1.Organization)
], OrganizationJobTypeMapping.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => job_type_entity_1.JobType, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'jobTypeId' }),
    __metadata("design:type", job_type_entity_1.JobType)
], OrganizationJobTypeMapping.prototype, "jobType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], OrganizationJobTypeMapping.prototype, "order", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], OrganizationJobTypeMapping.prototype, "metadata", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OrganizationJobTypeMapping.prototype, "createdByUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'createdByUserId' }),
    __metadata("design:type", Object)
], OrganizationJobTypeMapping.prototype, "createdByUser", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], OrganizationJobTypeMapping.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], OrganizationJobTypeMapping.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], OrganizationJobTypeMapping.prototype, "updatedAt", void 0);
exports.OrganizationJobTypeMapping = OrganizationJobTypeMapping = __decorate([
    (0, typeorm_1.Entity)({ name: 'organization_job_type_mapping' }),
    (0, typeorm_1.Unique)('UQ_org_job_type', ['organizationId', 'jobTypeId']),
    (0, typeorm_1.Index)('IDX_org_job_type_orgId', ['organizationId']),
    (0, typeorm_1.Index)('IDX_org_job_type_jobTypeId', ['jobTypeId']),
    (0, typeorm_1.Index)('IDX_org_job_type_order', ['order'])
], OrganizationJobTypeMapping);
//# sourceMappingURL=organization-job-type-mapping.entity.js.map