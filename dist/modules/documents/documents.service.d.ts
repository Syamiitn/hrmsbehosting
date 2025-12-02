import { Repository } from 'typeorm';
import { Document } from './entities/document.entity';
import { DocumentVersion } from './entities/document-version.entity';
import { StorageService } from './storage/storage.service';
import { AuditLog } from '../apex/audit-log/entities/audit-log.entity';
import { QuerryDocumentDto } from './dto/query-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
export declare class DocumentsService {
    private readonly docRepo;
    private readonly verRepo;
    private readonly auditRepo;
    private readonly storage;
    constructor(docRepo: Repository<Document>, verRepo: Repository<DocumentVersion>, auditRepo: Repository<AuditLog>, storage: StorageService);
    private allowedMime;
    private log;
    private ensureAccess;
    upload(opts: {
        buffer: Buffer;
        mimeType: string;
        originalName: string;
        title?: string;
        ownerUserId?: number;
        documentId?: string;
        employeeId?: string;
        docCategory?: string;
        actor?: any;
    }): Promise<{
        document: Document;
        version: DocumentVersion;
    }>;
    getDocument(id: string, actor?: any): Promise<Document>;
    listVersions(id: string, actor?: any): Promise<DocumentVersion[]>;
    stream(id: string, version?: number, actor?: any): Promise<{
        stream: NodeJS.ReadableStream;
        mimeType: string;
        fileName: string;
    }>;
    remove(id: string, actor?: any): Promise<void>;
    removeVersion(id: string, version: number, actor?: any): Promise<void>;
    rollback(id: string, targetVersion: number, actor?: any): Promise<Document>;
    reupload(opts: {
        buffer: Buffer;
        mimeType: string;
        originalName: string;
        title?: string;
        actor?: any;
        documentId: string;
    }): Promise<{
        document: Document;
        version: DocumentVersion;
    }>;
    findAll(query: QuerryDocumentDto): Promise<any[]>;
    updateDocument(id: string, dto: UpdateDocumentDto, actor?: any): Promise<any>;
}
