export interface MediaSaveResult {
    storageKey: string;
    url?: string;
}
export declare class MediaStorageService {
    private provider;
    private localRoot;
    private sanitize;
    private ensureDir;
    save(buffer: Buffer, mimeType: string, originalName: string): Promise<MediaSaveResult>;
    remove(storageKey: string): Promise<void>;
    private saveS3;
    private removeS3;
}
