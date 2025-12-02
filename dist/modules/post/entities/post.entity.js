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
exports.Post = exports.PostType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const post_comment_entity_1 = require("./post-comment.entity");
const post_like_entity_1 = require("./post-like.entity");
const uuid_util_1 = require("../../../common/utils/uuid.util");
var PostType;
(function (PostType) {
    PostType["ALERT"] = "alert";
    PostType["NOTIFICATION"] = "notification";
    PostType["ANNOUNCEMENT"] = "announcement";
    PostType["UPDATE"] = "update";
})(PostType || (exports.PostType = PostType = {}));
let Post = class Post {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    title;
    content;
    type;
    authorUserId;
    mediaUrls;
    mediaKeys;
    departmentIds;
    viewsCount;
    likesCount;
    commentsCount;
    isActive;
    createdAt;
    updatedAt;
    comments;
    likes;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, title: { required: true, type: () => String }, content: { required: true, type: () => String }, type: { required: true, enum: require("./post.entity").PostType }, authorUserId: { required: true, type: () => String }, mediaUrls: { required: false, type: () => [String], nullable: true }, mediaKeys: { required: false, type: () => [String], nullable: true }, departmentIds: { required: false, type: () => [String], nullable: true }, viewsCount: { required: true, type: () => Number }, likesCount: { required: true, type: () => Number }, commentsCount: { required: true, type: () => Number }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, comments: { required: false, type: () => [require("./post-comment.entity").PostComment] }, likes: { required: false, type: () => [require("./post-like.entity").PostLike] } };
    }
};
exports.Post = Post;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Post.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Post.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], Post.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Post.prototype, "content", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: PostType }),
    __metadata("design:type", String)
], Post.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    __metadata("design:type", String)
], Post.prototype, "authorUserId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Post.prototype, "mediaUrls", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Post.prototype, "mediaKeys", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], Post.prototype, "departmentIds", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Post.prototype, "viewsCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Post.prototype, "likesCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Post.prototype, "commentsCount", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Post.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Post.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Post.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => post_comment_entity_1.PostComment, (c) => c.post),
    __metadata("design:type", Array)
], Post.prototype, "comments", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => post_like_entity_1.PostLike, (l) => l.post),
    __metadata("design:type", Array)
], Post.prototype, "likes", void 0);
exports.Post = Post = __decorate([
    (0, typeorm_1.Entity)({ name: 'posts' }),
    (0, typeorm_1.Index)('IDX_post_type', ['type']),
    (0, typeorm_1.Index)('IDX_post_author', ['authorUserId']),
    (0, typeorm_1.Index)('IDX_post_createdAt', ['createdAt'])
], Post);
//# sourceMappingURL=post.entity.js.map