export declare class PostNotificationService {
    notifyNewPost(post: {
        id: string;
        type: string;
        title: string;
    }, recipients: Array<{
        email?: string;
        phone?: string;
    }>): Promise<{
        notified: number;
        type: string;
    }>;
}
