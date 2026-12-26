import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
import { loadSourceEntries, computeSourceDataVersion } from '../data/load-entries.mjs';
import {
  DATA_VERSION, ENTRIES, READY_ENTRIES, HIDDEN_ENTRIES, HOLD_ENTRIES, ENTRY_MAP, VALID_ENTRY_IDS, ALL_ENTRY_IDS, LEGACY_ENTRY_ID_MAP,
  CULTURE_TAGS, TYPE_TAGS, TRAIT_TAGS, UNIFIED_TAGS, REGIONS, REGION_CULTURES,
  CASE_TYPES, VALID_CASE_TYPE_IDS, RELATION_TYPES, CERTAINTY_LEVELS, filterEntries,
  mergeEntryDetail, setBodySearchIndex, hasBodySearchIndex
} from '../dist/entries.js';
import { PLATE_DIMS, PLATE_VERSIONS } from '../dist/plate-dims.js';
import { applySettingsToDocument, normalizeSettings } from '../dist/settings.js';

const SOURCE_ENTRIES = loadSourceEntries();
const SOURCE_MAP = new Map(SOURCE_ENTRIES.map((e) => [e.id, e]));
const SOURCE_READY = SOURCE_ENTRIES.filter((e) => e.ready && !e.hidden && !e.hold);

assert.ok(DATA_VERSION && typeof DATA_VERSION === 'string', 'Expected non-empty DATA_VERSION');
assert.equal(
  DATA_VERSION,
  computeSourceDataVersion(SOURCE_ENTRIES),
  'Stale dist/entries.js or dist/data/* detected — run `npm run build-data`'
);
assert.ok(ENTRIES.length >= 8, 'Expected at least 8 entries');
assert.equal(ENTRIES.length, SOURCE_ENTRIES.length, 'Built dist/entries.js count must match data/entries/*.json (run npm run build-data)');
assert.equal(ENTRY_MAP.size, ENTRIES.length, 'Duplicate entry IDs detected');
assert.equal(ALL_ENTRY_IDS.size, ENTRIES.length, 'ALL_ENTRY_IDS must cover all entries including hidden');
assert.equal(VALID_ENTRY_IDS.size, READY_ENTRIES.length, 'Duplicate ready entry IDs detected');
assert.equal(CASE_TYPES.length, 5, 'Expected 5 canonical observation case types');
assert.ok(CULTURE_TAGS.includes('이집트'), 'Expected 이집트 in CULTURE_TAGS');
assert.ok(CULTURE_TAGS.includes('동남아'), 'Expected 동남아 in CULTURE_TAGS');
assert.ok(CULTURE_TAGS.includes('아프리카'), 'Expected 아프리카 in CULTURE_TAGS');
assert.ok(CULTURE_TAGS.includes('오세아니아'), 'Expected 오세아니아 in CULTURE_TAGS');
assert.equal(REGIONS.length, 7, 'Expected 6 canonical regions + all');
assert.ok(REGIONS.some((r) => r.id === 'asia'), 'Expected asia in REGIONS');
assert.ok(REGIONS.some((r) => r.id === 'europe'), 'Expected europe in REGIONS');
assert.ok(REGIONS.some((r) => r.id === 'middle-east'), 'Expected middle-east in REGIONS');
assert.ok(REGIONS.some((r) => r.id === 'africa'), 'Expected africa in REGIONS');
assert.ok(REGIONS.some((r) => r.id === 'americas'), 'Expected americas in REGIONS');
assert.ok(REGIONS.some((r) => r.id === 'oceania'), 'Expected oceania in REGIONS');
assert.equal(
  CULTURE_TAGS.every((c) => Object.values(REGION_CULTURES).some((list) => list.includes(c))),
  true,
  'Every CULTURE_TAG must be mapped in REGION_CULTURES'
);
assert.equal(Object.keys(RELATION_TYPES).length, 6, 'Expected 6 relation types');
assert.equal(Object.keys(CERTAINTY_LEVELS).length, 4, 'Expected 4 certainty levels');
assert.equal(TYPE_TAGS.includes('인물'), false, 'Deprecated tag 인물 should not exist');
assert.equal(TYPE_TAGS.includes('장소'), false, 'Deprecated tag 장소 should not exist');
assert.equal(TYPE_TAGS.includes('요정'), false, 'Renamed tag 요정 should not exist (use 정령)');
assert.ok(TYPE_TAGS.includes('정령'), 'Expected 정령 in TYPE_TAGS');
assert.ok(TYPE_TAGS.includes('식생'), 'Expected 식생 in TYPE_TAGS');
assert.equal(TRAIT_TAGS.includes('자연'), false, 'Deprecated tag 자연 should not exist');
assert.equal(TRAIT_TAGS.includes('금기'), false, 'Deprecated tag 금기 should not exist');

const tagSet = new Set(UNIFIED_TAGS);
assert.equal(tagSet.size, CULTURE_TAGS.length + TYPE_TAGS.length + TRAIT_TAGS.length);
assert.equal(tagSet.size, 28, 'Expected 28 unified tags (13 culture + 13 type + 2 trait)');

// Verify split search-body.json artifact and load it into runtime search index
const searchBodyPath = path.join(ROOT_DIR, 'dist', 'data', 'search-body.json');
assert.ok(fs.existsSync(searchBodyPath), 'Missing built dist/data/search-body.json (run npm run build-data)');
const searchBodyMap = JSON.parse(fs.readFileSync(searchBodyPath, 'utf8'));
assert.equal(Object.keys(searchBodyMap).length, SOURCE_ENTRIES.length, 'search-body.json entry count mismatch');
assert.equal(hasBodySearchIndex(), false, 'Body search index should start unloaded');
setBodySearchIndex(searchBodyMap);
assert.equal(hasBodySearchIndex(), true, 'Body search index should be marked loaded after setBodySearchIndex');

for (const e of SOURCE_ENTRIES) {
  assert.ok(e.id && e.nameKo && e.nameEn && e.region && e.regionLabel, `Missing core fields on ${e.id}`);
  assert.ok(ENTRY_MAP.has(e.id), `Missing index entry for ${e.id} in dist/entries.js`);
  const detailPath = path.join(ROOT_DIR, 'dist', 'data', 'entries', `${e.id}.json`);
  assert.ok(fs.existsSync(detailPath), `Missing built detail file ${detailPath}`);
  const detailObj = JSON.parse(fs.readFileSync(detailPath, 'utf8'));
  assert.equal(detailObj.id, e.id, `Detail JSON id mismatch on ${e.id}`);
  assert.ok(typeof searchBodyMap[e.id] === 'string', `Missing search-body text for ${e.id}`);

  assert.ok(VALID_CASE_TYPE_IDS.has(e.caseType), `Invalid or missing caseType "${e.caseType}" on ${e.id}`);
  assert.ok(Array.isArray(e.culture) && e.culture.length >= 1, `Missing culture array on ${e.id}`);
  if (e.aliases !== undefined) {
    assert.ok(Array.isArray(e.aliases) && e.aliases.every((a) => typeof a === 'string' && a.trim().length > 0), `Invalid aliases on ${e.id}`);
  }
  if (e.traditions !== undefined) {
    assert.ok(Array.isArray(e.traditions) && e.traditions.length >= 1, `Invalid traditions array on ${e.id}`);
    for (const tr of e.traditions) {
      assert.ok(tr.culture && Array.isArray(tr.names) && tr.names.length >= 1, `Invalid tradition metadata on ${e.id}`);
      assert.ok(tr.appearance || tr.characteristics || tr.folklore, `Empty tradition body on ${e.id} (${tr.culture})`);
      if (tr.refs) {
        for (const r of tr.refs) assert.match(r.url, /^https?:\/\//, `Invalid tradition ref URL on ${e.id}`);
      }
    }
  }
  assert.ok(e.origin && e.origin.firstRecorded && e.origin.culture && e.origin.spread && CERTAINTY_LEVELS[e.origin.certainty], `Invalid origin metadata on ${e.id}`);
  assert.ok(Array.isArray(e.relations), `Expected relations array on ${e.id}`);
  const isSimilarType = (t) => t === 'similar_to' || t === 'variant_of';
  const lineageCount = e.relations.filter((r) => !isSimilarType(r.type)).length;
  const similarCount = e.relations.filter((r) => isSimilarType(r.type)).length;
  assert.ok(lineageCount <= 4, `Expected 0-4 lineage relations on ${e.id}, got ${lineageCount}`);
  assert.ok(similarCount <= 3, `Expected 0-3 similar relations on ${e.id}, got ${similarCount}`);
  const seenTargets = new Set();
  for (const rel of e.relations) {
    assert.ok(SOURCE_MAP.has(rel.targetId) && rel.targetId !== e.id, `Invalid relation targetId "${rel.targetId}" on ${e.id}`);
    assert.ok(!seenTargets.has(rel.targetId), `Duplicate relation targetId "${rel.targetId}" on ${e.id}`);
    seenTargets.add(rel.targetId);
    assert.ok(RELATION_TYPES[rel.type], `Invalid relation type "${rel.type}" on ${e.id}`);
    assert.ok(CERTAINTY_LEVELS[rel.confidence], `Invalid relation confidence "${rel.confidence}" on ${e.id}`);
    assert.ok(rel.note && rel.note.trim().length >= 15, `Relation note too short on ${e.id} -> ${rel.targetId}`);
    const rev = SOURCE_MAP.get(rel.targetId)?.relations?.find((r) => r.targetId === e.id);
    assert.ok(rev, `Missing symmetric reverse relation ${rel.targetId} -> ${e.id}`);
    assert.equal(rev.confidence, rel.confidence, `Confidence mismatch ${e.id} (${rel.confidence}) <-> ${rel.targetId} (${rev.confidence})`);
    const inverseValid = (
      (rel.type === 'origin' && (rev.type === 'derived_from' || rev.type === 'influenced_by')) ||
      (rel.type === 'derived_from' && rev.type === 'origin') ||
      (rel.type === 'influenced_by' && (rev.type === 'origin' || rev.type === 'influenced_by')) ||
      ((rel.type === 'similar_to' || rel.type === 'variant_of' || rel.type === 'syncretized_with') && rev.type === rel.type)
    );
    assert.ok(inverseValid, `Incompatible inverse relation types ${e.id}->${rel.targetId}: ${rel.type} vs ${rev.type}`);
  }
  assert.deepEqual(e.relatedIds, e.relations.map((r) => r.targetId), `relatedIds must mirror relations on ${e.id}`);
  assert.ok(!/[\u{12000}-\u{123FF}]/u.test(e.nameOrig || ''), `Unsupported cuneiform glyph in nameOrig on ${e.id}`);
  const minTags = e.caseType === 'entity' ? 2 : 1;
  assert.ok(Array.isArray(e.tags) && e.tags.length >= minTags, `Expected at least ${minTags} tag(s) on ${e.id} (${e.caseType})`);
  for (const t of e.tags) {
    assert.ok(tagSet.has(t), `Invalid tag "${t}" on ${e.id}`);
  }
  assert.ok(e.red?.image, `Missing red image on ${e.id}`);
  const epi = (e.red?.epigraph || '').trim();
  assert.ok(epi.length > 0, `Missing red epigraph on ${e.id}`);
  assert.ok(
    Array.isArray(e.red?.paragraphs) && e.red.paragraphs.length >= 1 && e.red.paragraphs.every((p) => typeof p === 'string' && p.trim().length > 0),
    `Red mode must have at least 1 non-empty paragraph on ${e.id}`
  );
  const redJoined = [e.red.epigraph, ...e.red.paragraphs].join('\n');
  assert.equal(redJoined.includes(e.nameKo), false, `Red mode must not expose nameKo on ${e.id}`);
  for (const alias of (e.aliases || [])) {
    if (/[가-힣]/.test(alias)) {
      assert.equal(redJoined.includes(alias), false, `Red mode must not expose Korean alias "${alias}" on ${e.id}`);
    }
  }
  assert.ok(Array.isArray(e.blue.sections) && e.blue.sections.length === 4, `Blue mode must have 4 sections on ${e.id}`);
  assert.ok(Array.isArray(e.blue.refs) && e.blue.refs.length >= 1, `Missing verified refs on ${e.id}`);
  for (const r of e.blue.refs) {
    assert.match(r.url, /^https?:\/\//, `Invalid ref URL on ${e.id}`);
  }

  // Verify mergeEntryDetail hydrates index entry cleanly
  const hydrated = mergeEntryDetail(e.id, detailObj);
  assert.equal(hydrated.detailLoaded, true, `mergeEntryDetail must set detailLoaded=true on ${e.id}`);
  assert.equal(hydrated.blue.sections.length, 4, `mergeEntryDetail must hydrate blue.sections on ${e.id}`);
}

for (const e of SOURCE_ENTRIES) {
  const requiredMedia = [e.red.image, `media/thumbs/${e.id}-red.webp`];
  if (e.blue?.image) {
    requiredMedia.push(e.blue.image, `media/thumbs/${e.id}-blue.webp`);
  } else {
    assert.ok(e.blue?.missingReason && e.blue.missingReason.trim().length >= 10, `Missing blue.missingReason on ${e.id}`);
  }
  if (e.blue?.extraImages !== undefined) {
    assert.ok(e.blue?.image, `blue.extraImages requires a primary blue.image on ${e.id}`);
    assert.ok(Array.isArray(e.blue.extraImages) && e.blue.extraImages.length >= 1 && e.blue.extraImages.length <= 4, `blue.extraImages must have 1-4 items on ${e.id}`);
    const seenBlue = new Set([e.blue.image]);
    for (const ex of e.blue.extraImages) {
      assert.ok(ex && typeof ex.image === 'string' && ex.image.startsWith('media/blue/'), `Invalid blue.extraImages item path on ${e.id}`);
      assert.ok(!seenBlue.has(ex.image), `Duplicate blue image "${ex.image}" on ${e.id}`);
      seenBlue.add(ex.image);
      assert.ok(typeof ex.caption === 'string' && ex.caption.trim().length >= 5, `Missing caption for blue.extraImages "${ex.image}" on ${e.id}`);
      requiredMedia.push(ex.image);
    }
  }
  for (const tr of (e.traditions || [])) {
    if (tr.image) requiredMedia.push(tr.image);
  }
  for (const rel of requiredMedia) {
    const filePath = path.join(ROOT_DIR, 'dist', rel);
    assert.ok(fs.existsSync(filePath), `Missing file dist/${rel}`);
    assert.ok(Array.isArray(PLATE_DIMS[rel]), `Missing PLATE_DIMS entry for ${rel}`);
    assert.match(String(PLATE_VERSIONS[rel] || ''), /^[0-9a-f]{8}$/, `Missing or invalid PLATE_VERSIONS entry for ${rel}`);
    const actualHash = createHash('sha256').update(fs.readFileSync(filePath)).digest('hex').slice(0, 8);
    assert.equal(PLATE_VERSIONS[rel], actualHash, `Stale PLATE_VERSIONS hash for ${rel} — run \`npm run media\``);
  }
}

const allRelations = SOURCE_READY.flatMap((e) => e.relations.filter((r) => VALID_ENTRY_IDS.has(r.targetId)));
const uncertainRatio = allRelations.filter((r) => r.confidence === 'uncertain').length / allRelations.length;
assert.equal(uncertainRatio, 0, `Expected 0 uncertain links, got ${(uncertainRatio * 100).toFixed(1)}%`);
assert.equal(ENTRY_MAP.get('amaterasu')?.relations?.find((r) => r.targetId === 'kusanagi')?.type, 'origin');
assert.equal(ENTRY_MAP.get('kusanagi')?.relations?.find((r) => r.targetId === 'amaterasu')?.type, 'derived_from');
assert.equal(ENTRY_MAP.get('ra')?.relations?.find((r) => r.targetId === 'apep')?.type, 'influenced_by');
assert.equal(ENTRY_MAP.get('anubis')?.relations?.find((r) => r.targetId === 'ammit')?.type, 'influenced_by');
assert.equal(ENTRY_MAP.get('pazuzu')?.relations?.find((r) => r.targetId === 'lamashtu')?.type, 'influenced_by');
assert.equal(ENTRY_MAP.get('roc')?.relations?.find((r) => r.targetId === 'thunderbird')?.type, 'similar_to');
assert.deepEqual(ENTRY_MAP.get('kraken')?.relatedIds, ['hafgufa'], 'kraken should only link to its textual predecessor hafgufa');

assert.equal(ENTRY_MAP.get('wendigo')?.blue?.image, null, 'wendigo without verified historical illustration must keep blue.image empty');
assert.equal(ENTRY_MAP.get('eoduksini')?.blue?.image, null, 'eoduksini without verified historical illustration must keep blue.image empty');
assert.equal(ENTRY_MAP.get('jiangshi')?.blue?.image, null, 'jiangshi without verified historical illustration must keep blue.image empty');
assert.equal(ENTRY_MAP.get('bloody-mary')?.blue?.image, null, 'bloody-mary without verified historical illustration must keep blue.image empty');
assert.equal(ENTRY_MAP.get('taotie')?.blue?.extraImages?.length, 1, 'taotie pilot should expose 1 extra blue archival plate');
assert.equal(ENTRY_MAP.get('taotie')?.blue?.extraImages?.[0]?.image, 'media/blue/taotie--2.webp', 'taotie extra plate path mismatch');

const modeOf = (id) => (ENTRY_MAP.get(id)?.hold ? 'hold' : (ENTRY_MAP.get(id)?.hidden ? 'only' : 'visible'));

assert.ok(filterEntries({ query: '구미호', hiddenMode: 'all' }).some((e) => e.id === 'gumiho'));
assert.ok(filterEntries({ query: '구미호', scope: 'title', hiddenMode: 'all' }).some((e) => e.id === 'gumiho'));
assert.equal(filterEntries({ query: '구미허', scope: 'title', hiddenMode: 'all' })[0]?.id, 'gumiho', 'Fuzzy title search should match Korean jamo typo');
assert.equal(filterEntries({ query: '불가리', scope: 'title', hiddenMode: 'all' })[0]?.id, 'bulgasari', 'Fuzzy title search should match missing-character subsequence');
assert.equal(filterEntries({ query: 'ㄱㅁㅎ', scope: 'title', hiddenMode: 'all' })[0]?.id, 'gumiho', 'Fuzzy title search should match Hangul choseong');
assert.equal(filterEntries({ query: 'quetzcoatl', scope: 'title', hiddenMode: 'all' })[0]?.id, 'quetzalcoatl', 'Fuzzy title search should match English typo/omission');
assert.ok(filterEntries({ query: '제우스', hiddenMode: modeOf('zeus') }).some((e) => e.id === 'zeus'));
assert.equal(filterEntries({ query: '사헌부', scope: 'title', hiddenMode: 'all' }).some((e) => e.id === 'haetae'), false, 'Title scope should ignore body-only keyword');
assert.ok(filterEntries({ query: '사헌부', scope: 'body', hiddenMode: 'all' }).some((e) => e.id === 'haetae'), 'Body scope should match tradition/folklore prose');
assert.ok(filterEntries({ tag: '드래곤', hiddenMode: modeOf('yamata-no-orochi') }).some((e) => e.id === 'yamata-no-orochi'));
assert.ok(filterEntries({ tag: '드래곤', hiddenMode: modeOf('fafnir') }).some((e) => e.id === 'fafnir'));
assert.ok(filterEntries({ tags: ['괴수', '수생'] }).every((e) => e.tags.includes('괴수') && e.tags.includes('수생')));
assert.ok(filterEntries({ tags: ['괴수', '수생'], hiddenMode: modeOf('kraken') }).some((e) => e.id === 'kraken'));
assert.equal(filterEntries({ tags: ['유물', '수생'] }).length, 0, 'Non-overlapping multi-tag AND query should return 0 visible entries');
assert.ok(filterEntries({ region: 'middle-east', hiddenMode: modeOf('pazuzu') }).some((e) => e.id === 'pazuzu'));
assert.ok(filterEntries({ region: 'africa', culture: '이집트', hiddenMode: modeOf('sekhmet') }).some((e) => e.id === 'sekhmet'));
assert.ok(filterEntries({ tag: '이집트', hiddenMode: modeOf('sekhmet') }).some((e) => e.id === 'sekhmet'));
assert.ok(filterEntries({ region: 'middle-east', hiddenMode: modeOf('griffin') }).some((e) => e.id === 'griffin'), 'Cross-culture entry griffin must match middle-east');
assert.ok(filterEntries({ region: 'europe', hiddenMode: modeOf('griffin') }).some((e) => e.id === 'griffin'), 'Cross-culture entry griffin must match europe');
assert.ok(filterEntries({ region: 'europe', culture: '북유럽', hiddenMode: modeOf('selkie') }).some((e) => e.id === 'selkie'), 'Cross-culture entry selkie must match europe/북유럽');
assert.equal(ENTRY_MAP.get('zeus')?.relatedIds?.includes('gumiho'), false);
assert.ok(filterEntries({ caseType: 'phenomenon', hiddenMode: modeOf('flying-dutchman') }).some((e) => e.id === 'flying-dutchman'));
assert.ok(filterEntries({ caseType: 'phenomenon', hiddenMode: modeOf('doppelganger') }).some((e) => e.id === 'doppelganger'));
assert.ok(filterEntries({ caseType: 'entity', hiddenMode: modeOf('zeus') }).some((e) => e.id === 'zeus'));
assert.ok(filterEntries({ region: 'asia', culture: '동남아', hiddenMode: modeOf('krasue') }).some((e) => e.id === 'krasue'));
assert.ok(filterEntries({ region: 'asia', culture: '한국', hiddenMode: modeOf('haetae') }).some((e) => e.id === 'haetae'));
assert.ok(filterEntries({ region: 'asia', culture: '중국', hiddenMode: modeOf('haetae') }).some((e) => e.id === 'haetae'));
assert.ok(filterEntries({ tag: '동남아', hiddenMode: modeOf('rangda') }).some((e) => e.id === 'rangda'));
assert.ok(filterEntries({ tag: '정령', hiddenMode: modeOf('leshy') }).some((e) => e.id === 'leshy'));
assert.ok(filterEntries({ tag: '식생', hiddenMode: modeOf('mandrake') }).some((e) => e.id === 'mandrake'));
assert.ok(filterEntries({ caseType: 'site', hiddenMode: modeOf('avalon') }).some((e) => e.id === 'avalon' && e.caseType === 'site'));
assert.ok(filterEntries({ caseType: 'remnant', hiddenMode: modeOf('ymir') }).some((e) => e.id === 'ymir' && e.caseType === 'remnant'));
assert.ok(filterEntries({ caseType: 'artifact', hiddenMode: modeOf('pandoras-box') }).some((e) => e.id === 'pandoras-box'));

const koCollator = new Intl.Collator('ko');
const enCollator = new Intl.Collator('en', { sensitivity: 'base' });
const koSorted = filterEntries({ sort: 'ko' });
assert.equal(koSorted.length, READY_ENTRIES.length, 'Korean-sorted visible list length must match READY_ENTRIES');
for (let i = 1; i < koSorted.length; i += 1) {
  const cmp = koCollator.compare(koSorted[i - 1].nameKo, koSorted[i].nameKo) || (koSorted[i - 1].no - koSorted[i].no);
  assert.ok(cmp <= 0, `Korean sort order violation: ${koSorted[i - 1].id} before ${koSorted[i].id}`);
}
const enSorted = filterEntries({ sort: 'en' });
assert.equal(enSorted.length, READY_ENTRIES.length, 'English-sorted visible list length must match READY_ENTRIES');
for (let i = 1; i < enSorted.length; i += 1) {
  const aKey = enSorted[i - 1].nameEn || enSorted[i - 1].id;
  const bKey = enSorted[i].nameEn || enSorted[i].id;
  const cmp = enCollator.compare(aKey, bKey) || (enSorted[i - 1].no - enSorted[i].no);
  assert.ok(cmp <= 0, `English sort order violation: ${enSorted[i - 1].id} before ${enSorted[i].id}`);
}

assert.equal(ENTRY_MAP.has('xiezhi'), false, 'xiezhi should be unified into haetae');
assert.equal(LEGACY_ENTRY_ID_MAP.xiezhi, 'haetae', 'LEGACY_ENTRY_ID_MAP must redirect xiezhi -> haetae');
const haetaeEntry = ENTRY_MAP.get('haetae');
assert.equal(haetaeEntry.traditions?.length, 2, 'haetae should preserve both 중국 and 한국 cultural traditions');
assert.ok(haetaeEntry.tags.includes('중국') && haetaeEntry.tags.includes('한국'), 'haetae should carry both 중국 and 한국 tags');
for (const q of ['해태', '해치', 'Xiezhi', 'Haetae', '시에즈']) {
  assert.ok(filterEntries({ query: q, hiddenMode: 'all' }).some((e) => e.id === 'haetae'), `Alias search "${q}" must match haetae`);
}
for (const q of ['듀라한', '둘라한', '둘러한', 'Gan Ceann']) {
  assert.ok(filterEntries({ query: q, hiddenMode: 'all' }).some((e) => e.id === 'dullahan'), `Alias search "${q}" must match dullahan`);
}
assert.ok(ENTRY_MAP.get('dullahan').relations.some((r) => r.targetId === 'banshee' && r.type === 'influenced_by'));
const kitsuneEntry = ENTRY_MAP.get('kitsune');
assert.ok(kitsuneEntry.relations.some((r) => r.targetId === 'gumiho' && r.type === 'variant_of'), 'kitsune should reference gumiho as variant_of');
assert.ok(kitsuneEntry.relations.some((r) => r.targetId === 'sessho-seki' && r.type === 'origin'), 'kitsune should reference sessho-seki as origin');
const andvaranautEntry = ENTRY_MAP.get('andvaranaut');
assert.ok(andvaranautEntry.relations.some((r) => r.targetId === 'fafnir' && r.type === 'origin'), 'andvaranaut should reference fafnir as origin');
const tzitzimimeEntry = ENTRY_MAP.get('tzitzimime');
assert.ok(tzitzimimeEntry.relations.some((r) => r.targetId === 'quetzalcoatl' && r.type === 'influenced_by'), 'tzitzimime should reference quetzalcoatl');
const anzuEntry = ENTRY_MAP.get('anzu');
assert.ok(anzuEntry.relations.some((r) => r.targetId === 'tablets-of-destiny' && r.type === 'influenced_by'), 'anzu should reference tablets-of-destiny');
const smokingMirrorEntry = ENTRY_MAP.get('smoking-mirror');
assert.ok(smokingMirrorEntry.relations.some((r) => r.targetId === 'quetzalcoatl' && r.type === 'influenced_by'), 'smoking-mirror should reference quetzalcoatl');
const fimbulwinterEntry = ENTRY_MAP.get('fimbulwinter');
assert.ok(fimbulwinterEntry.relations.some((r) => r.targetId === 'niflheim' && r.type === 'influenced_by'), 'fimbulwinter should reference niflheim');

assert.equal(
  READY_ENTRIES.length + HIDDEN_ENTRIES.length + HOLD_ENTRIES.length,
  ENTRIES.length,
  'READY_ENTRIES + HIDDEN_ENTRIES + HOLD_ENTRIES must equal ENTRIES'
);
for (const e of ENTRIES) {
  const isHold = Boolean(e.hold);
  const isHiddenOnly = Boolean(e.hidden) && !isHold;
  const isVisible = !isHiddenOnly && !isHold;
  if (isHold) {
    assert.equal(Boolean(e.hidden), true, `Hold entry ${e.id} must also keep hidden: true as safety guard`);
  }
  assert.equal(VALID_ENTRY_IDS.has(e.id), isVisible, `VALID_ENTRY_IDS mismatch on ${e.id}`);
  assert.equal(filterEntries({}).some((x) => x.id === e.id), isVisible, `Visible filterEntries mismatch on ${e.id}`);
  assert.equal(filterEntries({ hiddenMode: 'only' }).some((x) => x.id === e.id), isHiddenOnly, `Hidden filterEntries mismatch on ${e.id}`);
  assert.equal(filterEntries({ hiddenMode: 'hold' }).some((x) => x.id === e.id), isHold, `Hold filterEntries mismatch on ${e.id}`);
}
assert.equal(ENTRY_MAP.get('changgwi')?.blue?.image, null, 'changgwi without verified historical illustration must keep blue.image empty');
assert.equal(ENTRY_MAP.get('churel')?.blue?.image, null, 'churel without verified historical illustration must keep blue.image empty');
assert.equal(ENTRY_MAP.get('mapinguari')?.blue?.image, null, 'mapinguari without verified historical illustration must keep blue.image empty');
assert.ok(ENTRY_MAP.get('tezcatlipoca').relations.some((r) => r.targetId === 'smoking-mirror' && r.type === 'origin'));
assert.ok(ENTRY_MAP.get('hydra').relations.some((r) => r.targetId === 'typhon' && r.type === 'derived_from'));
assert.ok(ENTRY_MAP.get('osiris').relations.some((r) => r.targetId === 'duat' && r.type === 'origin'));
assert.ok(ENTRY_MAP.get('surtr').relations.some((r) => r.targetId === 'fimbulwinter' && r.type === 'influenced_by'));
assert.ok(ENTRY_MAP.get('tamatebako').relations.some((r) => r.targetId === 'pandoras-box' && r.type === 'similar_to'));
assert.ok(ENTRY_MAP.get('yomotsu-hirasaka').relations.some((r) => r.targetId === 'amaterasu' && r.type === 'influenced_by'));
assert.ok(ENTRY_MAP.get('lake-avernus').relations.some((r) => r.targetId === 'cerberus' && r.type === 'influenced_by'));
assert.ok(ENTRY_MAP.get('tyrfing').relations.some((r) => r.targetId === 'andvaranaut' && r.type === 'influenced_by'));
assert.equal(ENTRY_MAP.get('bai-ze')?.traditions?.length, 2, 'bai-ze should preserve both 중국 and 일본 cultural traditions');
for (const q of ['하쿠타쿠', 'Hakutaku', '백택도']) {
  assert.ok(filterEntries({ query: q, hiddenMode: 'all' }).some((e) => e.id === 'bai-ze'), `Alias search "${q}" must match bai-ze`);
}
for (const q of ['베르그트롤', 'Bergtroll']) {
  assert.ok(filterEntries({ query: q, hiddenMode: 'all' }).some((e) => e.id === 'troll'), `Alias search "${q}" must match troll`);
}
for (const q of ['강림도령', '명부사자']) {
  assert.ok(filterEntries({ query: q, hiddenMode: 'all' }).some((e) => e.id === 'jeoseung-saja'), `Alias search "${q}" must match jeoseung-saja`);
}
assert.ok(ENTRY_MAP.get('behemoth').relations.some((r) => r.targetId === 'leviathan' && r.type === 'influenced_by'));
assert.ok(ENTRY_MAP.get('chimera').relations.some((r) => r.targetId === 'typhon' && r.type === 'derived_from'));
assert.ok(ENTRY_MAP.get('chimera').relations.some((r) => r.targetId === 'hydra' && r.type === 'influenced_by'));
assert.ok(ENTRY_MAP.get('rusalka').relations.some((r) => r.targetId === 'leshy' && r.type === 'influenced_by'));

// Multi-keyword (space-separated AND) search verification
assert.ok(filterEntries({ query: '한국 여우', hiddenMode: 'all' }).some((e) => e.id === 'gumiho'), 'Multi-keyword search "한국 여우" must match gumiho');
assert.ok(filterEntries({ query: '그리스 메두사', hiddenMode: 'all' }).some((e) => e.id === 'medusa'), 'Multi-keyword search "그리스 메두사" must match medusa');
assert.ok(filterEntries({ query: '북유럽 늑대', hiddenMode: 'all' }).some((e) => e.id === 'fenrir'), 'Multi-keyword search "북유럽 늑대" must match fenrir');

// Verify settings contract (dark theme lock, fontSize normal/large & blue theme-color #1b212b)
assert.equal(normalizeSettings({ theme: 'light' }).theme, 'dark');
assert.equal(normalizeSettings({ theme: 'system' }).theme, 'dark');
assert.deepEqual(normalizeSettings({ fontSize: 'md' }).fontSize, 'normal');
assert.deepEqual(normalizeSettings({ fontSize: 'lg' }).fontSize, 'large');
let lastThemeColor = '';
const fakeDoc = {
  documentElement: { dataset: {} },
  querySelector: () => ({ setAttribute: (_k, v) => { lastThemeColor = v; } })
};
const eff = applySettingsToDocument({ pillMode: 'blue', theme: 'light', fontSize: 'large', animations: false }, fakeDoc);
assert.equal(eff, 'dark');
assert.equal(lastThemeColor, '#1b212b');
assert.equal(fakeDoc.documentElement.dataset.fontsize, 'large');
assert.equal(fakeDoc.documentElement.dataset.animations, 'off');

// Verify LF-normalized ?v= asset version hashes are fresh
const lfDigest = (rel) => {
  const norm = fs.readFileSync(path.join(ROOT_DIR, 'dist', rel), 'utf8').replace(/\r\n/g, '\n');
  return createHash('sha256').update(norm, 'utf8').digest('hex').slice(0, 12);
};
const indexHtml = fs.readFileSync(path.join(ROOT_DIR, 'dist', 'index.html'), 'utf8');
assert.ok(indexHtml.includes(`src="app.js?v=${lfDigest('app.js')}"`), 'Stale app.js ?v= hash in dist/index.html — run `npm run version-assets`');
assert.ok(indexHtml.includes(`href="style.css?v=${lfDigest('style.css')}"`), 'Stale style.css ?v= hash in dist/index.html — run `npm run version-assets`');
const appJs = fs.readFileSync(path.join(ROOT_DIR, 'dist', 'app.js'), 'utf8');
for (const dep of ['entries.js', 'plate-dims.js', 'icons.js', 'native.js', 'settings.js', 'backup.js']) {
  assert.ok(appJs.includes(`from './${dep}?v=${lfDigest(dep)}'`), `Stale ${dep} ?v= hash in dist/app.js — run \`npm run version-assets\``);
}

console.log(`PASS: ${READY_ENTRIES.length} entries, ${UNIFIED_TAGS.length} unified tags, media dims, filters, and settings contract`);
