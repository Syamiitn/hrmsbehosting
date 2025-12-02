export interface SaveResult {
    storageKey: string;
    url?: string;
    checksum?: string;
}
export declare class StorageService {
    private provider;
    private localRoot;
    save(buffer: Buffer, mimeType: string, originalName: string): Promise<SaveResult>;
    stream(storageKey: string): Promise<NodeJS.ReadableStream>;
    remove(storageKey: string): Promise<void>;
    private ensureDir;
    private sanitizeName;
    private saveToLocal;
    private saveToS3;
    private streamFromS3;
    private removeFromS3;
}
