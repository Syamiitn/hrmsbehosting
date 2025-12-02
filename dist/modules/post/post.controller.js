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
exports.PostController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const post_service_1 = require("./post.service");
const create_post_dto_1 = require("./dto/create-post.dto");
const update_post_dto_1 = require("./dto/update-post.dto");
const query_post_dto_1 = require("./dto/query-post.dto");
const create_comment_dto_1 = require("./dto/create-comment.dto");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const user_entity_1 = require("../apex/user/entities/user.entity");
const maxBytes = Number(process.env.POST_MEDIA_MAX_BYTES ?? 25 * 1024 * 1024);
let PostController = class PostController {
    service;
    constructor(service) {
        this.service = service;
    }
    async create(dto, req) {
        try {
            return await this.service.create(dto, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async findAll(query, req) {
        try {
            return await this.service.findAll(req.user, query);
        }
        catch (err) {
            throw err;
        }
    }
    async findOne(id, req) {
        try {
            return await this.service.findOne(id, req.user, true);
        }
        catch (err) {
            throw err;
        }
    }
    async update(id, dto, req) {
        try {
            return await this.service.update(id, dto, req.user);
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
    async uploadMedia(id, files, req) {
        if (!Array.isArray(files) || !files.length)
            throw new common_1.BadRequestException('files is required');
        try {
            const mapped = files.map((f) => ({
                buffer: f.buffer,
                mimetype: f.mimetype,
                originalname: f.originalname,
            }));
            return await this.service.uploadMedia(id, mapped, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async addComment(id, dto, req) {
        try {
            return await this.service.addComment(id, dto.content, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async listComments(id, req) {
        try {
            return await this.service.listComments(id, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async removeComment(postId, commentId, req) {
        try {
            await this.service.removeComment(postId, commentId, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async like(id, req) {
        try {
            return await this.service.like(id, req.user);
        }
        catch (err) {
            throw err;
        }
    }
    async unlike(id, req) {
        try {
            await this.service.unlike(id, req.user);
        }
        catch (err) {
            throw err;
        }
    }
};
exports.PostController = PostController;
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.MANAGER),
    openapi.ApiResponse({ status: 200, type: require("./entities/post.entity").Post }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_post_dto_1.CreatePostDto, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./entities/post.entity").Post] }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_post_dto_1.QueryPostDto, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/post.entity").Post }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.MANAGER),
    openapi.ApiResponse({ status: 200, type: require("./entities/post.entity").Post }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_post_dto_1.UpdatePostDto, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "update", null);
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
], PostController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/media'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.MANAGER),
    (0, common_1.UseInterceptors)((0, platform_express_1.FilesInterceptor)('files', 10, {
        storage: (0, multer_1.memoryStorage)(),
        limits: { fileSize: maxBytes },
    })),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.UploadedFiles)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Array, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "uploadMedia", null);
__decorate([
    (0, common_1.Post)(':id/comments'),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN, user_entity_1.UserRole.MANAGER, user_entity_1.UserRole.EMPLOYEE, user_entity_1.UserRole.USER),
    openapi.ApiResponse({ status: 200, type: require("./entities/post-comment.entity").PostComment }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_comment_dto_1.CreateCommentDto, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "addComment", null);
__decorate([
    (0, common_1.Get)(':id/comments'),
    openapi.ApiResponse({ status: 200, type: [require("./entities/post-comment.entity").PostComment] }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "listComments", null);
__decorate([
    (0, common_1.Delete)(':postId/comments/:commentId'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('postId')),
    __param(1, (0, common_1.Param)('commentId')),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "removeComment", null);
__decorate([
    (0, common_1.Post)(':id/like'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "like", null);
__decorate([
    (0, common_1.Delete)(':id/like'),
    (0, common_1.HttpCode)(204),
    openapi.ApiResponse({ status: 204 }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], PostController.prototype, "unlike", null);
exports.PostController = PostController = __decorate([
    (0, common_1.Controller)('posts'),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    })),
    __metadata("design:paramtypes", [post_service_1.PostService])
], PostController);
//# sourceMappingURL=post.controller.js.map