"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const glob_1 = require("glob");
const promise_1 = require("mysql2/promise");
const datasource_config_1 = require("../config/datasource.config");
const WINDOWS_PATH_REGEX = /\\/g;
function resolveEntityFiles() {
    const projectRoot = path.resolve(__dirname, '..');
    const normalizedRoot = projectRoot.replace(WINDOWS_PATH_REGEX, '/');
    const tsPattern = `${normalizedRoot}/modules/**/*.entity.ts`;
    const jsPattern = `${normalizedRoot}/modules/**/*.entity.js`;
    const files = new Set();
    (0, glob_1.sync)(tsPattern, { windowsPathsNoEscape: true }).forEach((file) => files.add(file));
    (0, glob_1.sync)(jsPattern, { windowsPathsNoEscape: true }).forEach((file) => files.add(file));
    return Array.from(files);
}
async function prepareTemporaryDatabase() {
    const originalDbName = process.env.DB_NAME ?? 'hrms';
    const tempDbName = process.env.DB_NAME_DDL ?? `${originalDbName}_ddl_tmp`;
    const dropAfter = !process.env.DB_NAME_DDL;
    const adminConnection = await (0, promise_1.createConnection)({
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
    let tempDbHandle = null;
    try {
        tempDbHandle = await prepareTemporaryDatabase();
        await (0, datasource_config_1.initializeDataSource)();
        const configuredEntities = datasource_config_1.AppDataSource.options.entities ?? [];
        const entityNames = Array.isArray(configuredEntities)
            ? configuredEntities.map((entity) => typeof entity === 'function'
                ? entity.name
                : typeof entity === 'object' && entity !== null && 'name' in entity
                    ? String(entity.name ?? '[EntitySchema]')
                    : String(entity))
            : [String(configuredEntities)];
        console.log('[DDL] Entities loaded:', entityNames);
        const schemaBuilder = datasource_config_1.AppDataSource.driver.createSchemaBuilder();
        const sqlInMemory = await schemaBuilder.log();
        const outputDir = path.resolve(__dirname, '../sql-schema');
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }
        const tableMap = new Map();
        for (const query of sqlInMemory.upQueries) {
            const match = query.query.match(/CREATE TABLE `?(\w+)`?/i);
            if (match) {
                const tableName = match[1];
                if (!tableMap.has(tableName)) {
                    tableMap.set(tableName, []);
                }
                tableMap.get(tableName).push(query.query + ';');
            }
            else {
                if (!tableMap.has('_misc')) {
                    tableMap.set('_misc', []);
                }
                tableMap.get('_misc').push(query.query + ';');
            }
        }
        for (const [tableName, queries] of tableMap.entries()) {
            const filePath = path.join(outputDir, `${tableName}.sql`);
            fs.writeFileSync(filePath, queries.join('\n\n') + '\n', 'utf-8');
            console.log(`[DDL] Generated: ${filePath}`);
        }
        await datasource_config_1.AppDataSource.destroy();
        await tempDbHandle.close();
        console.log('\n[DDL] All SQL files generated in /sql-schema');
        process.exit(0);
    }
    catch (err) {
        console.error('[DDL] Error generating SQL files:', err);
        if (datasource_config_1.AppDataSource.isInitialized) {
            await datasource_config_1.AppDataSource.destroy();
        }
        if (tempDbHandle) {
            await tempDbHandle.close();
        }
        process.exit(1);
    }
}
generateSqlPerEntity();
//# sourceMappingURL=generate-sql-per-entity.js.map