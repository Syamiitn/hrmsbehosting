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
exports.Document = exports.StorageProvider = exports.DocumentStatus = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const document_version_entity_1 = require("./document-version.entity");
const employee_entity_1 = require("../../employee/employee/entities/employee.entity");
const uuid_util_1 = require("../../../common/utils/uuid.util");
var DocumentStatus;
(function (DocumentStatus) {
    DocumentStatus["PENDING"] = "pending";
    DocumentStatus["APPROVED"] = "approved";
    DocumentStatus["REJECTED"] = "rejected";
})(DocumentStatus || (exports.DocumentStatus = DocumentStatus = {}));
var StorageProvider;
(function (StorageProvider) {
    StorageProvider["LOCAL"] = "local";
    StorageProvider["S3"] = "s3";
})(StorageProvider || (exports.StorageProvider = StorageProvider = {}));
let Document = class Document {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    title;
    docCategory;
    mimeType;
    size;
    ownerUserId;
    storageProvider;
    currentVersion;
    isActive;
    createdAt;
    updatedAt;
    versions;
    employee;
    employeeId;
    status;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, title: { required: true, type: () => String }, docCategory: { required: true, type: () => String }, mimeType: { required: true, type: () => String }, size: { required: true, type: () => String }, ownerUserId: { required: false, type: () => String, nullable: true }, storageProvider: { required: true, enum: require("./document.entity").StorageProvider }, currentVersion: { required: true, type: () => Number }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, versions: { required: false, type: () => [require("./document-version.entity").DocumentVersion] }, employee: { required: true, type: () => require("../../employee/employee/entities/employee.entity").Employee }, employeeId: { required: true, type: () => String }, status: { required: true, enum: require("./document.entity").DocumentStatus } };
    }
};
exports.Document = Document;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Document.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Document.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], Document.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], Document.prototype, "docCategory", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], Document.prototype, "mimeType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'bigint' }),
    __metadata("design:type", String)
], Document.prototype, "size", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Document.prototype, "ownerUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: StorageProvider,
        default: StorageProvider.LOCAL,
    }),
    __metadata("design:type", String)
], Document.prototype, "storageProvider", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 1 }),
    __metadata("design:type", Number)
], Document.prototype, "currentVersion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Document.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Document.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Document.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => document_version_entity_1.DocumentVersion, (v) => v.document),
    __metadata("design:type", Array)
], Document.prototype, "versions", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => employee_entity_1.Employee, (employee) => employee.docsDetails),
    (0, typeorm_1.JoinColumn)({ name: 'employeeId' }),
    __metadata("design:type", employee_entity_1.Employee)
], Document.prototype, "employee", void 0);
__decorate([
    (0, typeorm_1.RelationId)((docs) => docs.employee),
    __metadata("design:type", String)
], Document.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: DocumentStatus,
        default: DocumentStatus.PENDING,
    }),
    __metadata("design:type", String)
], Document.prototype, "status", void 0);
exports.Document = Document = __decorate([
    (0, typeorm_1.Entity)({ name: 'documents' }),
    (0, typeorm_1.Index)('IDX_doc_owner', ['ownerUserId']),
    (0, typeorm_1.Index)('IDX_doc_isActive', ['isActive'])
], Document);
//# sourceMappingURL=document.entity.js.map