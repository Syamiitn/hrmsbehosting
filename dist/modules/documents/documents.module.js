"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const documents_controller_1 = require("./documents.controller");
const documents_service_1 = require("./documents.service");
const document_entity_1 = require("./entities/document.entity");
const document_version_entity_1 = require("./entities/document-version.entity");
const storage_service_1 = require("./storage/storage.service");
const audit_log_entity_1 = require("../apex/audit-log/entities/audit-log.entity");
const employee_entity_1 = require("../employee/employee/entities/employee.entity");
let DocumentsModule = class DocumentsModule {
};
exports.DocumentsModule = DocumentsModule;
exports.DocumentsModule = DocumentsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([document_entity_1.Document, document_version_entity_1.DocumentVersion, audit_log_entity_1.AuditLog, employee_entity_1.Employee])],
        controllers: [documents_controller_1.DocumentsController],
        providers: [documents_service_1.DocumentsService, storage_service_1.StorageService],
        exports: [typeorm_1.TypeOrmModule],
    })
], DocumentsModule);
//# sourceMappingURL=documents.module.js.map