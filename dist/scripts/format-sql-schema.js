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
const sql_formatter_1 = require("sql-formatter");
const schemaDir = path.resolve(__dirname, '../sql-schema');
function formatFile(filePath) {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const statements = raw
        .split(/;\s*(?:\r?\n)+/)
        .map((stmt) => stmt.trim())
        .filter(Boolean)
        .map((stmt) => `${(0, sql_formatter_1.format)(stmt, { language: 'mysql' })};`);
    if (!statements.length)
        return;
    const formattedContent = statements.join('\n\n') + '\n';
    fs.writeFileSync(filePath, formattedContent, 'utf-8');
    console.log(`[SQL-FMT] Formatted ${path.basename(filePath)}`);
}
if (!fs.existsSync(schemaDir)) {
    console.error('[SQL-FMT] Directory not found:', schemaDir);
    process.exit(1);
}
const files = fs
    .readdirSync(schemaDir)
    .filter((file) => file.toLowerCase().endsWith('.sql'));
files.forEach((file) => formatFile(path.join(schemaDir, file)));
console.log('\n[SQL-FMT] Formatting complete.');
//# sourceMappingURL=format-sql-schema.js.map