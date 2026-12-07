import assert from 'node:assert/strict';
import { VALID_ENTRY_IDS, LEGACY_ENTRY_ID_MAP } from './dist/entries.js';
import { createBackupPayload, normalizeState, parseBackupPayload } from './dist/backup.js';

const legacyMap = { 'old-manticore': 'manticore', 'old-gumiho': 'gumiho' };
const initial = {
  bookmarks: ['manticore', 'old-gumiho', 'manticore', 'unknown-id'],
  readIds: ['old-manticore', 'eoduksini', '  ']
};

const clean = normalizeState(initial, VALID_ENTRY_IDS, legacyMap);
assert.deepEqual(clean.bookmarks, ['manticore', 'gumiho']);
assert.deepEqual(clean.readIds, ['manticore', 'eoduksini']);

// Real migration check: unified xiezhi -> haetae without duplicate bookmarks/readIds
const migrated = normalizeState(
  { bookmarks: ['xiezhi', 'haetae'], readIds: ['xiezhi', 'dullahan'] },
  VALID_ENTRY_IDS,
  LEGACY_ENTRY_ID_MAP
);
assert.deepEqual(migrated.bookmarks, ['haetae']);
assert.deepEqual(migrated.readIds, ['haetae', 'dullahan']);

const legacyBackup = parseBackupPayload(
  JSON.stringify({ app: 'archive-0', version: 1, state: { bookmarks: ['xiezhi'], readIds: ['xiezhi', 'haetae'] } }),
  VALID_ENTRY_IDS,
  LEGACY_ENTRY_ID_MAP
);
assert.deepEqual(legacyBackup.state.bookmarks, ['haetae']);
assert.deepEqual(legacyBackup.state.readIds, ['haetae']);

const payload = createBackupPayload(
  clean,
  { pillMode: 'blue', theme: 'dark', fontSize: 'large', keepAwake: true, animations: false },
  '2026-12-04T00:00:00.000Z'
);
const parsed = parseBackupPayload(JSON.stringify(payload), VALID_ENTRY_IDS, legacyMap);

assert.deepEqual(parsed.state, clean);
assert.deepEqual(parsed.settings, {
  pillMode: 'blue',
  theme: 'dark',
  fontSize: 'large',
  keepAwake: true,
  animations: false
});

assert.throws(() => parseBackupPayload('{invalid json', VALID_ENTRY_IDS), /유효한 JSON/);
assert.throws(() => parseBackupPayload(JSON.stringify({ app: 'other-app', state: { bookmarks: [] } }), VALID_ENTRY_IDS), /ARCHIVE 0 백업 파일/);
assert.throws(() => parseBackupPayload(JSON.stringify({ app: 'archive-0', state: {} }), VALID_ENTRY_IDS), /서재 기록/);

console.log('PASS: backup normalization, legacyMap, export payload, and import validation');
