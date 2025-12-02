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
exports.AttendanceTimeEntry = exports.TimeEntrySource = exports.TimeEntryType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
const employee_entity_1 = require("../../../employee/employee/entities/employee.entity");
var TimeEntryType;
(function (TimeEntryType) {
    TimeEntryType["WORK"] = "work";
    TimeEntryType["BREAK"] = "break";
    TimeEntryType["OVERTIME"] = "overtime";
})(TimeEntryType || (exports.TimeEntryType = TimeEntryType = {}));
var TimeEntrySource;
(function (TimeEntrySource) {
    TimeEntrySource["MANUAL"] = "manual";
    TimeEntrySource["SYSTEM"] = "system";
})(TimeEntrySource || (exports.TimeEntrySource = TimeEntrySource = {}));
let AttendanceTimeEntry = class AttendanceTimeEntry {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeId;
    date;
    startTime;
    endTime;
    durationMinutes;
    type;
    source;
    isApproved;
    approvedBy;
    notes;
    isActive;
    createdAt;
    updatedAt;
    deviceId;
    status;
    managerId;
    hrId;
    correctionBy;
    correctionId;
    employee;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, date: { required: true, type: () => String }, startTime: { required: true, type: () => String }, endTime: { required: true, type: () => String }, durationMinutes: { required: true, type: () => Number }, type: { required: true, enum: require("./attendance-time-entry.entity").TimeEntryType }, source: { required: true, enum: require("./attendance-time-entry.entity").TimeEntrySource }, isApproved: { required: true, type: () => Boolean }, approvedBy: { required: false, type: () => String, nullable: true }, notes: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, deviceId: { required: true, type: () => String }, status: { required: true, type: () => Object }, managerId: { required: false, type: () => String }, hrId: { required: false, type: () => String }, correctionBy: { required: false, type: () => String, nullable: true }, correctionId: { required: true, type: () => String }, employee: { required: true, type: () => require("../../../employee/employee/entities/employee.entity").Employee } };
    }
};
exports.AttendanceTimeEntry = AttendanceTimeEntry;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AttendanceTimeEntry.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "date", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time' }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "startTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'time' }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "endTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], AttendanceTimeEntry.prototype, "durationMinutes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: TimeEntryType, default: TimeEntryType.WORK }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: TimeEntrySource,
        default: TimeEntrySource.MANUAL,
    }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "source", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], AttendanceTimeEntry.prototype, "isApproved", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AttendanceTimeEntry.prototype, "approvedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AttendanceTimeEntry.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], AttendanceTimeEntry.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], AttendanceTimeEntry.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], AttendanceTimeEntry.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "deviceId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "managerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "hrId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AttendanceTimeEntry.prototype, "correctionBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', nullable: true }),
    __metadata("design:type", String)
], AttendanceTimeEntry.prototype, "correctionId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => employee_entity_1.Employee, (employee) => employee.attendanceEntries),
    __metadata("design:type", employee_entity_1.Employee)
], AttendanceTimeEntry.prototype, "employee", void 0);
exports.AttendanceTimeEntry = AttendanceTimeEntry = __decorate([
    (0, typeorm_1.Entity)({ name: 'attendance_time_entries' }),
    (0, typeorm_1.Index)('IDX_time_entry_employee', ['employeeId']),
    (0, typeorm_1.Index)('IDX_time_entry_date', ['date']),
    (0, typeorm_1.Index)('IDX_time_entry_type', ['type'])
], AttendanceTimeEntry);
//# sourceMappingURL=attendance-time-entry.entity.js.map