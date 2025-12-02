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
const schemaDir = path.resolve(__dirname, '../sql-schema');
const outputFile = path.join(schemaDir, 'master.sql');
if (!fs.existsSync(schemaDir)) {
    console.error('❌ sql-schema directory not found:', schemaDir);
    process.exit(1);
}
const sqlFiles = fs
    .readdirSync(schemaDir)
    .filter((file) => file.toLowerCase().endsWith('.sql') && file !== 'master.sql')
    .sort((a, b) => a.localeCompare(b));
if (!sqlFiles.length) {
    console.error('❌ No .sql files found in', schemaDir);
    process.exit(1);
}
const content = sqlFiles
    .map((file) => {
    const filePath = path.join(schemaDir, file);
    const tableName = file.replace('.sql', '');
    const dropStatement = `DROP TABLE IF EXISTS \`${tableName}\`;`;
    const body = fs.readFileSync(filePath, 'utf-8').trim();
    return `-- Begin ${file}\n${dropStatement}\n\n${body}\n\n-- End ${file}\n`;
})
    .join('\n');
fs.writeFileSync(outputFile, content + '\n', 'utf-8');
console.log(`✅ master.sql generated with ${sqlFiles.length} tables at ${outputFile}`);
//# sourceMappingURL=generate-master-sql.js.map