import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { QueryPostDto } from './dto/query-post.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
export declare class PostController {
    private readonly service;
    constructor(service: PostService);
    create(dto: CreatePostDto, req: any): Promise<import("./entities/post.entity").Post>;
    findAll(query: QueryPostDto, req: any): Promise<import("./entities/post.entity").Post[]>;
    findOne(id: string, req: any): Promise<import("./entities/post.entity").Post>;
    update(id: string, dto: UpdatePostDto, req: any): Promise<import("./entities/post.entity").Post>;
    remove(id: string, req: any): Promise<void>;
    uploadMedia(id: string, files: any[], req: any): Promise<{
        mediaUrls: string[];
    }>;
    addComment(id: string, dto: CreateCommentDto, req: any): Promise<import("./entities/post-comment.entity").PostComment>;
    listComments(id: string, req: any): Promise<import("./entities/post-comment.entity").PostComment[]>;
    removeComment(postId: string, commentId: string, req: any): Promise<void>;
    like(id: string, req: any): Promise<{
        liked: boolean;
        likesCount: number;
    }>;
    unlike(id: string, req: any): Promise<void>;
}
