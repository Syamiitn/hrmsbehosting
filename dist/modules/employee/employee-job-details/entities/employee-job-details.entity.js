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
exports.EmployeeJobDetails = exports.UserRole = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const employee_entity_1 = require("../../employee/entities/employee.entity");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var UserRole;
(function (UserRole) {
    UserRole["ADMIN"] = "admin";
    UserRole["MANAGER"] = "manager";
    UserRole["EMPLOYEE"] = "employee";
    UserRole["USER"] = "user";
    UserRole["HR"] = "hr";
})(UserRole || (exports.UserRole = UserRole = {}));
let EmployeeJobDetails = class EmployeeJobDetails {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    jobType;
    legalEntityId;
    legalEntity;
    workMode;
    workEmail;
    workPhone;
    workTimings;
    reasonForJobChange;
    otherJobDetails;
    jobTitle;
    jobLevel;
    jobGrade;
    band;
    costCenter;
    departmentId;
    department;
    managerId;
    manager;
    hrId;
    hr;
    shiftId;
    shift;
    workLocation;
    effectiveFrom;
    effectiveTo;
    probationEndDate;
    confirmationDate;
    isActive;
    createdAt;
    updatedAt;
    employee;
    employeeId;
    role;
    roleId;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, jobType: { required: false, type: () => String, nullable: true }, legalEntityId: { required: false, type: () => String, nullable: true }, legalEntity: { required: false, type: () => String, nullable: true }, workMode: { required: false, type: () => Object }, workEmail: { required: false, type: () => String, nullable: true }, workPhone: { required: false, type: () => String, nullable: true }, workTimings: { required: false, type: () => Object, nullable: true }, reasonForJobChange: { required: false, type: () => String, nullable: true }, otherJobDetails: { required: false, type: () => Object, nullable: true }, jobTitle: { required: false, type: () => String, nullable: true }, jobLevel: { required: false, type: () => String, nullable: true }, jobGrade: { required: false, type: () => String, nullable: true }, band: { required: false, type: () => String, nullable: true }, costCenter: { required: false, type: () => String, nullable: true }, departmentId: { required: false, type: () => String, nullable: true }, department: { required: false, type: () => String, nullable: true }, managerId: { required: false, type: () => String, nullable: true }, manager: { required: false, type: () => String, nullable: true }, hrId: { required: false, type: () => String, nullable: true }, hr: { required: false, type: () => String, nullable: true }, shiftId: { required: false, type: () => String, nullable: true }, shift: { required: false, type: () => String, nullable: true }, workLocation: { required: false, type: () => String, nullable: true }, effectiveFrom: { required: false, type: () => String, nullable: true }, effectiveTo: { required: false, type: () => String, nullable: true }, probationEndDate: { required: false, type: () => String, nullable: true }, confirmationDate: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, employee: { required: true, type: () => require("../../employee/entities/employee.entity").Employee }, employeeId: { required: true, type: () => String }, role: { required: true, enum: require("./employee-job-details.entity").UserRole }, roleId: { required: true, type: () => String } };
    }
};
exports.EmployeeJobDetails = EmployeeJobDetails;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], EmployeeJobDetails.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EmployeeJobDetails.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "jobType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "legalEntityId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "legalEntity", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: ['onsite', 'hybrid', 'remote'],
        nullable: true,
    }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "workMode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "workEmail", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "workPhone", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "workTimings", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "reasonForJobChange", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "otherJobDetails", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "jobTitle", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "jobLevel", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "jobGrade", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "band", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "costCenter", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "departmentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "department", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "managerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "manager", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "hrId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "hr", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "shiftId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "shift", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160, nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "workLocation", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "effectiveFrom", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "effectiveTo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "probationEndDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeJobDetails.prototype, "confirmationDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], EmployeeJobDetails.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeJobDetails.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeJobDetails.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => employee_entity_1.Employee, employee => employee.jobDetails),
    (0, typeorm_1.JoinColumn)({ name: 'employeeId' }),
    __metadata("design:type", employee_entity_1.Employee)
], EmployeeJobDetails.prototype, "employee", void 0);
__decorate([
    (0, typeorm_1.RelationId)((job) => job.employee),
    __metadata("design:type", String)
], EmployeeJobDetails.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: UserRole, default: UserRole.USER }),
    __metadata("design:type", String)
], EmployeeJobDetails.prototype, "role", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", String)
], EmployeeJobDetails.prototype, "roleId", void 0);
exports.EmployeeJobDetails = EmployeeJobDetails = __decorate([
    (0, typeorm_1.Entity)({ name: 'employee_job_details' }),
    (0, typeorm_1.Index)('IDX_emp_job_department', ['departmentId']),
    (0, typeorm_1.Index)('IDX_emp_job_manager', ['managerId']),
    (0, typeorm_1.Index)('IDX_emp_job_shift', ['shiftId'])
], EmployeeJobDetails);
//# sourceMappingURL=employee-job-details.entity.js.map