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
exports.AssetAssignment = exports.AssignmentStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var AssignmentStatus;
(function (AssignmentStatus) {
    AssignmentStatus["ACTIVE"] = "active";
    AssignmentStatus["RETURNED"] = "returned";
    AssignmentStatus["OVERDUE"] = "overdue";
    AssignmentStatus["LOST"] = "lost";
    AssignmentStatus["DAMAGED"] = "damaged";
})(AssignmentStatus || (exports.AssignmentStatus = AssignmentStatus = {}));
let AssetAssignment = class AssetAssignment {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    assetId;
    employeeId;
    assignedAt;
    dueDate;
    returnedAt;
    status;
    conditionOnAssign;
    conditionOnReturn;
    notes;
    isActive;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, assetId: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, assignedAt: { required: true, type: () => Date }, dueDate: { required: false, type: () => String, nullable: true }, returnedAt: { required: false, type: () => Date, nullable: true }, status: { required: true, enum: require("./asset-assignment.entity").AssignmentStatus }, conditionOnAssign: { required: false, type: () => String, nullable: true }, conditionOnReturn: { required: false, type: () => String, nullable: true }, notes: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.AssetAssignment = AssetAssignment;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], AssetAssignment.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AssetAssignment.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], AssetAssignment.prototype, "assetId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], AssetAssignment.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], AssetAssignment.prototype, "assignedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], AssetAssignment.prototype, "dueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], AssetAssignment.prototype, "returnedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: AssignmentStatus,
        default: AssignmentStatus.ACTIVE,
    }),
    __metadata("design:type", String)
], AssetAssignment.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], AssetAssignment.prototype, "conditionOnAssign", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], AssetAssignment.prototype, "conditionOnReturn", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AssetAssignment.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], AssetAssignment.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], AssetAssignment.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], AssetAssignment.prototype, "updatedAt", void 0);
exports.AssetAssignment = AssetAssignment = __decorate([
    (0, typeorm_1.Entity)({ name: 'asset_assignments' }),
    (0, typeorm_1.Index)('IDX_asset_assignment_assetId', ['assetId']),
    (0, typeorm_1.Index)('IDX_asset_assignment_employeeId', ['employeeId'])
], AssetAssignment);
//# sourceMappingURL=asset-assignment.entity.js.map