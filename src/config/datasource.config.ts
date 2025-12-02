import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import * as path from 'path';
import { sync as globSync } from 'glob';

config();

async function loadEntities(): Promise<Function[]> {
  const projectRoot = path.resolve(__dirname, '..');
  const normalizedRoot = projectRoot.replace(/\\/g, '/');
  const pattern = `${normalizedRoot}/modules/**/*.entity.{ts,js}`;
  const entityFiles = globSync(pattern, { windowsPathsNoEscape: true });
  const entities: Function[] = [];

  for (const file of entityFiles) {
    const modulePath = file.replace(/\//g, path.sep);
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const mod = require(modulePath);
    const classes = Object.values(mod).filter((exp) => typeof exp === 'function');
    entities.push(...classes);
  }

  if (!entities.length) {
    console.warn('[DataSource] No entities discovered. Check glob pattern or project structure.');
  } else {
    console.log('[DataSource] Entities loaded:', entities.map((e) => e.name));
  }
  return entities;
}

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [], // will be set dynamically
  synchronize: false,
});

export async function initializeDataSource(): Promise<void> {
  const loadedEntities = await loadEntities();
  AppDataSource.setOptions({
    entities: loadedEntities,
    database: process.env.DB_NAME,
  });
  await AppDataSource.initialize();
}
