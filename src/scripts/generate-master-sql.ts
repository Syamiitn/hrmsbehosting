import * as fs from 'fs';
import * as path from 'path';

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
