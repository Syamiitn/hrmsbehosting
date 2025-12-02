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
exports.AttendanceDay = exports.AttendanceStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
const employee_entity_1 = require("../../../employee/employee/entities/employee.entity");
var AttendanceStatus;
(function (AttendanceStatus) {
    AttendanceStatus["PRESENT"] = "present";
    AttendanceStatus["ABSENT"] = "absent";
    AttendanceStatus["HALF_DAY"] = "half_day";
    AttendanceStatus["LEAVE"] = "leave";
    AttendanceStatus["HOLIDAY"] = "holiday";
    AttendanceStatus["WFH"] = "wfh";
    AttendanceStatus["LATE"] = "late";
    AttendanceStatus["OVERTIME"] = "overtime";
    AttendanceStatus["WEEKEND"] = "weekend";
})(AttendanceStatus || (exports.AttendanceStatus = AttendanceStatus = {}));
let AttendanceDay = class AttendanceDay {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeId;
    date;
    status;
    checkInTime;
    checkOutTime;
    workedMinutes;
    overtimeMinutes;
    lateMinutes;
    earlyLeaveMinutes;
    isApproved;
    approvedBy;
    remarks;
    isActive;
    createdAt;
    updatedAt;
    correctionBy;
    correctionId;
    managerId;
    hrId;
    employee;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, date: { required: true, type: () => String }, status: { required: true, enum: require("./attendance-day.entity").AttendanceStatus }, checkInTime: { required: false, type: () => String, nullable: true }, checkOutTime: { required: false, type: () => String, nullable: true }, workedMinutes: { required: true, type: () => Number }, overtimeMinutes: { required: true, type: () => Number }, lateMinutes: { required: true, type: () => Number }, earlyLeaveMinutes: { required: true, type: () => Number }, isApproved: { required: true, type: () => Boolean }, approvedBy: { required: false, type: () => String, nullable: true }, remarks: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, correctionBy: { required: false, type: () => String, nullable: true }, correctionId: { required: true, type: () => String }, managerId: { required: false, type: () => String }, hrId: { required: false, type: () => String }, employee: { required: true, type: () => require("../../../employee/employee/entities/employee.entity").Employee } };
    }
};
exports.AttendanceDay = AttendanceDay;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], AttendanceDay.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AttendanceDay.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', }),
    __metadata("design:type", String)
], AttendanceDay.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], AttendanceDay.prototype, "date", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: AttendanceStatus,
        default: AttendanceStatus.PRESENT,
    }),
    __metadata("design:type", String)
], AttendanceDay.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time', nullable: true }),
    __metadata("design:type", Object)
], AttendanceDay.prototype, "checkInTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time', nullable: true }),
    __metadata("design:type", Object)
], AttendanceDay.prototype, "checkOutTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], AttendanceDay.prototype, "workedMinutes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], AttendanceDay.prototype, "overtimeMinutes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], AttendanceDay.prototype, "lateMinutes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], AttendanceDay.prototype, "earlyLeaveMinutes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], AttendanceDay.prototype, "isApproved", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AttendanceDay.prototype, "approvedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AttendanceDay.prototype, "remarks", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], AttendanceDay.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], AttendanceDay.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], AttendanceDay.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AttendanceDay.prototype, "correctionBy", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], AttendanceDay.prototype, "correctionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], AttendanceDay.prototype, "managerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], AttendanceDay.prototype, "hrId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => employee_entity_1.Employee, (employee) => employee.attendanceDays),
    __metadata("design:type", employee_entity_1.Employee)
], AttendanceDay.prototype, "employee", void 0);
exports.AttendanceDay = AttendanceDay = __decorate([
    (0, typeorm_1.Entity)({ name: 'attendance_days' }),
    (0, typeorm_1.Unique)('UQ_attendance_employee_date', ['employeeId', 'date']),
    (0, typeorm_1.Index)('IDX_attendance_employee', ['employeeId']),
    (0, typeorm_1.Index)('IDX_attendance_date', ['date']),
    (0, typeorm_1.Index)('IDX_attendance_status', ['status'])
], AttendanceDay);
//# sourceMappingURL=attendance-day.entity.js.map