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
exports.CreateAttendanceSyncDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateAttendanceSyncDto {
    employeeId;
    timestamp;
    deviceId;
    status;
    source;
    syncReference;
    isValid;
    resolutionNote;
    static _OPENAPI_METADATA_FACTORY() {
        return { employeeId: { required: true, type: () => String }, timestamp: { required: true, type: () => String }, deviceId: { required: true, type: () => String }, status: { required: true, type: () => Object, enum: ['IN', 'OUT'] }, source: { required: false, type: () => Object, enum: ['BIOMETRIC', 'MANUAL', 'IMPORT'] }, syncReference: { required: false, type: () => String, maxLength: 100 }, isValid: { required: false, type: () => Boolean }, resolutionNote: { required: false, type: () => String } };
    }
}
exports.CreateAttendanceSyncDto = CreateAttendanceSyncDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAttendanceSyncDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateAttendanceSyncDto.prototype, "timestamp", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAttendanceSyncDto.prototype, "deviceId", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['IN', 'OUT']),
    __metadata("design:type", String)
], CreateAttendanceSyncDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['BIOMETRIC', 'MANUAL', 'IMPORT']),
    __metadata("design:type", String)
], CreateAttendanceSyncDto.prototype, "source", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateAttendanceSyncDto.prototype, "syncReference", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateAttendanceSyncDto.prototype, "isValid", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAttendanceSyncDto.prototype, "resolutionNote", void 0);
//# sourceMappingURL=create-attendance-sync.dto.js.map