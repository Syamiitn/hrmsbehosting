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
exports.CreateExitProcessDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const exit_process_entity_1 = require("../entities/exit-process.entity");
class CreateExitProcessDto {
    employeeId;
    status;
    startDate;
    plannedExitDate;
    actualExitDate;
    exitInterviewDate;
    reason;
    assetsCleared;
    financeCleared;
    itCleared;
    hrCleared;
    managerCleared;
    clearanceNotes;
    isActive;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, status: { required: false, enum: require("../entities/exit-process.entity").ExitProcessStatus }, startDate: { required: true, type: () => String }, plannedExitDate: { required: false, type: () => String }, actualExitDate: { required: false, type: () => String }, exitInterviewDate: { required: false, type: () => String }, reason: { required: false, type: () => String, maxLength: 2000 }, assetsCleared: { required: false, type: () => Boolean }, financeCleared: { required: false, type: () => Boolean }, itCleared: { required: false, type: () => Boolean }, hrCleared: { required: false, type: () => Boolean }, managerCleared: { required: false, type: () => Boolean }, clearanceNotes: { required: false, type: () => String, maxLength: 2000 }, isActive: { required: false, type: () => Boolean } };
    }
}
exports.CreateExitProcessDto = CreateExitProcessDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateExitProcessDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(exit_process_entity_1.ExitProcessStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateExitProcessDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateExitProcessDto.prototype, "startDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateExitProcessDto.prototype, "plannedExitDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateExitProcessDto.prototype, "actualExitDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateExitProcessDto.prototype, "exitInterviewDate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateExitProcessDto.prototype, "reason", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitProcessDto.prototype, "assetsCleared", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitProcessDto.prototype, "financeCleared", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitProcessDto.prototype, "itCleared", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitProcessDto.prototype, "hrCleared", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitProcessDto.prototype, "managerCleared", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateExitProcessDto.prototype, "clearanceNotes", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateExitProcessDto.prototype, "isActive", void 0);
//# sourceMappingURL=create-exit-process.dto.js.map