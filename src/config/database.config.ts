import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';
dotenv.config();

// const isProd = process.env.NODE_ENV === 'production';

export const typeOrmMysqlConfig: TypeOrmModuleOptions = {
  // name: 'mysql',
  type: 'mysql',
  host: process.env.MYSQL_HOST || 'localhost',
  port: process.env.MYSQL_PORT ? parseInt(process.env.MYSQL_PORT, 10) : 3306,
  username: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASS || '',
  database: process.env.MYSQL_DB || 'hrms_test_v2',
  timezone: 'Z',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  autoLoadEntities: true,
  synchronize: true,
  // synchronize: !isProd,
  // migrationsRun: isProd,
  // migrations: [__dirname + '/../migrations/mysql/*{.ts,.js}'],
  // extra: {
  //   connectionLimit: 10,
  // },
};

export const typeOrmPostgresConfig: TypeOrmModuleOptions = {
  // name: 'postgres',
  type: 'postgres',
  host: process.env.PG_HOST || 'localhost',
  port: process.env.PG_PORT ? parseInt(process.env.PG_PORT, 10) : 5432,
  username: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASS || '',
  database: process.env.PG_DB || 'hrms',
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  autoLoadEntities: true,
  synchronize: true,
  // synchronize: !isProd,
  // migrationsRun: isProd,
  // migrations: [__dirname + '/../migrations/postgres/*{.ts,.js}'],
  ssl: process.env.PG_SSL === 'true' ? { rejectUnauthorized: false } : false,
  // extra: {
  //   max: 10,
  //   idleTimeoutMillis: 30000,
  // },
};
