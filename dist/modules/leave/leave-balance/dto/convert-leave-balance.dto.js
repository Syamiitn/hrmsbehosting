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
exports.ConvertLeaveBalanceDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class ConvertLeaveBalanceDto {
    employeeId;
    fromLeaveTypeId;
    toLeaveTypeId;
    duration;
    reason;
    sandwichLeavePolicy;
    leaveRequestId;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String, format: "uuid" }, fromLeaveTypeId: { required: true, type: () => String, format: "uuid" }, toLeaveTypeId: { required: true, type: () => String, format: "uuid" }, duration: { required: true, type: () => Number, minimum: 0 }, reason: { required: false, type: () => String }, sandwichLeavePolicy: { required: false, type: () => Boolean }, leaveRequestId: { required: false, type: () => String, format: "uuid" } };
    }
}
exports.ConvertLeaveBalanceDto = ConvertLeaveBalanceDto;
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ConvertLeaveBalanceDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ConvertLeaveBalanceDto.prototype, "fromLeaveTypeId", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ConvertLeaveBalanceDto.prototype, "toLeaveTypeId", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], ConvertLeaveBalanceDto.prototype, "duration", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ConvertLeaveBalanceDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], ConvertLeaveBalanceDto.prototype, "sandwichLeavePolicy", void 0);
__decorate([
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], ConvertLeaveBalanceDto.prototype, "leaveRequestId", void 0);
//# sourceMappingURL=convert-leave-balance.dto.js.map