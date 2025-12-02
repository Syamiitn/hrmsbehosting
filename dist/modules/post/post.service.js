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
exports.PostService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const post_entity_1 = require("./entities/post.entity");
const post_comment_entity_1 = require("./entities/post-comment.entity");
const post_like_entity_1 = require("./entities/post-like.entity");
const post_view_entity_1 = require("./entities/post-view.entity");
const media_storage_service_1 = require("./media/media-storage.service");
const post_notification_service_1 = require("./notification/post-notification.service");
let PostService = class PostService {
    postRepo;
    commentRepo;
    likeRepo;
    viewRepo;
    media;
    notifier;
    constructor(postRepo, commentRepo, likeRepo, viewRepo, media, notifier) {
        this.postRepo = postRepo;
        this.commentRepo = commentRepo;
        this.likeRepo = likeRepo;
        this.viewRepo = viewRepo;
        this.media = media;
        this.notifier = notifier;
    }
    ensurePublisher(actor) {
        const role = actor?.role;
        const ok = role === 'admin' ||
            role === 'ADMIN' ||
            role === 'Admin' ||
            role === 'manager' ||
            role === 'MANAGER' ||
            role === 'hr' ||
            role === 'HR';
        if (!ok)
            throw new common_1.ForbiddenException('Only HR, Admin, or Manager can publish');
    }
    ensureOwnerOrPublisher(actor, p) {
        const userId = actor?.sub;
        const role = actor?.role;
        const isPublisher = role === 'admin' ||
            role === 'ADMIN' ||
            role === 'Admin' ||
            role === 'manager' ||
            role === 'MANAGER' ||
            role === 'hr' ||
            role === 'HR';
        if (p.authorUserId !== userId && !isPublisher)
            throw new common_1.ForbiddenException('Insufficient permissions');
    }
    async create(dto, actor) {
        this.ensurePublisher(actor);
        const entity = this.postRepo.create({
            ...dto,
            authorUserId: actor?.sub,
            mediaUrls: [],
            mediaKeys: [],
            isActive: true,
            viewsCount: 0,
            likesCount: 0,
            commentsCount: 0,
        });
        const saved = (await this.postRepo.save(entity));
        if (saved.type === post_entity_1.PostType.ALERT || saved.type === post_entity_1.PostType.ANNOUNCEMENT) {
            try {
                await this.notifier.notifyNewPost({ id: saved.id, type: saved.type, title: saved.title }, []);
            }
            catch { }
        }
        return saved;
    }
    async findAll(actor, query) {
        const role = actor?.role;
        const isElevated = role === 'admin' ||
            role === 'ADMIN' ||
            role === 'Admin' ||
            role === 'manager' ||
            role === 'MANAGER' ||
            role === 'hr' ||
            role === 'HR';
        const deptId = actor?.departmentId ?? actor?.deptId ?? actor?.department?.id;
        const qb = this.postRepo.createQueryBuilder('p');
        if (query.type)
            qb.andWhere('p.type = :type', { type: query.type });
        if (query.departmentId) {
            qb.andWhere('JSON_CONTAINS(p.departmentIds, JSON_ARRAY(:qdept)) = 1', {
                qdept: query.departmentId,
            });
        }
        if (!isElevated && deptId) {
            qb.andWhere('JSON_CONTAINS(p.departmentIds, JSON_ARRAY(:dept)) = 1', {
                dept: deptId,
            });
        }
        const orderBy = query.sortBy ?? 'createdAt';
        const orderDir = (query.sortOrder ?? 'DESC');
        qb.orderBy(`p.${orderBy}`, orderDir);
        if (query.page && query.limit)
            qb.skip((query.page - 1) * query.limit).take(query.limit);
        return qb.getMany();
    }
    async findOne(id, actor, recordView = true) {
        const p = await this.postRepo.findOne({ where: { id } });
        if (!p)
            throw new common_1.NotFoundException('Post not found');
        const role = actor?.role;
        const isElevated = role === 'admin' ||
            role === 'ADMIN' ||
            role === 'Admin' ||
            role === 'manager' ||
            role === 'MANAGER' ||
            role === 'hr' ||
            role === 'HR';
        const deptId = actor?.departmentId ?? actor?.deptId;
        if (!isElevated &&
            deptId &&
            Array.isArray(p.departmentIds) &&
            !p.departmentIds.includes(deptId)) {
            throw new common_1.ForbiddenException('Not visible to your department');
        }
        if (recordView && actor?.sub) {
            try {
                const existing = await this.viewRepo.findOne({
                    where: { postId: id, userId: actor.sub },
                });
                if (!existing) {
                    const v = this.viewRepo.create({
                        postId: id,
                        userId: actor.sub,
                    });
                    await this.viewRepo.save(v);
                    p.viewsCount += 1;
                    await this.postRepo.save(p);
                }
            }
            catch { }
        }
        return p;
    }
    async update(id, dto, actor) {
        const p = await this.findOne(id, actor, false);
        this.ensureOwnerOrPublisher(actor, p);
        const updated = await this.postRepo.preload({ id, ...dto });
        if (!updated)
            throw new common_1.NotFoundException('Post not found');
        return this.postRepo.save(updated);
    }
    async remove(id, actor) {
        const p = await this.findOne(id, actor, false);
        this.ensureOwnerOrPublisher(actor, p);
        const keys = p.mediaKeys || [];
        for (const k of keys) {
            try {
                await this.media.remove(k);
            }
            catch { }
        }
        await this.postRepo.delete(id);
    }
    async uploadMedia(id, files, actor) {
        const p = await this.findOne(id, actor, false);
        this.ensureOwnerOrPublisher(actor, p);
        const max = Number(process.env.POST_MEDIA_MAX_BYTES ?? 25 * 1024 * 1024);
        const allowed = (m) => m.startsWith('image/') || m.startsWith('video/');
        const urls = p.mediaUrls || [];
        const keys = p.mediaKeys || [];
        for (const f of files) {
            if (!allowed(f.mimetype))
                throw new common_1.BadRequestException('Unsupported media type');
            if (!f.buffer || f.buffer.length === 0 || f.buffer.length > max)
                throw new common_1.BadRequestException('Invalid media size');
            const saved = await this.media.save(f.buffer, f.mimetype, f.originalname);
            urls.push(saved.url ?? saved.storageKey);
            keys.push(saved.storageKey);
        }
        p.mediaUrls = urls;
        p.mediaKeys = keys;
        await this.postRepo.save(p);
        return { mediaUrls: urls };
    }
    async addComment(postId, content, actor) {
        const p = await this.findOne(postId, actor, false);
        const c = this.commentRepo.create({
            postId,
            userId: actor?.sub,
            content,
            isActive: true,
        });
        const saved = await this.commentRepo.save(c);
        p.commentsCount += 1;
        await this.postRepo.save(p);
        return saved;
    }
    async listComments(postId, actor) {
        await this.findOne(postId, actor, false);
        return this.commentRepo.find({
            where: { postId },
            order: { createdAt: 'ASC' },
        });
    }
    async removeComment(postId, commentId, actor) {
        await this.findOne(postId, actor, false);
        const c = await this.commentRepo.findOne({ where: { id: commentId } });
        if (!c)
            throw new common_1.NotFoundException('Comment not found');
        const isOwner = c.userId === actor?.sub;
        const role = actor?.role;
        const isElevated = role === 'admin' ||
            role === 'ADMIN' ||
            role === 'Admin' ||
            role === 'manager' ||
            role === 'MANAGER' ||
            role === 'hr' ||
            role === 'HR';
        if (!isOwner && !isElevated)
            throw new common_1.ForbiddenException('Insufficient permissions');
        await this.commentRepo.delete(commentId);
        try {
            const p = await this.postRepo.findOne({ where: { id: postId } });
            if (p && p.commentsCount > 0) {
                p.commentsCount -= 1;
                await this.postRepo.save(p);
            }
        }
        catch { }
    }
    async like(postId, actor) {
        const p = await this.findOne(postId, actor, false);
        const existing = await this.likeRepo.findOne({
            where: { postId, userId: actor?.sub },
        });
        if (existing)
            return { liked: true, likesCount: p.likesCount };
        const l = this.likeRepo.create({ postId, userId: actor?.sub });
        await this.likeRepo.save(l);
        p.likesCount += 1;
        await this.postRepo.save(p);
        return { liked: true, likesCount: p.likesCount };
    }
    async unlike(postId, actor) {
        const p = await this.findOne(postId, actor, false);
        const existing = await this.likeRepo.findOne({
            where: { postId, userId: actor?.sub },
        });
        if (!existing)
            return { liked: false, likesCount: p.likesCount };
        await this.likeRepo.delete(existing.id);
        if (p.likesCount > 0) {
            p.likesCount -= 1;
            await this.postRepo.save(p);
        }
        return { liked: false, likesCount: p.likesCount };
    }
};
exports.PostService = PostService;
exports.PostService = PostService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(post_entity_1.Post)),
    __param(1, (0, typeorm_1.InjectRepository)(post_comment_entity_1.PostComment)),
    __param(2, (0, typeorm_1.InjectRepository)(post_like_entity_1.PostLike)),
    __param(3, (0, typeorm_1.InjectRepository)(post_view_entity_1.PostView)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        media_storage_service_1.MediaStorageService,
        post_notification_service_1.PostNotificationService])
], PostService);
//# sourceMappingURL=post.service.js.map