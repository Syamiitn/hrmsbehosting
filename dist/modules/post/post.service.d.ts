import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';
import { PostComment } from './entities/post-comment.entity';
import { PostLike } from './entities/post-like.entity';
import { PostView } from './entities/post-view.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { QueryPostDto } from './dto/query-post.dto';
import { MediaStorageService } from './media/media-storage.service';
import { PostNotificationService } from './notification/post-notification.service';
export declare class PostService {
    private readonly postRepo;
    private readonly commentRepo;
    private readonly likeRepo;
    private readonly viewRepo;
    private readonly media;
    private readonly notifier;
    constructor(postRepo: Repository<Post>, commentRepo: Repository<PostComment>, likeRepo: Repository<PostLike>, viewRepo: Repository<PostView>, media: MediaStorageService, notifier: PostNotificationService);
    private ensurePublisher;
    private ensureOwnerOrPublisher;
    create(dto: CreatePostDto, actor: any): Promise<Post>;
    findAll(actor: any, query: QueryPostDto): Promise<Post[]>;
    findOne(id: string, actor: any, recordView?: boolean): Promise<Post>;
    update(id: string, dto: UpdatePostDto, actor: any): Promise<Post>;
    remove(id: string, actor: any): Promise<void>;
    uploadMedia(id: string, files: Array<{
        buffer: Buffer;
        mimetype: string;
        originalname: string;
    }>, actor: any): Promise<{
        mediaUrls: string[];
    }>;
    addComment(postId: string, content: string, actor: any): Promise<PostComment>;
    listComments(postId: string, actor: any): Promise<PostComment[]>;
    removeComment(postId: string, commentId: string, actor: any): Promise<void>;
    like(postId: string, actor: any): Promise<{
        liked: boolean;
        likesCount: number;
    }>;
    unlike(postId: string, actor: any): Promise<{
        liked: boolean;
        likesCount: number;
    }>;
}
