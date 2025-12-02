"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const post_controller_1 = require("./post.controller");
const post_service_1 = require("./post.service");
const post_entity_1 = require("./entities/post.entity");
const post_comment_entity_1 = require("./entities/post-comment.entity");
const post_like_entity_1 = require("./entities/post-like.entity");
const post_view_entity_1 = require("./entities/post-view.entity");
const media_storage_service_1 = require("./media/media-storage.service");
const post_notification_service_1 = require("./notification/post-notification.service");
let PostModule = class PostModule {
};
exports.PostModule = PostModule;
exports.PostModule = PostModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([post_entity_1.Post, post_comment_entity_1.PostComment, post_like_entity_1.PostLike, post_view_entity_1.PostView])],
        controllers: [post_controller_1.PostController],
        providers: [post_service_1.PostService, media_storage_service_1.MediaStorageService, post_notification_service_1.PostNotificationService],
        exports: [typeorm_1.TypeOrmModule],
    })
], PostModule);
//# sourceMappingURL=post.module.js.map