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
exports.CreateSeparationTaskDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const separation_task_entity_1 = require("../entities/separation-task.entity");
class CreateSeparationTaskDto {
    separationId;
    title;
    description;
    priority;
    status;
    assignedTo;
    dueDate;
    remarks;
    isActive;
    static _OPENAPI_METADATA_FACTORY() {
        return { separationId: { required: true, type: () => String, pattern: "/^[0-9a-fA-F-]{36}$/" }, title: { required: true, type: () => String, maxLength: 160 }, description: { required: false, type: () => String, maxLength: 4000 }, priority: { required: false, enum: require("../entities/separation-task.entity").SeparationTaskPriority }, status: { required: false, enum: require("../entities/separation-task.entity").SeparationTaskStatus }, assignedTo: { required: false, type: () => Number, minimum: 1 }, dueDate: { required: false, type: () => String }, remarks: { required: false, type: () => String, maxLength: 4000 }, isActive: { required: false, type: () => Boolean } };
    }
}
exports.CreateSeparationTaskDto = CreateSeparationTaskDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.Matches)(/^[0-9a-fA-F-]{36}$/),
    __metadata("design:type", String)
], CreateSeparationTaskDto.prototype, "separationId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(160),
    __metadata("design:type", String)
], CreateSeparationTaskDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], CreateSeparationTaskDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(separation_task_entity_1.SeparationTaskPriority),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationTaskDto.prototype, "priority", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(separation_task_entity_1.SeparationTaskStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationTaskDto.prototype, "status", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateSeparationTaskDto.prototype, "assignedTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateSeparationTaskDto.prototype, "dueDate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], CreateSeparationTaskDto.prototype, "remarks", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateSeparationTaskDto.prototype, "isActive", void 0);
//# sourceMappingURL=create-separation-task.dto.js.map