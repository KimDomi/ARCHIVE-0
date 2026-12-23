import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const ENTRIES_SOURCE_DIR = path.join(root, 'data', 'entries');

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
