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
exports.QueryExitTaskDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const exit_task_entity_1 = require("../entities/exit-task.entity");
class QueryExitTaskDto {
    page;
    limit;
    employeeId;
    assignedToId;
    status;
    isMandatory;
    isActive;
    search;
    dueFrom;
    dueTo;
    completedFrom;
    completedTo;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, employeeId: { required: false, type: () => String }, assignedToId: { required: false, type: () => String }, status: { required: false, enum: require("../entities/exit-task.entity").ExitTaskStatus }, isMandatory: { required: false, type: () => Boolean }, isActive: { required: false, type: () => Boolean }, search: { required: false, type: () => String, maxLength: 160 }, dueFrom: { required: false, type: () => String }, dueTo: { required: false, type: () => String }, completedFrom: { required: false, type: () => String }, completedTo: { required: false, type: () => String }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'dueDate', 'title'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QueryExitTaskDto = QueryExitTaskDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryExitTaskDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QueryExitTaskDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitTaskDto.prototype, "employeeId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitTaskDto.prototype, "assignedToId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(exit_task_entity_1.ExitTaskStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitTaskDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryExitTaskDto.prototype, "isMandatory", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], QueryExitTaskDto.prototype, "isActive", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(160),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitTaskDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitTaskDto.prototype, "dueFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitTaskDto.prototype, "dueTo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitTaskDto.prototype, "completedFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitTaskDto.prototype, "completedTo", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'dueDate', 'title']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitTaskDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QueryExitTaskDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-exit-task.dto.js.map