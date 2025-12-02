export declare enum TemplateCategory {
    EMAIL = "Email",
    SMS = "SMS",
    OTP = "OTP",
    DOCUMENT = "Document",
    OTHER = "Other"
}
export declare enum TemplateFormat {
    TEXT = "text",
    HTML = "html",
    MARKDOWN = "markdown"
}
export declare class Template {
    id: string;
    assignUuid(): void;
    name: string;
    code: string;
    category: TemplateCategory;
    format: TemplateFormat;
    content: string;
    tags?: string[] | null;
    requiredPlaceholders?: string[] | null;
    ownerUserId?: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
