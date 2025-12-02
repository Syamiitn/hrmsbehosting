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
exports.EmployeeBankAccount = exports.AccountType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const employee_entity_1 = require("../../employee/entities/employee.entity");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var AccountType;
(function (AccountType) {
    AccountType["SAVINGS"] = "savings";
    AccountType["CURRENT"] = "current";
    AccountType["CHECKING"] = "checking";
    AccountType["SALARY"] = "salary";
})(AccountType || (exports.AccountType = AccountType = {}));
let EmployeeBankAccount = class EmployeeBankAccount {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    accountHolderName;
    bankName;
    branchName;
    accountNumber;
    accountType;
    swiftCode;
    ifsc;
    isPrimary;
    isActive;
    createdAt;
    updatedAt;
    employee;
    employeeId;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, accountHolderName: { required: true, type: () => String }, bankName: { required: true, type: () => String }, branchName: { required: false, type: () => String, nullable: true }, accountNumber: { required: true, type: () => String }, accountType: { required: true, enum: require("./employee-bank-account.entity").AccountType }, swiftCode: { required: false, type: () => String, nullable: true }, ifsc: { required: false, type: () => String, nullable: true }, isPrimary: { required: true, type: () => Boolean }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, employee: { required: true, type: () => require("../../employee/entities/employee.entity").Employee }, employeeId: { required: true, type: () => String } };
    }
};
exports.EmployeeBankAccount = EmployeeBankAccount;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], EmployeeBankAccount.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EmployeeBankAccount.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], EmployeeBankAccount.prototype, "accountHolderName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], EmployeeBankAccount.prototype, "bankName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], EmployeeBankAccount.prototype, "branchName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 34 }),
    __metadata("design:type", String)
], EmployeeBankAccount.prototype, "accountNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: AccountType, default: AccountType.SAVINGS }),
    __metadata("design:type", String)
], EmployeeBankAccount.prototype, "accountType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 11, nullable: true }),
    __metadata("design:type", Object)
], EmployeeBankAccount.prototype, "swiftCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 11, nullable: true }),
    __metadata("design:type", Object)
], EmployeeBankAccount.prototype, "ifsc", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], EmployeeBankAccount.prototype, "isPrimary", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], EmployeeBankAccount.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeBankAccount.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeBankAccount.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => employee_entity_1.Employee, employee => employee.bankDetails),
    (0, typeorm_1.JoinColumn)({ name: 'employeeId' }),
    __metadata("design:type", employee_entity_1.Employee)
], EmployeeBankAccount.prototype, "employee", void 0);
__decorate([
    (0, typeorm_1.RelationId)((bank) => bank.employee),
    __metadata("design:type", String)
], EmployeeBankAccount.prototype, "employeeId", void 0);
exports.EmployeeBankAccount = EmployeeBankAccount = __decorate([
    (0, typeorm_1.Entity)({ name: 'employee_bank_accounts' }),
    (0, typeorm_1.Unique)('UQ_employee_account_per_employee', ['accountNumber'])
], EmployeeBankAccount);
//# sourceMappingURL=employee-bank-account.entity.js.map