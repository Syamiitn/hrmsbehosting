export declare class SegmentDto {
    start: string;
    end: string;
}
export declare class OverlapPreviewDto {
    action?: 'split' | 'trim' | 'reject';
    segments?: SegmentDto[];
}
