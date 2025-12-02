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
exports.SeparationTask = exports.SeparationTaskPriority = exports.SeparationTaskStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const separation_entity_1 = require("../../separation/entities/separation.entity");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var SeparationTaskStatus;
(function (SeparationTaskStatus) {
    SeparationTaskStatus["PENDING"] = "pending";
    SeparationTaskStatus["IN_PROGRESS"] = "in_progress";
    SeparationTaskStatus["BLOCKED"] = "blocked";
    SeparationTaskStatus["COMPLETED"] = "completed";
    SeparationTaskStatus["CANCELED"] = "canceled";
})(SeparationTaskStatus || (exports.SeparationTaskStatus = SeparationTaskStatus = {}));
var SeparationTaskPriority;
(function (SeparationTaskPriority) {
    SeparationTaskPriority["LOW"] = "low";
    SeparationTaskPriority["MEDIUM"] = "medium";
    SeparationTaskPriority["HIGH"] = "high";
    SeparationTaskPriority["CRITICAL"] = "critical";
})(SeparationTaskPriority || (exports.SeparationTaskPriority = SeparationTaskPriority = {}));
let SeparationTask = class SeparationTask {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    separationId;
    separation;
    title;
    description;
    priority;
    status;
    assignedTo;
    dueDate;
    completedAt;
    completedBy;
    remarks;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, separationId: { required: true, type: () => String }, separation: { required: false, type: () => require("../../separation/entities/separation.entity").Separation }, title: { required: true, type: () => String }, description: { required: false, type: () => String, nullable: true }, priority: { required: true, enum: require("./separation-task.entity").SeparationTaskPriority }, status: { required: true, enum: require("./separation-task.entity").SeparationTaskStatus }, assignedTo: { required: false, type: () => Number, nullable: true }, dueDate: { required: false, type: () => String, nullable: true }, completedAt: { required: false, type: () => Date, nullable: true }, completedBy: { required: false, type: () => Number, nullable: true }, remarks: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.SeparationTask = SeparationTask;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], SeparationTask.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SeparationTask.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], SeparationTask.prototype, "separationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => separation_entity_1.Separation, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'separationId' }),
    __metadata("design:type", separation_entity_1.Separation)
], SeparationTask.prototype, "separation", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], SeparationTask.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], SeparationTask.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: SeparationTaskPriority,
        default: SeparationTaskPriority.MEDIUM,
    }),
    __metadata("design:type", String)
], SeparationTask.prototype, "priority", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: SeparationTaskStatus,
        default: SeparationTaskStatus.PENDING,
    }),
    __metadata("design:type", String)
], SeparationTask.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], SeparationTask.prototype, "assignedTo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], SeparationTask.prototype, "dueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], SeparationTask.prototype, "completedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], SeparationTask.prototype, "completedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], SeparationTask.prototype, "remarks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SeparationTask.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], SeparationTask.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], SeparationTask.prototype, "updatedAt", void 0);
exports.SeparationTask = SeparationTask = __decorate([
    (0, typeorm_1.Entity)({ name: 'separation_task' }),
    (0, typeorm_1.Index)('IDX_separation_task_separationId', ['separationId']),
    (0, typeorm_1.Index)('IDX_separation_task_status', ['status']),
    (0, typeorm_1.Index)('IDX_separation_task_assignedTo', ['assignedTo']),
    (0, typeorm_1.Index)('IDX_separation_task_dueDate', ['dueDate'])
], SeparationTask);
//# sourceMappingURL=separation-task.entity.js.map