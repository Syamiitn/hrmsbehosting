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
exports.ExitChecklistMaster = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
let ExitChecklistMaster = class ExitChecklistMaster {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    name;
    code;
    category;
    description;
    isMandatory;
    requiresAssetClearance;
    requiresFinanceClearance;
    requiresItClearance;
    requiresHrInterview;
    defaultAssigneeId;
    estimatedDays;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, code: { required: false, type: () => String, nullable: true }, category: { required: false, type: () => String, nullable: true }, description: { required: false, type: () => String, nullable: true }, isMandatory: { required: true, type: () => Boolean }, requiresAssetClearance: { required: true, type: () => Boolean }, requiresFinanceClearance: { required: true, type: () => Boolean }, requiresItClearance: { required: true, type: () => Boolean }, requiresHrInterview: { required: true, type: () => Boolean }, defaultAssigneeId: { required: false, type: () => String, nullable: true }, estimatedDays: { required: false, type: () => Number, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.ExitChecklistMaster = ExitChecklistMaster;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ExitChecklistMaster.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ExitChecklistMaster.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], ExitChecklistMaster.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40, nullable: true, unique: true }),
    __metadata("design:type", Object)
], ExitChecklistMaster.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], ExitChecklistMaster.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ExitChecklistMaster.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ExitChecklistMaster.prototype, "isMandatory", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ExitChecklistMaster.prototype, "requiresAssetClearance", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ExitChecklistMaster.prototype, "requiresFinanceClearance", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ExitChecklistMaster.prototype, "requiresItClearance", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ExitChecklistMaster.prototype, "requiresHrInterview", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ExitChecklistMaster.prototype, "defaultAssigneeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], ExitChecklistMaster.prototype, "estimatedDays", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ExitChecklistMaster.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], ExitChecklistMaster.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], ExitChecklistMaster.prototype, "updatedAt", void 0);
exports.ExitChecklistMaster = ExitChecklistMaster = __decorate([
    (0, typeorm_1.Entity)({ name: 'exit_checklist_master' }),
    (0, typeorm_1.Unique)('UQ_exit_checklist_master_name', ['name']),
    (0, typeorm_1.Unique)('UQ_exit_checklist_master_code', ['code']),
    (0, typeorm_1.Index)('IDX_exit_checklist_master_category', ['category']),
    (0, typeorm_1.Index)('IDX_exit_checklist_master_isActive', ['isActive'])
], ExitChecklistMaster);
//# sourceMappingURL=exit-checklist-master.entity.js.map