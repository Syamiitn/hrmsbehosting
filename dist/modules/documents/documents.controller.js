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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentsController = exports.allowedMimes = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const documents_service_1 = require("./documents.service");
const upload_document_dto_1 = require("./dto/upload-document.dto");
const rollback_document_dto_1 = require("./dto/rollback-document.dto");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const user_entity_1 = require("../apex/user/entities/user.entity");
const query_document_dto_1 = require("./dto/query-document.dto");
const update_document_dto_1 = require("./dto/update-document.dto");
const maxBytes = Number(process.env.DOCS_MAX_BYTES ?? 20 * 1024 * 1024);
exports.allowedMimes = [
    'application/pdf',
    'text/plain',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/json',
    'application/zip',
    'image/png',
    'image/jpeg',
    'image/gif',
    'image/webp',
    'image/svg+xml',
];
let DocumentsController = class DocumentsController {
    service;
    constructor(service) {
        this.service = service;
    }
    async upload(file, dto, req) {
        if (!file)
            throw new common_1.BadRequestException('file is required');
        try {
            const result = await this.service.upload({
                buffer: file.buffer,
                mimeType: file.mimetype,
                originalName: file.originalname,
                title: dto.title,
                ownerUserId: dto.ownerUserId ?? req.user?.sub,
                documentId: dto.documentId,
                employeeId: dto.employeeId,
                docCategory: dto.docCategory,
                actor: req.user,
            });
            return { id: result.document.id, version: result.version.version };
        }
        catch (err) {
            throw err;
        }
    }
    async getMeta(id, req) {
        try {
            return await this.service.getDocument(id, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async versions(id, req) {
        try {
            return await this.service.listVersions(id, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async download(id, version, res, req) {
        try {
            const v = version ? parseInt(version, 10) : undefined;
            const { stream, mimeType, fileName } = await this.service.stream(id, v, req.user);
            res.setHeader('Content-Type', mimeType);
            res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(fileName)}"`);
            stream.pipe(res);
        }
        catch (err) {
            throw err;
        }
    }
    async preview(id, version, res, req) {
        try {
            const v = version ? parseInt(version, 10) : undefined;
            const { stream, mimeType, fileName } = await this.service.stream(id, v, req.user);
            res.setHeader('Content-Type', mimeType);
            res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(fileName)}"`);
            stream.pipe(res);
        }
        catch (err) {
            throw err;
        }
    }
    async rollback(id, dto, req) {
        try {
            return await this.service.rollback(id, dto.version, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async remove(id, req) {
        try {
            await this.service.remove(id, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async removeVersion(id, version, req) {
        try {
            await this.service.removeVersion(id, version, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async reupload(id, file, title, req) {
        try {
            if (!file)
                throw new common_1.BadRequestException('file is required');
            const result = await this.service.reupload({
                buffer: file.buffer,
                mimeType: file.mimetype,
                originalName: file.originalname,
                title,
                actor: req.user,
                documentId: id,
            });
            return { id: result.document.id, version: result.version.version };
        }
        catch (err) {
            throw err;
        }
    }
    async findAll(query, req) {
        try {
            return await this.service.findAll(query);
        }
        catch (err) {
            throw err;
        }
    }
    async updateDocument(id, dto, req) {
        try {
            return await this.service.updateDocument(id, dto, req.user);
        }
        catch (err) {
            throw err;
        }
    }
};
exports.DocumentsController = DocumentsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        storage: (0, multer_1.memoryStorage)(),
        limits: { fileSize: maxBytes },
        fileFilter: (req, file, cb) => {
            try {
                if (file.mimetype.startsWith('image/'))
                    return cb(null, true);
                if (exports.allowedMimes.includes(file.mimetype))
                    return cb(null, true);
                return cb(new common_1.BadRequestException('Unsupported file type'), false);
            }
            catch (err) {
                throw err;
            }
        },
    })),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, upload_document_dto_1.UploadDocumentDto, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "upload", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/document.entity").Document }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "getMeta", null);
__decorate([
    (0, common_1.Get)(':id/versions'),
    openapi.ApiResponse({ status: 200, type: [require("./entities/document-version.entity").DocumentVersion] }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "versions", null);
__decorate([
    (0, common_1.Get)(':id/download'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('version')),
    __param(2, (0, common_1.Res)()),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "download", null);
__decorate([
    (0, common_1.Get)(':id/preview'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('version')),
    __param(2, (0, common_1.Res)()),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "preview", null);
__decorate([
    (0, common_1.Post)(':id/rollback'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.MANAGER),
    openapi.ApiResponse({ status: 201, type: require("./entities/document.entity").Document }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, rollback_document_dto_1.RollbackDocumentDto, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "rollback", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(204),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.MANAGER),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "remove", null);
__decorate([
    (0, common_1.Delete)(':id/versions/:version'),
    (0, common_1.HttpCode)(204),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.MANAGER),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Param)('version', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "removeVersion", null);
__decorate([
    (0, common_1.Post)(':id/reupload'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        storage: (0, multer_1.memoryStorage)(),
        limits: { fileSize: maxBytes },
        fileFilter: (req, file, cb) => {
            try {
                if (file.mimetype.startsWith('image/'))
                    return cb(null, true);
                if (exports.allowedMimes.includes(file.mimetype))
                    return cb(null, true);
                return cb(new common_1.BadRequestException('Unsupported file type'), false);
            }
            catch (err) {
                throw err;
            }
        },
    })),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)('title')),
    __param(3, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "reupload", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_document_dto_1.QuerryDocumentDto, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_document_dto_1.UpdateDocumentDto, Object]),
    __metadata("design:returntype", Promise)
], DocumentsController.prototype, "updateDocument", null);
exports.DocumentsController = DocumentsController = __decorate([
    (0, common_1.Controller)('documents'),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    })),
    __metadata("design:paramtypes", [documents_service_1.DocumentsService])
], DocumentsController);
//# sourceMappingURL=documents.controller.js.map