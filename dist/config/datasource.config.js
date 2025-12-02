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
exports.AppDataSource = void 0;
exports.initializeDataSource = initializeDataSource;
const typeorm_1 = require("typeorm");
const dotenv_1 = require("dotenv");
const path = __importStar(require("path"));
const glob_1 = require("glob");
(0, dotenv_1.config)();
async function loadEntities() {
    const projectRoot = path.resolve(__dirname, '..');
    const normalizedRoot = projectRoot.replace(/\\/g, '/');
    const pattern = `${normalizedRoot}/modules/**/*.entity.{ts,js}`;
    const entityFiles = (0, glob_1.sync)(pattern, { windowsPathsNoEscape: true });
    const entities = [];
    for (const file of entityFiles) {
        const modulePath = file.replace(/\//g, path.sep);
        const mod = require(modulePath);
        const classes = Object.values(mod).filter((exp) => typeof exp === 'function');
        entities.push(...classes);
    }
    if (!entities.length) {
        console.warn('[DataSource] No entities discovered. Check glob pattern or project structure.');
    }
    else {
        console.log('[DataSource] Entities loaded:', entities.map((e) => e.name));
    }
    return entities;
}
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'mysql',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '3306', 10),
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    entities: [],
    synchronize: false,
});
async function initializeDataSource() {
    const loadedEntities = await loadEntities();
    exports.AppDataSource.setOptions({
        entities: loadedEntities,
        database: process.env.DB_NAME,
    });
    await exports.AppDataSource.initialize();
}
//# sourceMappingURL=datasource.config.js.map