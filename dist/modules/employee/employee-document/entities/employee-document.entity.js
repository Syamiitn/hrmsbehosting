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
exports.EmployeeDocument = exports.DocumentType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var DocumentType;
(function (DocumentType) {
    DocumentType["ID"] = "id";
    DocumentType["CONTRACT"] = "contract";
    DocumentType["CERTIFICATE"] = "certificate";
    DocumentType["POLICY"] = "policy";
    DocumentType["OTHER"] = "other";
})(DocumentType || (exports.DocumentType = DocumentType = {}));
let EmployeeDocument = class EmployeeDocument {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    employeeId;
    title;
    type;
    fileName;
    filePath;
    mimeType;
    size;
    issueDate;
    expiryDate;
    isVerified;
    isActive;
    notes;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, employeeId: { required: true, type: () => String }, title: { required: true, type: () => String }, type: { required: true, enum: require("./employee-document.entity").DocumentType }, fileName: { required: true, type: () => String }, filePath: { required: true, type: () => String }, mimeType: { required: true, type: () => String }, size: { required: true, type: () => Number }, issueDate: { required: false, type: () => String, nullable: true }, expiryDate: { required: false, type: () => String, nullable: true }, isVerified: { required: true, type: () => Boolean }, isActive: { required: true, type: () => Boolean }, notes: { required: false, type: () => String, nullable: true }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.EmployeeDocument = EmployeeDocument;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], EmployeeDocument.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EmployeeDocument.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], EmployeeDocument.prototype, "employeeId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], EmployeeDocument.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: DocumentType, default: DocumentType.OTHER }),
    __metadata("design:type", String)
], EmployeeDocument.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], EmployeeDocument.prototype, "fileName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500 }),
    __metadata("design:type", String)
], EmployeeDocument.prototype, "filePath", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 127 }),
    __metadata("design:type", String)
], EmployeeDocument.prototype, "mimeType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', unsigned: true, default: 0 }),
    __metadata("design:type", Number)
], EmployeeDocument.prototype, "size", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeDocument.prototype, "issueDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeeDocument.prototype, "expiryDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], EmployeeDocument.prototype, "isVerified", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], EmployeeDocument.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EmployeeDocument.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeDocument.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeeDocument.prototype, "updatedAt", void 0);
exports.EmployeeDocument = EmployeeDocument = __decorate([
    (0, typeorm_1.Entity)({ name: 'employee_documents' }),
    (0, typeorm_1.Unique)('UQ_employee_document_title_per_employee', ['employeeId', 'title']),
    (0, typeorm_1.Index)('IDX_emp_doc_employeeId', ['employeeId']),
    (0, typeorm_1.Index)('IDX_emp_doc_type', ['type'])
], EmployeeDocument);
//# sourceMappingURL=employee-document.entity.js.map