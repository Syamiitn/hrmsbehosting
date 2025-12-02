export declare class SegmentApplyDto {
    start: string;
    end: string;
}
export declare class OverlapApplyDto {
    action: 'split' | 'trim' | 'reject';
    segments: SegmentApplyDto[];
}
