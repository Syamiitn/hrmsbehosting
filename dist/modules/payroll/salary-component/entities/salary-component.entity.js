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
exports.SalaryComponent = exports.CalculationMethod = exports.SalaryComponentType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var SalaryComponentType;
(function (SalaryComponentType) {
    SalaryComponentType["EARNING"] = "earning";
    SalaryComponentType["DEDUCTION"] = "deduction";
})(SalaryComponentType || (exports.SalaryComponentType = SalaryComponentType = {}));
var CalculationMethod;
(function (CalculationMethod) {
    CalculationMethod["FIXED"] = "fixed";
    CalculationMethod["PERCENTAGE"] = "percentage";
    CalculationMethod["FORMULA"] = "formula";
})(CalculationMethod || (exports.CalculationMethod = CalculationMethod = {}));
let SalaryComponent = class SalaryComponent {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    name;
    code;
    description;
    type;
    calculationMethod;
    amount;
    percentage;
    formula;
    taxable;
    preTax;
    dependsOnCodes;
    sequence;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, code: { required: false, type: () => String, nullable: true }, description: { required: false, type: () => String, nullable: true }, type: { required: true, enum: require("./salary-component.entity").SalaryComponentType }, calculationMethod: { required: true, enum: require("./salary-component.entity").CalculationMethod }, amount: { required: true, type: () => String }, percentage: { required: true, type: () => String }, formula: { required: false, type: () => String, nullable: true }, taxable: { required: true, type: () => Boolean }, preTax: { required: true, type: () => Boolean }, dependsOnCodes: { required: false, type: () => String, nullable: true }, sequence: { required: true, type: () => Number }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.SalaryComponent = SalaryComponent;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], SalaryComponent.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SalaryComponent.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], SalaryComponent.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 40, nullable: true, unique: true }),
    __metadata("design:type", Object)
], SalaryComponent.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], SalaryComponent.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: SalaryComponentType,
        default: SalaryComponentType.EARNING,
    }),
    __metadata("design:type", String)
], SalaryComponent.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: CalculationMethod,
        default: CalculationMethod.FIXED,
    }),
    __metadata("design:type", String)
], SalaryComponent.prototype, "calculationMethod", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 12, scale: 2, default: 0 }),
    __metadata("design:type", String)
], SalaryComponent.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 5, scale: 2, default: 0 }),
    __metadata("design:type", String)
], SalaryComponent.prototype, "percentage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 1000, nullable: true }),
    __metadata("design:type", Object)
], SalaryComponent.prototype, "formula", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SalaryComponent.prototype, "taxable", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SalaryComponent.prototype, "preTax", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], SalaryComponent.prototype, "dependsOnCodes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', unsigned: true, default: 0 }),
    __metadata("design:type", Number)
], SalaryComponent.prototype, "sequence", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], SalaryComponent.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], SalaryComponent.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], SalaryComponent.prototype, "updatedAt", void 0);
exports.SalaryComponent = SalaryComponent = __decorate([
    (0, typeorm_1.Entity)({ name: 'salary_components' }),
    (0, typeorm_1.Unique)('UQ_salary_component_name', ['name']),
    (0, typeorm_1.Unique)('UQ_salary_component_code', ['code']),
    (0, typeorm_1.Index)('IDX_salary_component_type', ['type']),
    (0, typeorm_1.Index)('IDX_salary_component_active', ['isActive']),
    (0, typeorm_1.Index)('IDX_salary_component_sequence', ['sequence'])
], SalaryComponent);
//# sourceMappingURL=salary-component.entity.js.map