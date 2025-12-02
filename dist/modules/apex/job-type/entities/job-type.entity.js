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
exports.JobType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
let JobType = class JobType {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    code;
    category;
    jobType;
    payrollType;
    workingHours;
    status;
    example;
    isActive;
    companies;
    benefits;
    countryRules;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, code: { required: true, type: () => String }, category: { required: true, type: () => String }, jobType: { required: true, type: () => String }, payrollType: { required: true, type: () => String }, workingHours: { required: true, type: () => Number }, status: { required: true, type: () => String }, example: { required: true, type: () => String }, isActive: { required: true, type: () => Boolean }, companies: { required: false, type: () => [Object] }, benefits: { required: false, type: () => [String] }, countryRules: { required: false, type: () => String }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.JobType = JobType;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], JobType.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], JobType.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ unique: true, length: 64 }),
    __metadata("design:type", String)
], JobType.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 120 }),
    __metadata("design:type", String)
], JobType.prototype, "category", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'job_type', length: 64, unique: true }),
    __metadata("design:type", String)
], JobType.prototype, "jobType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'payroll_type', length: 64 }),
    __metadata("design:type", String)
], JobType.prototype, "payrollType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', name: 'working_hours' }),
    __metadata("design:type", Number)
], JobType.prototype, "workingHours", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 64 }),
    __metadata("design:type", String)
], JobType.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 120 }),
    __metadata("design:type", String)
], JobType.prototype, "example", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], JobType.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], JobType.prototype, "companies", void 0);
__decorate([
    (0, typeorm_1.Column)('simple-array', { nullable: true }),
    __metadata("design:type", Array)
], JobType.prototype, "benefits", void 0);
__decorate([
    (0, typeorm_1.Column)('text', { nullable: true, name: 'country_rules' }),
    __metadata("design:type", String)
], JobType.prototype, "countryRules", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], JobType.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], JobType.prototype, "updatedAt", void 0);
exports.JobType = JobType = __decorate([
    (0, typeorm_1.Entity)('job_types')
], JobType);
//# sourceMappingURL=job-type.entity.js.map