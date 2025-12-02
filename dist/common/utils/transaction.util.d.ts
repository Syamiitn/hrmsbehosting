import { DataSource, QueryRunner } from 'typeorm';
export declare function runWithTransaction<T>(dataSource: DataSource, task: (queryRunner: QueryRunner) => Promise<T>): Promise<T>;
