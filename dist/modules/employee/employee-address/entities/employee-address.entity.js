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
exports.EmployeeAddress = exports.AddressType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var AddressType;
(function (AddressType) {
    AddressType["HOME"] = "home";
    AddressType["CURRENT"] = "current";
    AddressType["PERMANENT"] = "permanent";
    AddressType["WORK"] = "work";
    AddressType["OTHER"] = "other";
})(AddressType || (exports.AddressType = AddressType = {}));
let EmployeeAddress = class EmployeeAddress {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeId;
    type;
    line1;
    line2;
    city;
    state;
    postalCode;
    country;
    latitude;
    longitude;
    fromDate;
    toDate;
    isPrimary;
    isActive;
    notes;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, type: { required: true, enum: require("./employee-address.entity").AddressType }, line1: { required: true, type: () => String }, line2: { required: false, type: () => String, nullable: true }, city: { required: true, type: () => String }, state: { required: false, type: () => String, nullable: true }, postalCode: { required: false, type: () => String, nullable: true }, country: { required: false, type: () => String, nullable: true }, latitude: { required: false, type: () => String, nullable: true }, longitude: { required: false, type: () => String, nullable: true }, fromDate: { required: false, type: () => String, nullable: true }, toDate: { required: false, type: () => String, nullable: true }, isPrimary: { required: true, type: () => Boolean }, isActive: { required: true, type: () => Boolean }, notes: { required: false, type: () => String, nullable: true }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.EmployeeAddress = EmployeeAddress;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], EmployeeAddress.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EmployeeAddress.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], EmployeeAddress.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: AddressType, default: AddressType.OTHER }),
    __metadata("design:type", String)
], EmployeeAddress.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], EmployeeAddress.prototype, "line1", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], EmployeeAddress.prototype, "line2", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], EmployeeAddress.prototype, "city", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], EmployeeAddress.prototype, "state", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", Object)
], EmployeeAddress.prototype, "postalCode", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 3, nullable: true }),
    __metadata("design:type", Object)
], EmployeeAddress.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 7, nullable: true }),
    __metadata("design:type", Object)
], EmployeeAddress.prototype, "latitude", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 7, nullable: true }),
    __metadata("design:type", Object)
], EmployeeAddress.prototype, "longitude", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeAddress.prototype, "fromDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeAddress.prototype, "toDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], EmployeeAddress.prototype, "isPrimary", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], EmployeeAddress.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EmployeeAddress.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeAddress.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeAddress.prototype, "updatedAt", void 0);
exports.EmployeeAddress = EmployeeAddress = __decorate([
    (0, typeorm_1.Entity)({ name: 'employee_addresses' }),
    (0, typeorm_1.Index)('IDX_emp_addr_employee', ['employeeId']),
    (0, typeorm_1.Index)('IDX_emp_addr_type', ['type']),
    (0, typeorm_1.Index)('IDX_emp_addr_city', ['city']),
    (0, typeorm_1.Index)('IDX_emp_addr_country', ['country']),
    (0, typeorm_1.Index)('IDX_emp_addr_isPrimary', ['isPrimary'])
], EmployeeAddress);
//# sourceMappingURL=employee-address.entity.js.map