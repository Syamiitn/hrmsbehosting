export declare enum ExportFormat {
    TEXT = "text",
    HTML = "html",
    PDF = "pdf",
    DOCX = "docx"
}
export declare class RenderTemplateDto {
    data: Record<string, any>;
    exportAs?: ExportFormat;
    failOnMissing?: boolean;
}
