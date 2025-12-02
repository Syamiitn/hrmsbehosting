import { DocumentStatus } from '../entities/document.entity';
export declare class UpdateDocumentDto {
    title?: string;
    docCategory?: string;
    status?: DocumentStatus;
    isActive?: boolean;
}
