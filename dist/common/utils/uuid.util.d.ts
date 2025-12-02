export declare const generateUuidV7: () => string;
export declare const isValidUuidV7: (uuid: string) => boolean;
export declare const parseUuidV7: (uuid: string) => {
    timestamp: number;
    random: string;
} | null;
