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
exports.ExitTask = exports.ExitTaskStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var ExitTaskStatus;
(function (ExitTaskStatus) {
    ExitTaskStatus["PENDING"] = "pending";
    ExitTaskStatus["IN_PROGRESS"] = "in_progress";
    ExitTaskStatus["COMPLETED"] = "completed";
    ExitTaskStatus["CANCELED"] = "canceled";
})(ExitTaskStatus || (exports.ExitTaskStatus = ExitTaskStatus = {}));
let ExitTask = class ExitTask {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeId;
    title;
    description;
    status;
    dueDate;
    completedAt;
    assignedToId;
    isMandatory;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, title: { required: true, type: () => String }, description: { required: false, type: () => String, nullable: true }, status: { required: true, enum: require("./exit-task.entity").ExitTaskStatus }, dueDate: { required: false, type: () => String, nullable: true }, completedAt: { required: false, type: () => Date, nullable: true }, assignedToId: { required: false, type: () => String, nullable: true }, isMandatory: { required: true, type: () => Boolean }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.ExitTask = ExitTask;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ExitTask.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ExitTask.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], ExitTask.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], ExitTask.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ExitTask.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ExitTaskStatus,
        default: ExitTaskStatus.PENDING,
    }),
    __metadata("design:type", String)
], ExitTask.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], ExitTask.prototype, "dueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], ExitTask.prototype, "completedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ExitTask.prototype, "assignedToId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ExitTask.prototype, "isMandatory", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ExitTask.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], ExitTask.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], ExitTask.prototype, "updatedAt", void 0);
exports.ExitTask = ExitTask = __decorate([
    (0, typeorm_1.Entity)({ name: 'exit_tasks' }),
    (0, typeorm_1.Index)('IDX_exit_task_employee', ['employeeId']),
    (0, typeorm_1.Index)('IDX_exit_task_status', ['status']),
    (0, typeorm_1.Index)('IDX_exit_task_dueDate', ['dueDate'])
], ExitTask);
//# sourceMappingURL=exit-task.entity.js.map