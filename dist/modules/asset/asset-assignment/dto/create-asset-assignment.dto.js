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
exports.CreateAssetAssignmentDto = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const asset_assignment_entity_1 = require("../entities/asset-assignment.entity");
class CreateAssetAssignmentDto {
    assetId;
    employeeId;
    assignedAt;
    dueDate;
    status;
    conditionOnAssign;
    conditionOnReturn;
    notes;
    static _OPENAPI_METADATA_FACTORY() {
        return { assetId: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, assignedAt: { required: false, type: () => String }, dueDate: { required: false, type: () => String }, status: { required: false, enum: require("../entities/asset-assignment.entity").AssignmentStatus }, conditionOnAssign: { required: false, type: () => String, maxLength: 120 }, conditionOnReturn: { required: false, type: () => String, maxLength: 120 }, notes: { required: false, type: () => String } };
    }
}
exports.CreateAssetAssignmentDto = CreateAssetAssignmentDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAssetAssignmentDto.prototype, "assetId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateAssetAssignmentDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAssetAssignmentDto.prototype, "assignedAt", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAssetAssignmentDto.prototype, "dueDate", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(asset_assignment_entity_1.AssignmentStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAssetAssignmentDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateAssetAssignmentDto.prototype, "conditionOnAssign", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(120),
    __metadata("design:type", String)
], CreateAssetAssignmentDto.prototype, "conditionOnReturn", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateAssetAssignmentDto.prototype, "notes", void 0);
//# sourceMappingURL=create-asset-assignment.dto.js.map