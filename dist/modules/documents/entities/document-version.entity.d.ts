import { Document } from './document.entity';
export declare class DocumentVersion {
    id: string;
    assignUuid(): void;
    documentId: string;
    document?: Document;
    version: number;
    title: string;
    mimeType: string;
    size: string;
    storageKey: string;
    checksum?: string | null;
    createdByUserId?: string | null;
    createdAt: Date;
}
