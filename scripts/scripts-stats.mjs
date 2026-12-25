import { loadSourceEntries } from '../data/load-entries.mjs';
import {
  CULTURE_TAGS, TYPE_TAGS, TRAIT_TAGS, UNIFIED_TAGS,
  REGIONS, CASE_TYPES
} from '../data/schema.mjs';

const ENTRIES = loadSourceEntries();
const READY_ENTRIES = ENTRIES.filter((e) => e.ready && !e.hidden);
const HIDDEN_ENTRIES = ENTRIES.filter((e) => e.hidden);

const readyFalse = ENTRIES.filter((e) => !e.ready);
console.log('=== ARCHIVE 0 LIVE STATS ===');
console.log(`Total: ${ENTRIES.length} | Visible(ready && !hidden): ${READY_ENTRIES.length} | Hidden: ${HIDDEN_ENTRIES.length} | ready=false: ${readyFalse.length}`);
console.log(`Tags: ${UNIFIED_TAGS.length} (culture ${CULTURE_TAGS.length} + type ${TYPE_TAGS.length} + trait ${TRAIT_TAGS.length}) | Regions: ${REGIONS.length} | Case types: ${CASE_TYPES.length}`);

console.log('\n[Case Types]');
for (const c of CASE_TYPES) {
  const pub = READY_ENTRIES.filter((e) => e.caseType === c.id).length;
  const hid = HIDDEN_ENTRIES.filter((e) => e.caseType === c.id).length;
  console.log(`  ${c.id.padEnd(11)} pub ${String(pub).padStart(3)} / hid ${String(hid).padStart(2)} (total ${pub + hid})`);
}

console.log('\n[Regions]');
for (const r of REGIONS) {
  if (r.id === 'all') continue;
  const pub = READY_ENTRIES.filter((e) => e.region === r.id).length;
  const hid = HIDDEN_ENTRIES.filter((e) => e.region === r.id).length;
  console.log(`  ${r.id.padEnd(15)} ${r.label.padEnd(6)} pub ${String(pub).padStart(3)} / hid ${String(hid).padStart(2)}`);
}

const tagFreq = new Map();
const tagLenDist = {};
for (const e of ENTRIES) {
  tagLenDist[e.tags.length] = (tagLenDist[e.tags.length] || 0) + 1;
  for (const t of e.tags) tagFreq.set(t, (tagFreq.get(t) || 0) + 1);
}
console.log('\n[Tag Counts per Entry]', tagLenDist);
const over5 = ENTRIES.filter((e) => e.tags.length >= 5).map((e) => `${e.id}(${e.tags.join(',')})`);
console.log(`  5+ tags (${over5.length}): ${over5.join(' | ') || 'none'}`);

console.log('\n[Type / Trait Tag Usage]');
console.log('  ' + [...TYPE_TAGS, ...TRAIT_TAGS].map((t) => `${t}:${tagFreq.get(t) || 0}`).join('  '));

const badRefRe = /namu\.wiki|나무위키|fandom\.com|reddit\.com|tistory|naver\.com/i;
const badRefs = ENTRIES
  .map((e) => ({ id: e.id, hidden: Boolean(e.hidden), count: (e.blue?.refs || []).filter((r) => badRefRe.test(`${r.label} ${r.url}`)).length }))
  .filter((x) => x.count > 0);
console.log(`\n[Community / Auxiliary Refs] ${badRefs.length} entries`);
if (badRefs.length) {
  console.log('  ' + badRefs.map((x) => `${x.id}${x.hidden ? '(hidden)' : ''}:${x.count}`).join(', '));
}

const pubEpiOver = READY_ENTRIES.filter((e) => (e.red?.epigraph || '').trim().length > 32);
const hidEpiOver = HIDDEN_ENTRIES.filter((e) => (e.red?.epigraph || '').trim().length > 32);
console.log(`\n[RED Epigraph > 32 chars] pub ${pubEpiOver.length} / hid ${hidEpiOver.length}`);
if (pubEpiOver.length) {
  console.log('  pub: ' + pubEpiOver.map((e) => `${e.id}(${e.red.epigraph.trim().length})`).join(', '));
}

const pubParaOut = READY_ENTRIES.filter((e) => {
  const len = (e.red?.paragraphs || []).join('').length;
  return len < 120 || len > 210;
});
const hidParaOut = HIDDEN_ENTRIES.filter((e) => {
  const len = (e.red?.paragraphs || []).join('').length;
  return len < 120 || len > 210;
});
console.log(`[RED Paragraphs outside 120-210 chars] pub ${pubParaOut.length} / hid ${hidParaOut.length}`);

const artifactDrone = ENTRIES.filter((e) => e.caseType === 'artifact' && /드론|drone/i.test(`${e.red?.epigraph || ''} ${(e.red?.paragraphs || []).join(' ')}`));
console.log(`[Artifacts mentioning 드론] ${artifactDrone.length}: ${artifactDrone.map((e) => `${e.id}${e.hidden ? '(hidden)' : ''}`).join(', ') || 'none'}`);
