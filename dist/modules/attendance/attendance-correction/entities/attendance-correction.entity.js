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
exports.AttendanceCorrection = exports.AttendanceCorrectionStage = exports.AttendanceCorrectionStatus = exports.AttendanceCorrectionType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
const employee_entity_1 = require("../../../employee/employee/entities/employee.entity");
var AttendanceCorrectionType;
(function (AttendanceCorrectionType) {
    AttendanceCorrectionType["MISSING_IN"] = "MISSING_IN";
    AttendanceCorrectionType["MISSING_OUT"] = "MISSING_OUT";
    AttendanceCorrectionType["WRONG_TIME"] = "WRONG_TIME";
})(AttendanceCorrectionType || (exports.AttendanceCorrectionType = AttendanceCorrectionType = {}));
var AttendanceCorrectionStatus;
(function (AttendanceCorrectionStatus) {
    AttendanceCorrectionStatus["DRAFT"] = "DRAFT";
    AttendanceCorrectionStatus["PENDING"] = "PENDING";
    AttendanceCorrectionStatus["PENDING_MANAGER"] = "PENDING_MANAGER";
    AttendanceCorrectionStatus["PENDING_HR"] = "PENDING_HR";
    AttendanceCorrectionStatus["APPROVED"] = "APPROVED";
    AttendanceCorrectionStatus["REJECTED"] = "REJECTED";
    AttendanceCorrectionStatus["CANCELLED"] = "CANCELLED";
})(AttendanceCorrectionStatus || (exports.AttendanceCorrectionStatus = AttendanceCorrectionStatus = {}));
var AttendanceCorrectionStage;
(function (AttendanceCorrectionStage) {
    AttendanceCorrectionStage["EMPLOYEE"] = "EMPLOYEE";
    AttendanceCorrectionStage["MANAGER"] = "MANAGER";
    AttendanceCorrectionStage["HR"] = "HR";
    AttendanceCorrectionStage["NONE"] = "NONE";
})(AttendanceCorrectionStage || (exports.AttendanceCorrectionStage = AttendanceCorrectionStage = {}));
let AttendanceCorrection = class AttendanceCorrection {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeId;
    submittedByUserId;
    date;
    correctionType;
    requestedCheckInTime;
    requestedCheckOutTime;
    reason;
    status;
    currentStage;
    managerApproverId;
    hrApproverId;
    currentAssigneeId;
    managerReviewerId;
    managerReviewedAt;
    hrReviewerId;
    hrReviewedAt;
    decisionComment;
    rejectionReason;
    approvedAt;
    submittedAt;
    cancelledAt;
    cancelledByUserId;
    createdAt;
    isManagerApproval;
    updatedAt;
    employee;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, submittedByUserId: { required: true, type: () => String }, date: { required: true, type: () => String }, correctionType: { required: true, enum: require("./attendance-correction.entity").AttendanceCorrectionType }, requestedCheckInTime: { required: false, type: () => String, nullable: true }, requestedCheckOutTime: { required: false, type: () => String, nullable: true }, reason: { required: true, type: () => String }, status: { required: true, enum: require("./attendance-correction.entity").AttendanceCorrectionStatus }, currentStage: { required: true, enum: require("./attendance-correction.entity").AttendanceCorrectionStage }, managerApproverId: { required: false, type: () => String, nullable: true }, hrApproverId: { required: false, type: () => String, nullable: true }, currentAssigneeId: { required: false, type: () => String, nullable: true }, managerReviewerId: { required: false, type: () => String, nullable: true }, managerReviewedAt: { required: false, type: () => Date, nullable: true }, hrReviewerId: { required: false, type: () => String, nullable: true }, hrReviewedAt: { required: false, type: () => Date, nullable: true }, decisionComment: { required: false, type: () => String, nullable: true }, rejectionReason: { required: false, type: () => String, nullable: true }, approvedAt: { required: false, type: () => Date, nullable: true }, submittedAt: { required: false, type: () => Date, nullable: true }, cancelledAt: { required: false, type: () => Date, nullable: true }, cancelledByUserId: { required: false, type: () => String, nullable: true }, createdAt: { required: true, type: () => Date }, isManagerApproval: { required: true, type: () => Boolean }, updatedAt: { required: true, type: () => Date }, employee: { required: true, type: () => require("../../../employee/employee/entities/employee.entity").Employee } };
    }
};
exports.AttendanceCorrection = AttendanceCorrection;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], AttendanceCorrection.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AttendanceCorrection.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], AttendanceCorrection.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], AttendanceCorrection.prototype, "submittedByUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], AttendanceCorrection.prototype, "date", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: AttendanceCorrectionType,
        default: AttendanceCorrectionType.WRONG_TIME,
    }),
    __metadata("design:type", String)
], AttendanceCorrection.prototype, "correctionType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "requestedCheckInTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "requestedCheckOutTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], AttendanceCorrection.prototype, "reason", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: AttendanceCorrectionStatus,
        default: AttendanceCorrectionStatus.PENDING,
    }),
    __metadata("design:type", String)
], AttendanceCorrection.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: AttendanceCorrectionStage,
        default: AttendanceCorrectionStage.EMPLOYEE,
    }),
    __metadata("design:type", String)
], AttendanceCorrection.prototype, "currentStage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "managerApproverId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "hrApproverId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "currentAssigneeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "managerReviewerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "managerReviewedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "hrReviewerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "hrReviewedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "decisionComment", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "rejectionReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "approvedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "submittedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "cancelledAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AttendanceCorrection.prototype, "cancelledByUserId", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], AttendanceCorrection.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], AttendanceCorrection.prototype, "isManagerApproval", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], AttendanceCorrection.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => employee_entity_1.Employee, (employee) => employee.attendanceCorrections),
    __metadata("design:type", employee_entity_1.Employee)
], AttendanceCorrection.prototype, "employee", void 0);
exports.AttendanceCorrection = AttendanceCorrection = __decorate([
    (0, typeorm_1.Entity)({ name: 'attendance_corrections' }),
    (0, typeorm_1.Index)('IDX_correction_employee', ['employeeId']),
    (0, typeorm_1.Index)('IDX_correction_status', ['status']),
    (0, typeorm_1.Index)('IDX_correction_date', ['date'])
], AttendanceCorrection);
//# sourceMappingURL=attendance-correction.entity.js.map