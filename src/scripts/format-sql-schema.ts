import * as fs from 'fs';
import * as path from 'path';
import { format } from 'sql-formatter';

const schemaDir = path.resolve(__dirname, '../sql-schema');

function formatFile(filePath: string): void {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const statements = raw
    .split(/;\s*(?:\r?\n)+/)
    .map((stmt) => stmt.trim())
    .filter(Boolean)
    .map((stmt) => `${format(stmt, { language: 'mysql' })};`);

  if (!statements.length) return;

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
