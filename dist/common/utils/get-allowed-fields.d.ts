import { DataSource } from 'typeorm';
export declare function getAllowedFields(entity: Function, dataSource: DataSource): Record<string, string[]>;
