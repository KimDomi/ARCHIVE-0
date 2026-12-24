import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const ENTRIES_SOURCE_DIR = path.join(root, 'data', 'entries');
const SCHEMA_SOURCE_PATH = path.join(root, 'data', 'schema.mjs');

export function loadSourceEntries() {
  const files = fs.readdirSync(ENTRIES_SOURCE_DIR).filter((f) => f.endsWith('.json')).sort();
  const entries = [];
  for (const file of files) {
    const fullPath = path.join(ENTRIES_SOURCE_DIR, file);
    const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    const expectedId = file.slice(0, -5);
    if (parsed.id !== expectedId) {
      throw new Error(`Entry ID mismatch in data/entries/${file}: expected "${expectedId}", got "${parsed.id}"`);
    }
    entries.push(parsed);
  }
  entries.sort((a, b) => (a.no - b.no) || a.id.localeCompare(b.id));
  return entries;
}

export function computeSourceDataVersion(entries = loadSourceEntries()) {
  const hash = createHash('sha256');
  const schemaText = fs.readFileSync(SCHEMA_SOURCE_PATH, 'utf8').replace(/\r\n/g, '\n');
  hash.update(schemaText, 'utf8');
  for (const e of entries) {
    hash.update('\0');
    hash.update(JSON.stringify(e), 'utf8');
  }
  return hash.digest('hex').slice(0, 12);
}
