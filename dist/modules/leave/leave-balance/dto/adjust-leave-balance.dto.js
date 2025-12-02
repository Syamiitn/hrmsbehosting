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
exports.AdjustLeaveBalanceDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class AdjustLeaveBalanceDto {
    employeeId;
    leaveTypeId;
    adjustment;
    reason;
    reference;
    createdByUserId;
    isCompOff = false;
    earnedFrom;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String, format: "uuid" }, leaveTypeId: { required: true, type: () => String, format: "uuid" }, adjustment: { required: true, type: () => Number }, reason: { required: true, type: () => String }, reference: { required: false, type: () => String }, createdByUserId: { required: true, type: () => String, format: "uuid" }, isCompOff: { required: false, type: () => Boolean, default: false }, earnedFrom: { required: false, type: () => String } };
    }
}
exports.AdjustLeaveBalanceDto = AdjustLeaveBalanceDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AdjustLeaveBalanceDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AdjustLeaveBalanceDto.prototype, "leaveTypeId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AdjustLeaveBalanceDto.prototype, "adjustment", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AdjustLeaveBalanceDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], AdjustLeaveBalanceDto.prototype, "reference", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], AdjustLeaveBalanceDto.prototype, "createdByUserId", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], AdjustLeaveBalanceDto.prototype, "isCompOff", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], AdjustLeaveBalanceDto.prototype, "earnedFrom", void 0);
//# sourceMappingURL=adjust-leave-balance.dto.js.map