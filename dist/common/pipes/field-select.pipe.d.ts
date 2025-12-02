import { PipeTransform } from '@nestjs/common';
export interface JoinMap {
    [path: string]: string[];
}
export declare class FieldSelectPipe implements PipeTransform {
    private readonly allowed;
    constructor(allowed: Record<string, string[]>);
    transform(value: string | undefined): JoinMap;
}
