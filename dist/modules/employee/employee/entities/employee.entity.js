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
exports.Employee = exports.OnboardingStatus = exports.EmploymentType = exports.EmployeeStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const employee_personal_details_entity_1 = require("../../employee-personal-details/entities/employee-personal-details.entity");
const employee_job_details_entity_1 = require("../../employee-job-details/entities/employee-job-details.entity");
const employee_salary_details_entity_1 = require("../../employee-salary-details/entities/employee-salary-details.entity");
const employee_bank_account_entity_1 = require("../../employee-bank-account/entities/employee-bank-account.entity");
const document_entity_1 = require("../../../documents/entities/document.entity");
const leave_request_entity_1 = require("../../../leave/leave-request/entities/leave-request.entity");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
const leave_balance_entity_1 = require("../../../leave/leave-balance/entities/leave-balance.entity");
const separation_entity_1 = require("../../../separation/separation/entities/separation.entity");
const attendance_time_entry_entity_1 = require("../../../attendance/attendance-time-entry/entities/attendance-time-entry.entity");
const attendance_day_entity_1 = require("../../../attendance/attendance-day/entities/attendance-day.entity");
const attendance_correction_entity_1 = require("../../../attendance/attendance-correction/entities/attendance-correction.entity");
var EmployeeStatus;
(function (EmployeeStatus) {
    EmployeeStatus["ACTIVE"] = "active";
    EmployeeStatus["INACTIVE"] = "inactive";
    EmployeeStatus["TERMINATED"] = "terminated";
    EmployeeStatus["ON_LEAVE"] = "on_leave";
    EmployeeStatus["PROBATION"] = "probation";
    EmployeeStatus["RESIGNED"] = "resigned";
})(EmployeeStatus || (exports.EmployeeStatus = EmployeeStatus = {}));
var EmploymentType;
(function (EmploymentType) {
    EmploymentType["FULL_TIME"] = "full_time";
    EmploymentType["PART_TIME"] = "part_time";
    EmploymentType["CONTRACT"] = "contract";
    EmploymentType["INTERN"] = "intern";
})(EmploymentType || (exports.EmploymentType = EmploymentType = {}));
var OnboardingStatus;
(function (OnboardingStatus) {
    OnboardingStatus["PENDING"] = "PENDING";
    OnboardingStatus["PARTIAL"] = "PARTIAL";
    OnboardingStatus["COMPLETED"] = "COMPLETED";
})(OnboardingStatus || (exports.OnboardingStatus = OnboardingStatus = {}));
let Employee = class Employee {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeCode;
    sequenceNumber;
    employmentType;
    status;
    hireDate;
    exitDate;
    isCustom;
    isActive;
    onboardingStatus;
    legalEntityId;
    bussinessUnitId;
    createdAt;
    updatedAt;
    personalDetails;
    jobDetails;
    salaryDetails;
    bankDetails;
    docsDetails;
    leaveRequests;
    separations;
    LeaveBalance;
    attendanceEntries;
    attendanceDays;
    attendanceCorrections;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeCode: { required: true, type: () => String }, sequenceNumber: { required: true, type: () => Number }, employmentType: { required: true, enum: require("./employee.entity").EmploymentType }, status: { required: true, enum: require("./employee.entity").EmployeeStatus }, hireDate: { required: true, type: () => String }, exitDate: { required: true, type: () => String, nullable: true }, isCustom: { required: true, type: () => Boolean }, isActive: { required: true, type: () => Boolean }, onboardingStatus: { required: true, enum: require("./employee.entity").OnboardingStatus }, legalEntityId: { required: true, type: () => String, nullable: true }, bussinessUnitId: { required: true, type: () => String, nullable: true }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, personalDetails: { required: true, type: () => require("../../employee-personal-details/entities/employee-personal-details.entity").EmployeePersonalDetails }, jobDetails: { required: true, type: () => [require("../../employee-job-details/entities/employee-job-details.entity").EmployeeJobDetails] }, salaryDetails: { required: true, type: () => [require("../../employee-salary-details/entities/employee-salary-details.entity").EmployeeSalaryDetails] }, bankDetails: { required: true, type: () => [require("../../employee-bank-account/entities/employee-bank-account.entity").EmployeeBankAccount] }, docsDetails: { required: true, type: () => [require("../../employee-salary-details/entities/employee-salary-details.entity").EmployeeSalaryDetails] }, leaveRequests: { required: true, type: () => [require("../../../leave/leave-request/entities/leave-request.entity").LeaveRequest] }, separations: { required: true, type: () => [require("../../../separation/separation/entities/separation.entity").Separation] }, LeaveBalance: { required: true, type: () => [require("../../../leave/leave-request/entities/leave-request.entity").LeaveRequest] }, attendanceEntries: { required: true, type: () => [require("../../../attendance/attendance-time-entry/entities/attendance-time-entry.entity").AttendanceTimeEntry] }, attendanceDays: { required: true, type: () => [require("../../../attendance/attendance-day/entities/attendance-day.entity").AttendanceDay] }, attendanceCorrections: { required: true, type: () => [require("../../../attendance/attendance-correction/entities/attendance-correction.entity").AttendanceCorrection] } };
    }
};
exports.Employee = Employee;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Employee.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Employee.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40, unique: true }),
    __metadata("design:type", String)
], Employee.prototype, "employeeCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', unique: true }),
    __metadata("design:type", Number)
], Employee.prototype, "sequenceNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: EmploymentType,
        default: EmploymentType.FULL_TIME,
    }),
    __metadata("design:type", String)
], Employee.prototype, "employmentType", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: EmployeeStatus,
        default: EmployeeStatus.ACTIVE,
    }),
    __metadata("design:type", String)
], Employee.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], Employee.prototype, "hireDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], Employee.prototype, "exitDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Employee.prototype, "isCustom", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Employee.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: OnboardingStatus,
        default: OnboardingStatus.PENDING,
    }),
    __metadata("design:type", String)
], Employee.prototype, "onboardingStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Employee.prototype, "legalEntityId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Employee.prototype, "bussinessUnitId", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Employee.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Employee.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => employee_personal_details_entity_1.EmployeePersonalDetails, (personal) => personal.employee, {
        cascade: true,
        eager: true,
    }),
    __metadata("design:type", employee_personal_details_entity_1.EmployeePersonalDetails)
], Employee.prototype, "personalDetails", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => employee_job_details_entity_1.EmployeeJobDetails, (job) => job.employee, {
        eager: true,
    }),
    __metadata("design:type", Array)
], Employee.prototype, "jobDetails", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => employee_salary_details_entity_1.EmployeeSalaryDetails, (salary) => salary.employee, {
        eager: true,
    }),
    __metadata("design:type", Array)
], Employee.prototype, "salaryDetails", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => employee_bank_account_entity_1.EmployeeBankAccount, (bank) => bank.employee, {
        eager: true,
    }),
    __metadata("design:type", Array)
], Employee.prototype, "bankDetails", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => document_entity_1.Document, (docs) => docs.employee, {
        eager: true,
    }),
    __metadata("design:type", Array)
], Employee.prototype, "docsDetails", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => leave_request_entity_1.LeaveRequest, (LeaveRequest) => LeaveRequest.employee, { eager: true }),
    __metadata("design:type", Array)
], Employee.prototype, "leaveRequests", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => separation_entity_1.Separation, (sep) => sep.employee),
    __metadata("design:type", Array)
], Employee.prototype, "separations", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => leave_balance_entity_1.LeaveBalance, (LeaveBalance) => LeaveBalance.employee),
    __metadata("design:type", Array)
], Employee.prototype, "LeaveBalance", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => attendance_time_entry_entity_1.AttendanceTimeEntry, entry => entry.employee),
    __metadata("design:type", Array)
], Employee.prototype, "attendanceEntries", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => attendance_day_entity_1.AttendanceDay, entry => entry.employee),
    __metadata("design:type", Array)
], Employee.prototype, "attendanceDays", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => attendance_correction_entity_1.AttendanceCorrection, entry => entry.employee),
    __metadata("design:type", Array)
], Employee.prototype, "attendanceCorrections", void 0);
exports.Employee = Employee = __decorate([
    (0, typeorm_1.Entity)({ name: 'employees' }),
    (0, typeorm_1.Unique)('UQ_employee_code', ['employeeCode']),
    (0, typeorm_1.Index)('IDX_employee_status', ['status']),
    (0, typeorm_1.Index)('UQ_employee_sequenceNumber', ['sequenceNumber'], { unique: true })
], Employee);
//# sourceMappingURL=employee.entity.js.map