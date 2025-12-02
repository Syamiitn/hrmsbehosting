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
exports.EmployeeStatutoryId = exports.StatutoryIdType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var StatutoryIdType;
(function (StatutoryIdType) {
    StatutoryIdType["PAN"] = "pan";
    StatutoryIdType["AADHAAR"] = "aadhaar";
    StatutoryIdType["SSN"] = "ssn";
    StatutoryIdType["NIN"] = "nin";
    StatutoryIdType["TAX"] = "tax";
    StatutoryIdType["PASSPORT"] = "passport";
    StatutoryIdType["DRIVER_LICENSE"] = "driver_license";
    StatutoryIdType["OTHER"] = "other";
})(StatutoryIdType || (exports.StatutoryIdType = StatutoryIdType = {}));
let EmployeeStatutoryId = class EmployeeStatutoryId {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeId;
    type;
    idNumber;
    issuedBy;
    issueDate;
    expiryDate;
    country;
    isVerified;
    notes;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, type: { required: true, enum: require("./employee-statutory-id.entity").StatutoryIdType }, idNumber: { required: true, type: () => String }, issuedBy: { required: false, type: () => String, nullable: true }, issueDate: { required: false, type: () => String, nullable: true }, expiryDate: { required: false, type: () => String, nullable: true }, country: { required: false, type: () => String, nullable: true }, isVerified: { required: true, type: () => Boolean }, notes: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.EmployeeStatutoryId = EmployeeStatutoryId;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], EmployeeStatutoryId.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EmployeeStatutoryId.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], EmployeeStatutoryId.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: StatutoryIdType,
        default: StatutoryIdType.OTHER,
    }),
    __metadata("design:type", String)
], EmployeeStatutoryId.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, unique: true }),
    __metadata("design:type", String)
], EmployeeStatutoryId.prototype, "idNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], EmployeeStatutoryId.prototype, "issuedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeStatutoryId.prototype, "issueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeStatutoryId.prototype, "expiryDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 3, nullable: true }),
    __metadata("design:type", Object)
], EmployeeStatutoryId.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], EmployeeStatutoryId.prototype, "isVerified", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EmployeeStatutoryId.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], EmployeeStatutoryId.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeStatutoryId.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeStatutoryId.prototype, "updatedAt", void 0);
exports.EmployeeStatutoryId = EmployeeStatutoryId = __decorate([
    (0, typeorm_1.Entity)({ name: 'employee_statutory_ids' }),
    (0, typeorm_1.Unique)('UQ_employee_idtype_per_employee', ['employeeId', 'type']),
    (0, typeorm_1.Unique)('UQ_employee_statutory_idNumber', ['idNumber']),
    (0, typeorm_1.Index)('IDX_emp_stat_id_employee', ['employeeId']),
    (0, typeorm_1.Index)('IDX_emp_stat_id_type', ['type']),
    (0, typeorm_1.Index)('IDX_emp_stat_id_country', ['country'])
], EmployeeStatutoryId);
//# sourceMappingURL=employee-statutory-id.entity.js.map