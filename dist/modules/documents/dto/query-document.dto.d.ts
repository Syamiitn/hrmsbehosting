export declare class QuerryDocumentDto {
    id?: string;
    documentId?: string;
    employeeId?: string;
    managerId?: string;
    hrId?: string;
    docCategory?: string;
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC' | 'asc' | 'desc';
}
