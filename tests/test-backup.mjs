import assert from 'node:assert/strict';
import { ENTRIES, HIDDEN_ENTRIES, VALID_ENTRY_IDS, LEGACY_ENTRY_ID_MAP } from '../dist/entries.js';
import { createBackupPayload, normalizeState, parseBackupPayload } from '../dist/backup.js';

const visibleSample = [...VALID_ENTRY_IDS];
assert.ok(visibleSample.length >= 4, 'Expected at least 4 visible entries for backup tests');
const [idA, idB, idC, idD] = visibleSample;
const hiddenSampleId = HIDDEN_ENTRIES[0]?.id || 'non-existent-hidden-id';

const legacyMap = { 'old-a': idA, 'old-b': idB };
const initial = {
  bookmarks: [idA, 'old-b', idA, 'unknown-id', hiddenSampleId],
  readIds: ['old-a', idC, '  ']
};

const clean = normalizeState(initial, VALID_ENTRY_IDS, legacyMap);
assert.deepEqual(clean.bookmarks, [idA, idB]);
assert.deepEqual(clean.readIds, [idA, idC]);

// Real migration check: unified xiezhi -> haetae without duplicate bookmarks/readIds
const allEntryIds = new Set(ENTRIES.map((e) => e.id));
const migratedAll = normalizeState(
  { bookmarks: ['xiezhi', 'haetae'], readIds: ['xiezhi', idD] },
  allEntryIds,
  LEGACY_ENTRY_ID_MAP
);
assert.deepEqual(migratedAll.bookmarks, ['haetae']);
assert.deepEqual(migratedAll.readIds, ['haetae', idD]);

const haetaeVisible = VALID_ENTRY_IDS.has('haetae');
const migratedVisible = normalizeState(
  { bookmarks: ['xiezhi', 'haetae'], readIds: ['xiezhi', idD] },
  VALID_ENTRY_IDS,
  LEGACY_ENTRY_ID_MAP
);
assert.deepEqual(migratedVisible.bookmarks, haetaeVisible ? ['haetae'] : []);
assert.deepEqual(migratedVisible.readIds, haetaeVisible ? ['haetae', idD] : [idD]);

const legacyBackup = parseBackupPayload(
  JSON.stringify({ app: 'archive-0', version: 1, state: { bookmarks: ['xiezhi'], readIds: ['xiezhi', 'haetae'] } }),
  VALID_ENTRY_IDS,
  LEGACY_ENTRY_ID_MAP
);
assert.deepEqual(legacyBackup.state.bookmarks, haetaeVisible ? ['haetae'] : []);
assert.deepEqual(legacyBackup.state.readIds, haetaeVisible ? ['haetae'] : []);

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
