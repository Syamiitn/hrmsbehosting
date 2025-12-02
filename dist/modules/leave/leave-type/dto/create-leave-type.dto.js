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
exports.CreateLeaveTypeDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class CompanyDto {
    organizationId;
    name;
    static _OPENAPI_METADATA_FACTORY() {
        return { organizationId: { required: false, type: () => String }, name: { required: false, type: () => String } };
    }
}
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CompanyDto.prototype, "organizationId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CompanyDto.prototype, "name", void 0);
class CreateLeaveTypeDto {
    name;
    code;
    description;
    leaveType;
    accrualType;
    accrualRate;
    maxDaysPerYear;
    totalLeaves;
    allowHalfDay;
    proRataOnJoining;
    autoRestOnYearEnd;
    enableLeaveBalanceTracking;
    carryForward;
    maxCarryForward;
    requiresApproval;
    isPaid;
    isActive;
    isGloballyEligible;
    eligibilityRule;
    companies;
    static _OPENAPI_METADATA_FACTORY() {
        return { name: { required: true, type: () => String }, code: { required: true, type: () => String }, description: { required: false, type: () => String }, leaveType: { required: true, type: () => String }, accrualType: { required: true, type: () => String }, accrualRate: { required: false, type: () => String }, maxDaysPerYear: { required: true, type: () => Number, minimum: 0 }, totalLeaves: { required: true, type: () => String }, allowHalfDay: { required: true, type: () => Boolean }, proRataOnJoining: { required: true, type: () => Boolean }, autoRestOnYearEnd: { required: true, type: () => Boolean }, enableLeaveBalanceTracking: { required: true, type: () => Boolean }, carryForward: { required: true, type: () => Boolean }, maxCarryForward: { required: true, type: () => Number, minimum: 0 }, requiresApproval: { required: true, type: () => Boolean }, isPaid: { required: true, type: () => Boolean }, isActive: { required: true, type: () => Boolean }, isGloballyEligible: { required: true, type: () => Boolean }, eligibilityRule: { required: false, type: () => Object }, companies: { required: false, type: () => [CompanyDto] } };
    }
}
exports.CreateLeaveTypeDto = CreateLeaveTypeDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLeaveTypeDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLeaveTypeDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLeaveTypeDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLeaveTypeDto.prototype, "leaveType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLeaveTypeDto.prototype, "accrualType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLeaveTypeDto.prototype, "accrualRate", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateLeaveTypeDto.prototype, "maxDaysPerYear", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLeaveTypeDto.prototype, "totalLeaves", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateLeaveTypeDto.prototype, "allowHalfDay", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateLeaveTypeDto.prototype, "proRataOnJoining", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateLeaveTypeDto.prototype, "autoRestOnYearEnd", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateLeaveTypeDto.prototype, "enableLeaveBalanceTracking", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateLeaveTypeDto.prototype, "carryForward", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateLeaveTypeDto.prototype, "maxCarryForward", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateLeaveTypeDto.prototype, "requiresApproval", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateLeaveTypeDto.prototype, "isPaid", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateLeaveTypeDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateLeaveTypeDto.prototype, "isGloballyEligible", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, class_transformer_1.Type)(() => Object),
    __metadata("design:type", Object)
], CreateLeaveTypeDto.prototype, "eligibilityRule", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => CompanyDto),
    __metadata("design:type", Array)
], CreateLeaveTypeDto.prototype, "companies", void 0);
//# sourceMappingURL=create-leave-type.dto.js.map