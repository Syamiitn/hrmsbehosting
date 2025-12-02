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
exports.ExitProcess = exports.ExitProcessStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var ExitProcessStatus;
(function (ExitProcessStatus) {
    ExitProcessStatus["INITIATED"] = "initiated";
    ExitProcessStatus["IN_PROGRESS"] = "in_progress";
    ExitProcessStatus["CLEARED"] = "cleared";
    ExitProcessStatus["COMPLETED"] = "completed";
    ExitProcessStatus["CANCELED"] = "canceled";
})(ExitProcessStatus || (exports.ExitProcessStatus = ExitProcessStatus = {}));
let ExitProcess = class ExitProcess {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeId;
    status;
    startDate;
    plannedExitDate;
    actualExitDate;
    exitInterviewDate;
    reason;
    assetsCleared;
    financeCleared;
    itCleared;
    hrCleared;
    managerCleared;
    clearanceNotes;
    completedAt;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, status: { required: true, enum: require("./exit-process.entity").ExitProcessStatus }, startDate: { required: true, type: () => String }, plannedExitDate: { required: false, type: () => String, nullable: true }, actualExitDate: { required: false, type: () => String, nullable: true }, exitInterviewDate: { required: false, type: () => String, nullable: true }, reason: { required: false, type: () => String, nullable: true }, assetsCleared: { required: true, type: () => Boolean }, financeCleared: { required: true, type: () => Boolean }, itCleared: { required: true, type: () => Boolean }, hrCleared: { required: true, type: () => Boolean }, managerCleared: { required: true, type: () => Boolean }, clearanceNotes: { required: false, type: () => String, nullable: true }, completedAt: { required: false, type: () => Date, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.ExitProcess = ExitProcess;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ExitProcess.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ExitProcess.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], ExitProcess.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ExitProcessStatus,
        default: ExitProcessStatus.INITIATED,
    }),
    __metadata("design:type", String)
], ExitProcess.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], ExitProcess.prototype, "startDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], ExitProcess.prototype, "plannedExitDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], ExitProcess.prototype, "actualExitDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], ExitProcess.prototype, "exitInterviewDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ExitProcess.prototype, "reason", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ExitProcess.prototype, "assetsCleared", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ExitProcess.prototype, "financeCleared", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ExitProcess.prototype, "itCleared", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ExitProcess.prototype, "hrCleared", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], ExitProcess.prototype, "managerCleared", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ExitProcess.prototype, "clearanceNotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], ExitProcess.prototype, "completedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], ExitProcess.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], ExitProcess.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], ExitProcess.prototype, "updatedAt", void 0);
exports.ExitProcess = ExitProcess = __decorate([
    (0, typeorm_1.Entity)({ name: 'exit_processes' }),
    (0, typeorm_1.Index)('IDX_exit_process_employee', ['employeeId']),
    (0, typeorm_1.Index)('IDX_exit_process_status', ['status']),
    (0, typeorm_1.Index)('IDX_exit_process_start', ['startDate']),
    (0, typeorm_1.Index)('IDX_exit_process_planned', ['plannedExitDate']),
    (0, typeorm_1.Index)('IDX_exit_process_actual', ['actualExitDate'])
], ExitProcess);
//# sourceMappingURL=exit-process.entity.js.map