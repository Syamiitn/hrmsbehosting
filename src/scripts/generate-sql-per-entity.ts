import * as fs from 'fs';
import * as path from 'path';
import { sync as globSync } from 'glob';
import { createConnection } from 'mysql2/promise';
import { AppDataSource, initializeDataSource } from '../config/datasource.config';

const WINDOWS_PATH_REGEX = /\\/g;

function resolveEntityFiles(): string[] {
  const projectRoot = path.resolve(__dirname, '..');
  const normalizedRoot = projectRoot.replace(WINDOWS_PATH_REGEX, '/');
  const tsPattern = `${normalizedRoot}/modules/**/*.entity.ts`;
  const jsPattern = `${normalizedRoot}/modules/**/*.entity.js`;

  const files = new Set<string>();
  globSync(tsPattern, { windowsPathsNoEscape: true }).forEach((file) => files.add(file));
  globSync(jsPattern, { windowsPathsNoEscape: true }).forEach((file) => files.add(file));
  return Array.from(files);
}

async function prepareTemporaryDatabase(): Promise<{
  tempDbName: string;
  dropAfter: boolean;
  close: () => Promise<void>;
}> {
  const originalDbName = process.env.DB_NAME ?? 'hrms';
  const tempDbName = process.env.DB_NAME_DDL ?? `${originalDbName}_ddl_tmp`;
  const dropAfter = !process.env.DB_NAME_DDL;

  const adminConnection = await createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    multipleStatements: true,
  });
  await adminConnection.query(`CREATE DATABASE IF NOT EXISTS \`${tempDbName}\``);

  const previousDbName = process.env.DB_NAME;
  process.env.DB_NAME = tempDbName;

  return {
    tempDbName,
    dropAfter,
    close: async () => {
      process.env.DB_NAME = previousDbName;
      if (dropAfter) {
        await adminConnection.query(`DROP DATABASE IF EXISTS \`${tempDbName}\``);
      }
      await adminConnection.end();
    },
  };
}

async function generateSqlPerEntity() {
  const entityFiles = resolveEntityFiles();
  if (!entityFiles.length) {
    console.warn('[DDL] No entity files discovered. Check your project structure or glob pattern.');
  }

  let tempDbHandle: Awaited<ReturnType<typeof prepareTemporaryDatabase>> | null = null;

  try {
    tempDbHandle = await prepareTemporaryDatabase();
    await initializeDataSource();

  const configuredEntities = AppDataSource.options.entities ?? [];
  const entityNames = Array.isArray(configuredEntities)
    ? configuredEntities.map((entity) =>
        typeof entity === 'function'
          ? entity.name
          : typeof entity === 'object' && entity !== null && 'name' in entity
          ? String((entity as { name?: string }).name ?? '[EntitySchema]')
          : String(entity),
      )
    : [String(configuredEntities)];
  console.log('[DDL] Entities loaded:', entityNames);

  const schemaBuilder = AppDataSource.driver.createSchemaBuilder();
  const sqlInMemory = await schemaBuilder.log();

  const outputDir = path.resolve(__dirname, '../sql-schema');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const tableMap = new Map<string, string[]>();

  for (const query of sqlInMemory.upQueries) {
    const match = query.query.match(/CREATE TABLE `?(\w+)`?/i);
    if (match) {
      const tableName = match[1];
      if (!tableMap.has(tableName)) {
        tableMap.set(tableName, []);
      }
      tableMap.get(tableName)!.push(query.query + ';');
    } else {
      if (!tableMap.has('_misc')) {
        tableMap.set('_misc', []);
      }
      tableMap.get('_misc')!.push(query.query + ';');
    }
  }

  for (const [tableName, queries] of tableMap.entries()) {
    const filePath = path.join(outputDir, `${tableName}.sql`);
    fs.writeFileSync(filePath, queries.join('\n\n') + '\n', 'utf-8');
    console.log(`[DDL] Generated: ${filePath}`);
  }

    await AppDataSource.destroy();
    await tempDbHandle.close();

    console.log('\n[DDL] All SQL files generated in /sql-schema');
    process.exit(0);
  } catch (err) {
    console.error('[DDL] Error generating SQL files:', err);
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
    if (tempDbHandle) {
      await tempDbHandle.close();
    }
    process.exit(1);
  }
}

generateSqlPerEntity();
