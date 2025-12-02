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
exports.QuerySeparationTaskDto = void 0;
const openapi = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const separation_task_entity_1 = require("../entities/separation-task.entity");
class QuerySeparationTaskDto {
    page;
    limit;
    separationId;
    assignedTo;
    status;
    priority;
    dueFrom;
    dueTo;
    search;
    sortBy;
    sortOrder;
    static _OPENAPI_METADATA_FACTORY() {
        return { page: { required: false, type: () => Number, minimum: 1 }, limit: { required: false, type: () => Number, minimum: 1 }, separationId: { required: false, type: () => String, pattern: "/^[0-9a-fA-F-]{36}$/" }, assignedTo: { required: false, type: () => Number, minimum: 1 }, status: { required: false, enum: require("../entities/separation-task.entity").SeparationTaskStatus }, priority: { required: false, enum: require("../entities/separation-task.entity").SeparationTaskPriority }, dueFrom: { required: false, type: () => String }, dueTo: { required: false, type: () => String }, search: { required: false, type: () => String, maxLength: 4000 }, sortBy: { required: false, type: () => Object, enum: ['createdAt', 'dueDate', 'updatedAt'] }, sortOrder: { required: false, type: () => Object, enum: ['ASC', 'DESC'] } };
    }
}
exports.QuerySeparationTaskDto = QuerySeparationTaskDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySeparationTaskDto.prototype, "page", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySeparationTaskDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^[0-9a-fA-F-]{36}$/),
    __metadata("design:type", String)
], QuerySeparationTaskDto.prototype, "separationId", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], QuerySeparationTaskDto.prototype, "assignedTo", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(separation_task_entity_1.SeparationTaskStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationTaskDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(separation_task_entity_1.SeparationTaskPriority),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationTaskDto.prototype, "priority", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationTaskDto.prototype, "dueFrom", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationTaskDto.prototype, "dueTo", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(4000),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationTaskDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['createdAt', 'dueDate', 'updatedAt']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationTaskDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['ASC', 'DESC']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], QuerySeparationTaskDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=query-separation-task.dto.js.map