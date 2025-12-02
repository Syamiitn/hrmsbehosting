import { DocumentsService } from './documents.service';
import { UploadDocumentDto } from './dto/upload-document.dto';
import { RollbackDocumentDto } from './dto/rollback-document.dto';
import { QuerryDocumentDto } from './dto/query-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
export declare const allowedMimes: string[];
export declare class DocumentsController {
    private readonly service;
    constructor(service: DocumentsService);
    upload(file: any, dto: UploadDocumentDto, req: any): Promise<{
        id: string;
        version: number;
    }>;
    getMeta(id: string, req: any): Promise<import("./entities/document.entity").Document>;
    versions(id: string, req: any): Promise<import("./entities/document-version.entity").DocumentVersion[]>;
    download(id: string, version: string, res: any, req: any): Promise<void>;
    preview(id: string, version: string, res: any, req: any): Promise<void>;
    rollback(id: string, dto: RollbackDocumentDto, req: any): Promise<import("./entities/document.entity").Document>;
    remove(id: string, req: any): Promise<void>;
    removeVersion(id: string, version: number, req: any): Promise<void>;
    reupload(id: string, file: any, title: string, req: any): Promise<{
        id: string;
        version: number;
    }>;
    findAll(query: QuerryDocumentDto, req: any): Promise<any[]>;
    updateDocument(id: string, dto: UpdateDocumentDto, req: any): Promise<any>;
}
