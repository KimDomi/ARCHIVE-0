import {
  DATA_VERSION, ENTRIES, READY_ENTRIES, HIDDEN_ENTRIES, HOLD_ENTRIES, ENTRY_MAP, VALID_ENTRY_IDS, ALL_ENTRY_IDS, LEGACY_ENTRY_ID_MAP,
  REGIONS, REGION_CULTURES, CULTURE_DISPLAY_LABELS, LEGACY_REGION_MAP,
  TYPE_TAGS, TRAIT_TAGS, CASE_TYPES, RELATION_TYPES, CERTAINTY_LEVELS, filterEntries,
  mergeEntryDetail, setBodySearchIndex, hasBodySearchIndex
} from './entries.js?v=f96585305c66';
import { PLATE_DIMS, PLATE_VERSIONS } from './plate-dims.js?v=93164ddf1280';
import { icon } from './icons.js?v=297f950fa0d3';
import { applySettingsToDocument, loadSettings, saveSettings } from './settings.js?v=1fffd5f04005';
import { STORAGE_KEY, createBackupPayload, normalizeState, parseBackupPayload } from './backup.js?v=f7fe9fb95f6d';
import {
  exportNativeBackup, installNativeNavigation, requestScreenLock,
  screenLockAvailable, storageNotice
} from './native.js?v=882d3bd80c3a';

// Lazy per-entry detail & body search index loaders
const detailPromises = new Map();
const detailLoadFailed = new Set();
let bodySearchPromise = null;

function ensureEntryDetail(id) {
  const entry = ENTRY_MAP.get(id);
  if (!entry) return Promise.resolve(null);
  if (entry.detailLoaded) return Promise.resolve(entry);
  if (detailPromises.has(id)) return detailPromises.get(id);
  detailLoadFailed.delete(id);
  const url = `./data/entries/${encodeURIComponent(id)}.json?v=${encodeURIComponent(DATA_VERSION)}`;
  const p = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((detail) => mergeEntryDetail(id, detail))
    .catch(() => {
      detailLoadFailed.add(id);
      return null;
    })
    .finally(() => {
      detailPromises.delete(id);
    });
  detailPromises.set(id, p);
  return p;
}

function prefetchEntryDetail(id) {
  const entry = ENTRY_MAP.get(id);
  if (!entry || entry.detailLoaded || detailPromises.has(id)) return;
  ensureEntryDetail(id);
}

function ensureBodySearchIndex() {
  if (hasBodySearchIndex()) return Promise.resolve(true);
  if (bodySearchPromise) return bodySearchPromise;
  const url = `./data/search-body.json?v=${encodeURIComponent(DATA_VERSION)}`;
  bodySearchPromise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      setBodySearchIndex(data);
      return true;
    })
    .catch(() => false)
    .finally(() => {
      bodySearchPromise = null;
    });
  return bodySearchPromise;
}

// Image preloading, dimensions & progressive loading state
const preloadedImages = new Set();
const loadedImageSrcs = new Set();

function getMediaUrl(src) {
  if (!src) return '';
  const ver = PLATE_VERSIONS[src];
  return ver ? `${src}?v=${encodeURIComponent(ver)}` : src;
}

function getThumbSrc(entry, mode) {
  const thumb = `media/thumbs/${entry.id}-${mode}.webp`;
  return PLATE_DIMS[thumb] ? thumb : (mode === 'red' ? entry.red?.image : entry.blue?.image);
}

function getImgDimAttrs(src) {
  const dims = src ? PLATE_DIMS[src] : null;
  return Array.isArray(dims) && dims[0] > 0 && dims[1] > 0 ? ` width="${dims[0]}" height="${dims[1]}"` : '';
}

function getPlateArValue(src) {
  const dims = src ? PLATE_DIMS[src] : null;
  return Array.isArray(dims) && dims[0] > 0 && dims[1] > 0
    ? (dims[0] / dims[1]).toFixed(4)
    : '';
}

function getPlateArStyle(src) {
  const ar = getPlateArValue(src);
  return ar ? ` style="--plate-ar:${ar}"` : '';
}

function getBlueStageArValue(plates) {
  if (!Array.isArray(plates) || !plates.length) return '';
  if (plates.length === 1) return getPlateArValue(plates[0].image);
  let minAr = Infinity;
  for (const p of plates) {
    const dims = p?.image ? PLATE_DIMS[p.image] : null;
    if (Array.isArray(dims) && dims[0] > 0 && dims[1] > 0) {
      const ar = dims[0] / dims[1];
      if (ar < minAr) minAr = ar;
    }
  }
  if (!Number.isFinite(minAr)) return '';
  return Math.max(1.0, minAr).toFixed(4);
}

function getBlueStageArStyle(plates) {
  const ar = getBlueStageArValue(plates);
  return ar ? ` style="--plate-ar:${ar}"` : '';
}

function getBluePlates(entry) {
  if (!entry?.blue?.image) return [];
  const plates = [{ image: entry.blue.image, caption: entry.blue.caption || '' }];
  if (Array.isArray(entry.blue.extraImages)) {
    for (const ex of entry.blue.extraImages) {
      if (ex?.image) plates.push({ image: ex.image, caption: ex.caption || '' });
    }
  }
  return plates;
}

function getActiveBluePlateIdx(entry) {
  const plates = getBluePlates(entry);
  if (!plates.length) return 0;
  const raw = activeBluePlateIdx.get(entry.id) || 0;
  return Math.max(0, Math.min(plates.length - 1, raw));
}

function renderBluePlateSwitcherHtml(entryId, count, activeIdx) {
  if (count <= 1) return '';
  const safeId = escapeHtml(entryId);
  const tabs = Array.from({ length: count }, (_, idx) => {
    const label = String(idx + 1).padStart(2, '0');
    const isActive = idx === activeIdx;
    return `<button type="button" role="tab" class="blue-plate-tab${isActive ? ' is-active' : ''}" data-action="select-blue-plate" data-entry-id="${safeId}" data-idx="${idx}" aria-selected="${isActive ? 'true' : 'false'}" aria-label="도판 ${label} 보기">${label}</button>`;
  }).join('');
  return `<div class="blue-plate-switcher" role="tablist" aria-label="블루 도판 전환">${tabs}</div>`;
}

function markImageLoaded(img) {
  const src = img?.dataset?.trackSrc || img?.getAttribute?.('src');
  if (!src) return;
  loadedImageSrcs.add(src);
  const holder = img.closest?.('[data-img-loading], [data-img-error]');
  if (holder) {
    holder.removeAttribute('data-img-loading');
    holder.removeAttribute('data-img-error');
  }
}

function handleImageError(img) {
  if (!img) return;
  const origSrc = img.dataset?.trackSrc || img.getAttribute?.('src');
  if (origSrc && !img.dataset.imgRetried && !origSrc.startsWith('data:')) {
    img.dataset.imgRetried = '1';
    const url = getMediaUrl(origSrc);
    const sep = url.includes('?') ? '&' : '?';
    img.src = `${url}${sep}retry=1`;
    return;
  }
  const holder = img.closest?.('.red-hero-wrap, .archival-plate, .plate-tile-img-btn, [data-img-loading]');
  if (holder) {
    holder.removeAttribute('data-img-loading');
    holder.setAttribute('data-img-error', '1');
  }
}

function syncLoadedImages() {
  if (typeof document === 'undefined') return;
  const checkReady = () => {
    document.querySelectorAll('[data-img-loading] img[data-track-src]').forEach((img) => {
      if (img.complete && img.naturalWidth > 0) markImageLoaded(img);
    });
  };
  checkReady();
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(checkReady);
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('load', (event) => {
    const img = event?.target;
    if (img?.tagName !== 'IMG' || !img.dataset?.trackSrc) return;
    markImageLoaded(img);
  }, true);
  document.addEventListener('error', (event) => {
    const img = event?.target;
    if (img?.tagName === 'IMG' && img.dataset?.trackSrc) {
      handleImageError(img);
    }
  }, true);
}

function preloadImage(src) {
  if (!src || typeof Image === 'undefined' || preloadedImages.has(src)) return;
  preloadedImages.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.onload = () => {
    loadedImageSrcs.add(src);
    syncLoadedImages();
  };
  img.src = getMediaUrl(src);
  if (img.complete && img.naturalWidth > 0) {
    loadedImageSrcs.add(src);
  }
}

function preloadImageAsync(src) {
  if (!src || typeof Image === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      loadedImageSrcs.add(src);
      preloadedImages.add(src);
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = getMediaUrl(src);
    if (img.complete && img.naturalWidth > 0) {
      loadedImageSrcs.add(src);
      preloadedImages.add(src);
      resolve(img);
    }
  });
}

let idlePrefetchHandle = 0;
let idlePrefetchUsesRic = false;

function cancelIdlePrefetch() {
  if (!idlePrefetchHandle) return;
  if (idlePrefetchUsesRic && typeof cancelIdleCallback === 'function') {
    cancelIdleCallback(idlePrefetchHandle);
  } else {
    clearTimeout(idlePrefetchHandle);
  }
  idlePrefetchHandle = 0;
  idlePrefetchUsesRic = false;
}

function scheduleIdlePrefetch(fn) {
  cancelIdlePrefetch();
  if (typeof requestIdleCallback === 'function') {
    idlePrefetchUsesRic = true;
    idlePrefetchHandle = requestIdleCallback(() => {
      idlePrefetchHandle = 0;
      idlePrefetchUsesRic = false;
      fn();
    }, { timeout: 600 });
  } else {
    idlePrefetchUsesRic = false;
    idlePrefetchHandle = setTimeout(() => {
      idlePrefetchHandle = 0;
      fn();
    }, 250);
  }
}

function isSaveDataEnabled() {
  return Boolean(globalThis.navigator?.connection?.saveData);
}

function preloadEntryPrimaryPlate(entry, primaryMode = settings.pillMode) {
  if (!entry || isSaveDataEnabled()) return;
  if (primaryMode === 'red') {
    preloadImage(entry.red?.image);
  } else {
    preloadImage(entry.blue?.image);
  }
}

function preloadAllEntryPlates(entry, primaryMode = settings.pillMode) {
  if (!entry || isSaveDataEnabled()) return;
  if (primaryMode === 'red') {
    preloadImage(entry.red?.image);
    preloadImage(entry.blue?.image);
  } else {
    preloadImage(entry.blue?.image);
    for (const tr of (entry.traditions || [])) {
      if (tr?.image) preloadImage(tr.image);
    }
    preloadImage(entry.red?.image);
  }
}

function prefetchEntryImages(entry, orderedList = null) {
  if (!entry) return;
  const targetId = entry.id;
  const mode = settings.pillMode;
  scheduleIdlePrefetch(() => {
    if (app.activeEntryId !== targetId) return;
    if (!isSaveDataEnabled()) {
      // Preload alternate pill plate for the current entry after hero has started
      preloadImage(mode === 'red' ? entry.blue?.image : entry.red?.image);
      if (mode === 'blue' && Array.isArray(entry.blue?.extraImages)) {
        for (const ex of entry.blue.extraImages) {
          if (ex?.image) preloadImage(ex.image);
        }
      }
    }
    if (app.activeTab === 'random') {
      if (randomHistoryIndex > 0) {
        const prevRand = ENTRY_MAP.get(randomHistory[randomHistoryIndex - 1]);
        if (isEntryAccessible(prevRand)) {
          preloadEntryPrimaryPlate(prevRand, mode);
          prefetchEntryDetail(prevRand.id);
        }
      }
      ensureQueuedRandomNext(targetId);
      return;
    }
    const ordered = Array.isArray(orderedList) ? orderedList : getOrderedReadyEntries(targetId);
    const idx = ordered.findIndex((e) => e.id === targetId);
    if (idx >= 0) {
      for (const offset of [1, -1]) {
        const adj = ordered[idx + offset];
        if (adj) {
          preloadEntryPrimaryPlate(adj, mode);
          prefetchEntryDetail(adj.id);
        }
      }
    }
  });
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeExternalUrl(url = '') {
  const trimmed = String(url || '').trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : '';
}

// Core DOM references
const mainEl = document.getElementById('main');
const modalEl = document.getElementById('modal');
const toastEl = document.getElementById('toast');
const backupFileEl = document.getElementById('backupfile');
const fabStackEl = document.getElementById('detail-fab-stack');
const btnFabList = document.getElementById('btn-fab-list');
const btnScrollTop = document.getElementById('btn-scroll-top');
const btnScrollBottom = document.getElementById('btn-scroll-bottom');

if (btnFabList) btnFabList.innerHTML = icon('back');
if (btnScrollTop) btnScrollTop.innerHTML = icon('scroll-top');
if (btnScrollBottom) btnScrollBottom.innerHTML = icon('scroll-bottom');

// App State (activeTab + activeEntryId + per-tab state)
let settings = loadSettings();
let userState = loadUserState();
let wakeLockHandle = null;

const DICT_VIEW_MODE_KEY = 'archive0-dict-view-v1';
const DICT_GRID_DENSITY_KEY = 'archive0-dict-density-v1';
function loadDictionaryViewMode() {
  try {
    return localStorage.getItem(DICT_VIEW_MODE_KEY) === 'list' ? 'list' : 'grid';
  } catch {
    return 'grid';
  }
}
function saveDictionaryViewMode(mode) {
  try { localStorage.setItem(DICT_VIEW_MODE_KEY, mode === 'grid' ? 'grid' : 'list'); } catch {}
}
function loadDictionaryGridDensity() {
  try {
    return localStorage.getItem(DICT_GRID_DENSITY_KEY) === 'compact' ? 'compact' : 'default';
  } catch {
    return 'default';
  }
}
function saveDictionaryGridDensity(density) {
  try { localStorage.setItem(DICT_GRID_DENSITY_KEY, density === 'compact' ? 'compact' : 'default'); } catch {}
}
const DICT_SORT_KEY = 'archive0-dict-sort-v1';
function loadDictionarySort() {
  try {
    const saved = localStorage.getItem(DICT_SORT_KEY);
    return saved === 'ko' || saved === 'seq' ? saved : 'en';
  } catch {
    return 'en';
  }
}
function saveDictionarySort(sort) {
  try { localStorage.setItem(DICT_SORT_KEY, sort === 'ko' || sort === 'seq' ? sort : 'en'); } catch {}
}

const MODE_HINT_SEEN_KEY = 'archive0-mode-hint-v1';
let modeHintSeen = loadModeHintSeen();
function loadModeHintSeen() {
  try {
    return localStorage.getItem(MODE_HINT_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}
function markModeHintSeen() {
  if (modeHintSeen) return;
  modeHintSeen = true;
  try { localStorage.setItem(MODE_HINT_SEEN_KEY, '1'); } catch {}
}
function shouldShowModeHint() {
  return !modeHintSeen && settings.pillMode === 'red';
}

const PAGE_HINT_SEEN_KEY = 'archive0-page-hint-v1';
let pageHintSeen = loadPageHintSeen();
function loadPageHintSeen() {
  try {
    return localStorage.getItem(PAGE_HINT_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}
function markPageHintSeen() {
  if (pageHintSeen) return;
  pageHintSeen = true;
  try { localStorage.setItem(PAGE_HINT_SEEN_KEY, '1'); } catch {}
}
function hasNextDetailPage(entryId, orderedList = null) {
  if (app.activeTab === 'random') {
    const pool = getRandomFilteredPool();
    return pool.length > 1 || (pool.length === 0 && READY_ENTRIES.length > 1);
  }
  const ordered = Array.isArray(orderedList) ? orderedList : getOrderedReadyEntries(entryId);
  const idx = ordered.findIndex((e) => e.id === entryId);
  return idx >= 0 && idx < ordered.length - 1;
}
function shouldShowPageHint(entryId, orderedList = null) {
  return !pageHintSeen && hasNextDetailPage(entryId, orderedList);
}
function resetTutorialHints() {
  modeHintSeen = false;
  pageHintSeen = false;
  try {
    localStorage.removeItem(MODE_HINT_SEEN_KEY);
    localStorage.removeItem(PAGE_HINT_SEEN_KEY);
  } catch {}
}

const DEV_MODE_KEY = 'archive0-dev-v1';
let devMode = loadDevMode();
let devTapCount = 0;
let devTapTimer = null;

function loadDevMode() {
  try {
    return localStorage.getItem(DEV_MODE_KEY) === '1';
  } catch {
    return false;
  }
}
function saveDevMode(on) {
  try {
    if (on) localStorage.setItem(DEV_MODE_KEY, '1');
    else localStorage.removeItem(DEV_MODE_KEY);
  } catch {}
}
function isNonPublicEntry(entry) {
  return Boolean(entry && (entry.hidden || entry.hold));
}
function getEntryVisibilityGroup(entry) {
  if (entry?.hold) return 'hold';
  if (entry?.hidden) return 'hidden';
  return 'visible';
}
function getNonPublicBadgeLabel(entry) {
  if (entry?.hold) return '보류';
  if (entry?.hidden) return '숨김';
  return '';
}
function getSourcePoolForStatus(readStatus) {
  if (devMode && readStatus === 'hold') return HOLD_ENTRIES;
  if (devMode && readStatus === 'hidden') return HIDDEN_ENTRIES;
  return READY_ENTRIES;
}
function getHiddenModeForStatus(readStatus) {
  if (devMode && readStatus === 'hold') return 'hold';
  if (devMode && readStatus === 'hidden') return 'only';
  return 'visible';
}
function isDevOnlyStatus(status) {
  return status === 'hidden' || status === 'hold';
}
function isEntryAccessible(entry) {
  return Boolean(entry && entry.ready && (!isNonPublicEntry(entry) || devMode));
}
function setDevMode(next) {
  devMode = Boolean(next);
  saveDevMode(devMode);
  if (!devMode) {
    if (isDevOnlyStatus(app.readStatus)) app.readStatus = 'all';
    if (isDevOnlyStatus(randomFilter.readStatus)) {
      randomFilter.readStatus = 'all';
      saveRandomFilter();
    }
    const cur = ENTRY_MAP.get(app.activeEntryId);
    if (isNonPublicEntry(cur)) {
      app.activeEntryId = null;
      if (app.activeTab === 'random') app.activeTab = 'index';
    }
    if (tabEntryIds.index && isNonPublicEntry(ENTRY_MAP.get(tabEntryIds.index))) {
      tabEntryIds.index = null;
    }
    if (tabOpenedEntryIds.index && isNonPublicEntry(ENTRY_MAP.get(tabOpenedEntryIds.index))) {
      tabOpenedEntryIds.index = null;
      tabOpenedEntryContext.index = null;
    }
    randomHistory = randomHistory.filter((id) => !isNonPublicEntry(ENTRY_MAP.get(id)));
    randomHistoryIndex = Math.min(randomHistoryIndex, randomHistory.length - 1);
    queuedRandomNextId = null;
    if (isNonPublicEntry(ENTRY_MAP.get(app.currentId))) {
      app.currentId = READY_ENTRIES[0]?.id || 'zeus';
    }
  }
}

const INITIAL_ENTRY_ID = READY_ENTRIES[0]?.id || 'zeus';
const GALLERY_PAGE_SIZE = 72;
const SEARCH_SCOPE_LABELS = { all: '전체', title: '표제어', body: '본문' };
const SEARCH_SCOPE_PLACEHOLDERS = { all: '검색', title: '이름 검색', body: '내용 검색' };
const app = {
  activeTab: 'random',        // 'index' | 'random' | 'settings'
  activeEntryId: null,
  currentId: INITIAL_ENTRY_ID,
  region: 'all',
  culture: 'all',
  caseType: 'all',
  readStatus: 'all',          // 'all' | 'bookmarked' | 'unread' | 'read'
  tags: [],
  query: '',
  searchScope: 'all',         // 'all' | 'title' | 'body'
  sort: loadDictionarySort(), // 'en' | 'ko' | 'seq'
  galleryPage: 1
};

let dictionaryViewMode = loadDictionaryViewMode();
let dictionaryGridDensity = loadDictionaryGridDensity();
let displayMenuOpen = false;
let searchScopeMenuOpen = false;
let searchDebounceTimer = 0;

const tabEntryIds = {
  index: null
};
const activeBluePlateIdx = new Map();
const tabOpenedEntryIds = {
  index: null
};
const tabOpenedEntryContext = {
  index: null
};

const tabScrollY = {
  index: 0,
  settings: 0
};
const savedPillScrolls = {
  indexFilter: 0
};

const RANDOM_FILTER_KEY = 'archive0-random-filter-v1';
const VALID_RANDOM_STATUSES = new Set(['all', 'unread', 'read', 'bookmarked', 'hidden', 'hold']);

const VALID_FILTER_TAGS = new Set([...TYPE_TAGS, ...TRAIT_TAGS]);

function normalizeFilterTags(rawTags, rawTag) {
  const src = Array.isArray(rawTags)
    ? rawTags
    : (typeof rawTag === 'string' && rawTag !== 'all' ? [rawTag] : []);
  const out = [];
  const seen = new Set();
  for (const item of src) {
    if (typeof item !== 'string' || !VALID_FILTER_TAGS.has(item) || seen.has(item)) continue;
    seen.add(item);
    out.push(item);
  }
  return out;
}

function toggleFilterTag(currentTags, nextTag) {
  if (!nextTag || nextTag === 'all') return [];
  const list = Array.isArray(currentTags) ? currentTags : [];
  if (list.includes(nextTag)) return list.filter((t) => t !== nextTag);
  return [...list, nextTag];
}

const CULTURE_TO_REGION = new Map();
for (const [regionId, cultures] of Object.entries(REGION_CULTURES)) {
  for (const culture of cultures) {
    if (!CULTURE_TO_REGION.has(culture)) CULTURE_TO_REGION.set(culture, regionId);
  }
}

function getCultureDisplayLabel(culture) {
  return CULTURE_DISPLAY_LABELS[culture] || culture;
}

function getRegionSubCultures(regionId, source = null) {
  const list = REGION_CULTURES[regionId];
  if (!Array.isArray(list) || list.length <= 1) return [];
  if (!Array.isArray(source)) return list;
  return list.filter((c) => source.some((e) => (e.tags || []).includes(c)));
}

function matchesRegionAndCulture(entry, regionId, culture) {
  const tags = entry?.tags || [];
  if (regionId && regionId !== 'all') {
    const regionCultures = REGION_CULTURES[regionId];
    const inRegion = entry?.region === regionId
      || (Array.isArray(regionCultures) && regionCultures.some((c) => tags.includes(c)));
    if (!inRegion) return false;
  }
  if (culture && culture !== 'all' && !tags.includes(culture)) return false;
  return true;
}

function normalizeRandomFilter(raw) {
  const status = VALID_RANDOM_STATUSES.has(raw?.readStatus) ? raw.readStatus : 'all';
  const readStatus = isDevOnlyStatus(status) && !devMode ? 'all' : status;
  const oldRegion = typeof raw?.region === 'string' ? raw.region : '';
  const mappedRegion = LEGACY_REGION_MAP[oldRegion] || oldRegion;
  const region = mappedRegion && REGIONS.some((r) => r.id === mappedRegion) ? mappedRegion : 'all';
  const legacyCultureMap = {
    'south-asia': '인도',
    'southeast-asia': '동남아',
    'greco-roman': '그리스',
    nordic: '북유럽',
    egypt: '이집트'
  };
  const candidateCulture = typeof raw?.culture === 'string' && raw.culture !== 'all'
    ? raw.culture
    : (legacyCultureMap[oldRegion] || 'all');
  const allowedCultures = REGION_CULTURES[region] || [];
  const culture = allowedCultures.length > 1 && allowedCultures.includes(candidateCulture) ? candidateCulture : 'all';
  const caseType = raw?.caseType && CASE_TYPES.some((c) => c.id === raw.caseType) ? raw.caseType : 'all';
  const tags = normalizeFilterTags(raw?.tags, raw?.tag);
  return { readStatus, region, culture, caseType, tags };
}

function loadRandomFilter() {
  try {
    const raw = localStorage.getItem(RANDOM_FILTER_KEY);
    return normalizeRandomFilter(raw ? JSON.parse(raw) : null);
  } catch {
    return { readStatus: 'all', region: 'all', culture: 'all', caseType: 'all', tags: [] };
  }
}

function saveRandomFilter() {
  try {
    localStorage.setItem(RANDOM_FILTER_KEY, JSON.stringify({
      readStatus: randomFilter.readStatus,
      region: randomFilter.region,
      culture: randomFilter.culture,
      caseType: randomFilter.caseType,
      tags: randomFilter.tags
    }));
  } catch {}
}

const randomFilter = loadRandomFilter();
let randomHistory = [];
let randomHistoryIndex = -1;
let queuedRandomNextId = null;

const RANDOM_DECK_KEY = 'archive0-random-deck-v1';
const RANDOM_RECENT_MAX = 80;

function getRandomFilterKey() {
  const tagKey = [...(randomFilter.tags || [])].sort().join(',');
  return `${randomFilter.readStatus}|${randomFilter.region}|${randomFilter.culture}|${randomFilter.caseType}|${tagKey}|${devMode ? 1 : 0}`;
}

function sanitizeRandomIdList(list, maxLen = Infinity) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const rawId of list) {
    const trimmed = typeof rawId === 'string' ? rawId.trim() : '';
    const resolved = trimmed ? (LEGACY_ENTRY_ID_MAP[trimmed] || trimmed) : '';
    if (!resolved || seen.has(resolved) || !ENTRY_MAP.has(resolved)) continue;
    seen.add(resolved);
    out.push(resolved);
  }
  return out.length > maxLen ? out.slice(out.length - maxLen) : out;
}

function loadRandomDeckState() {
  try {
    const raw = localStorage.getItem(RANDOM_DECK_KEY);
    if (!raw) return { filterKey: '', deck: [], recent: [] };
    const parsed = JSON.parse(raw);
    return {
      filterKey: typeof parsed?.filterKey === 'string' ? parsed.filterKey : '',
      deck: sanitizeRandomIdList(parsed?.deck),
      recent: sanitizeRandomIdList(parsed?.recent, RANDOM_RECENT_MAX)
    };
  } catch {
    return { filterKey: '', deck: [], recent: [] };
  }
}

let randomDeckState = loadRandomDeckState();

function saveRandomDeckState() {
  try {
    localStorage.setItem(RANDOM_DECK_KEY, JSON.stringify({
      filterKey: randomDeckState.filterKey,
      deck: randomDeckState.deck,
      recent: randomDeckState.recent
    }));
  } catch {}
}

function resetRandomDeck() {
  randomDeckState = { filterKey: '', deck: [], recent: [] };
  queuedRandomNextId = null;
  try { localStorage.removeItem(RANDOM_DECK_KEY); } catch {}
}

function shuffleIds(ids) {
  const arr = [...ids];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function recordRandomExposure(entryId) {
  if (!entryId) return;
  const deckIdx = randomDeckState.deck.indexOf(entryId);
  if (deckIdx >= 0) randomDeckState.deck.splice(deckIdx, 1);
  const recentIdx = randomDeckState.recent.indexOf(entryId);
  if (recentIdx >= 0) randomDeckState.recent.splice(recentIdx, 1);
  randomDeckState.recent.push(entryId);
  if (randomDeckState.recent.length > RANDOM_RECENT_MAX) {
    randomDeckState.recent = randomDeckState.recent.slice(randomDeckState.recent.length - RANDOM_RECENT_MAX);
  }
  saveRandomDeckState();
}

function syncRandomDeckForPool(pool, excludeId = null) {
  const filterKey = getRandomFilterKey();
  const poolIds = pool.map((e) => e.id);
  const poolSet = new Set(poolIds);
  let dirty = false;

  if (randomDeckState.filterKey !== filterKey) {
    randomDeckState.filterKey = filterKey;
    randomDeckState.deck = [];
    dirty = true;
  } else {
    const prevLen = randomDeckState.deck.length;
    const seen = new Set();
    randomDeckState.deck = randomDeckState.deck.filter((id) => {
      if (!poolSet.has(id) || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
    if (randomDeckState.deck.length !== prevLen) dirty = true;
  }

  const hasUsable = randomDeckState.deck.some((id) => id !== excludeId || poolIds.length === 1);
  if (!hasUsable && poolIds.length) {
    const cooldownCap = Math.min(randomDeckState.recent.length, Math.max(1, Math.floor(poolIds.length * 0.45)));
    const cooldownSet = new Set(cooldownCap > 0 ? randomDeckState.recent.slice(-cooldownCap) : []);
    const fresh = shuffleIds(poolIds.filter((id) => id !== excludeId && !cooldownSet.has(id)));
    const cooled = shuffleIds(poolIds.filter((id) => id !== excludeId && cooldownSet.has(id)));
    const nextDeck = [...fresh, ...cooled];
    if (excludeId && poolSet.has(excludeId) && !nextDeck.includes(excludeId)) {
      nextDeck.push(excludeId);
    }
    randomDeckState.deck = nextDeck;
    dirty = true;
  }

  if (dirty) saveRandomDeckState();
}

function peekNextFromRandomDeck(pool, excludeId = null) {
  if (!pool.length) return null;
  syncRandomDeckForPool(pool, excludeId);
  const targetId = randomDeckState.deck.find((id) => id !== excludeId || pool.length === 1) || randomDeckState.deck[0];
  return targetId ? (ENTRY_MAP.get(targetId) || null) : null;
}

function consumeNextRandomEntry(pool, excludeId = null) {
  if (!pool.length) return null;
  syncRandomDeckForPool(pool, excludeId);
  let idx = randomDeckState.deck.findIndex((id) => id !== excludeId || pool.length === 1);
  if (idx < 0) idx = 0;
  const pickedId = randomDeckState.deck[idx];
  if (!pickedId) return null;
  randomDeckState.deck.splice(idx, 1);
  recordRandomExposure(pickedId);
  return ENTRY_MAP.get(pickedId) || null;
}

function ensureQueuedRandomNext(excludeId = app.currentId) {
  const pool = getRandomFilteredPool();
  if (!pool.length) {
    queuedRandomNextId = null;
    return null;
  }
  const picked = peekNextFromRandomDeck(pool, excludeId);
  queuedRandomNextId = picked ? picked.id : null;
  if (picked) {
    preloadEntryPrimaryPlate(picked);
    prefetchEntryDetail(picked.id);
  }
  return picked;
}

function loadUserState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return normalizeState(raw ? JSON.parse(raw) : null, ALL_ENTRY_IDS, LEGACY_ENTRY_ID_MAP);
  } catch {
    return { bookmarks: [], readIds: [] };
  }
}

function saveUserState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(userState)); } catch {}
}

// WakeLock scoped strictly to detail / modal / random
async function syncWakeLock() {
  const isVisible = typeof document === 'undefined' || document.visibilityState !== 'hidden';
  const shouldKeepAwake = isVisible && settings.keepAwake && (Boolean(app.activeEntryId) || Boolean(modalEl?.open) || app.activeTab === 'random');
  if (!shouldKeepAwake) {
    if (wakeLockHandle) {
      try { await wakeLockHandle.release?.(); } catch {}
      wakeLockHandle = null;
    }
    return;
  }
  if (wakeLockHandle?.released) {
    wakeLockHandle = null;
  }
  if (!wakeLockHandle && screenLockAvailable()) {
    try {
      const handle = await requestScreenLock();
      wakeLockHandle = handle;
      handle?.addEventListener?.('release', () => {
        if (wakeLockHandle === handle) wakeLockHandle = null;
      });
    } catch {
      wakeLockHandle = null;
    }
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      syncWakeLock();
    }
    syncSurveillanceInterval();
  });
}

// Toast
let toastTimer = null;
function showToast(msg) {
  if (!toastEl || !msg) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

// 180ms GPU-composited VHS static & tracking transition
function shouldAnimate() {
  if (!settings.animations) return false;
  if (typeof globalThis.matchMedia === 'function'
    && globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  return true;
}

let vhsTimer = null;
let vhsRaf = 0;
function triggerVhsTransition() {
  if (!shouldAnimate()) return;
  const ov = document.getElementById('vhs-overlay');
  if (!ov) return;
  ov.classList.remove('active');
  if (vhsRaf) cancelAnimationFrame(vhsRaf);
  clearTimeout(vhsTimer);
  vhsRaf = requestAnimationFrame(() => {
    vhsRaf = 0;
    ov.classList.add('active');
    vhsTimer = setTimeout(() => ov.classList.remove('active'), 240);
  });
}

let pendingDetailEnterDir = null;
let detailEnterTimer = 0;

// Smooth theme crossfade & segmented FLIP slide
let themeSwitchTimer = 0;
function beginThemeTransition() {
  if (!shouldAnimate()) return () => {};
  const root = document.documentElement;
  if (themeSwitchTimer) { clearTimeout(themeSwitchTimer); themeSwitchTimer = 0; }
  root.classList.add('is-theme-switching');
  return () => {
    themeSwitchTimer = setTimeout(() => {
      themeSwitchTimer = 0;
      root.classList.remove('is-theme-switching');
    }, 280);
  };
}

function captureSegmentedSnapshot(container, groupName) {
  if (!shouldAnimate() || !container) return null;
  const seg = container.querySelector(`.segmented[data-segmented="${groupName}"]`);
  const activeBtn = seg?.querySelector('button.active');
  if (!seg || !activeBtn) return null;
  const segRect = seg.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  if (!btnRect.width || !btnRect.height) return null;
  return {
    groupName,
    left: btnRect.left - segRect.left,
    top: btnRect.top - segRect.top,
    width: btnRect.width,
    height: btnRect.height
  };
}

function runSegmentedSlideAnimation(container, snap) {
  if (!snap || !shouldAnimate() || !container) return;
  const seg = container.querySelector(`.segmented[data-segmented="${snap.groupName}"]`);
  const activeBtn = seg?.querySelector('button.active');
  if (!seg || !activeBtn) return;
  const segRect = seg.getBoundingClientRect();
  const toRect = activeBtn.getBoundingClientRect();
  const toLeft = toRect.left - segRect.left;
  const toTop = toRect.top - segRect.top;
  if (Math.abs(toLeft - snap.left) < 1 && Math.abs(toRect.width - snap.width) < 1) return;

  seg.querySelectorAll('.segmented-slide-pill').forEach((p) => p.remove());
  const pill = document.createElement('span');
  pill.className = 'segmented-slide-pill';
  pill.setAttribute('aria-hidden', 'true');
  pill.style.setProperty('--seg-from-x', `${snap.left.toFixed(1)}px`);
  pill.style.setProperty('--seg-from-y', `${snap.top.toFixed(1)}px`);
  pill.style.setProperty('--seg-from-w', `${snap.width.toFixed(1)}px`);
  pill.style.setProperty('--seg-from-h', `${snap.height.toFixed(1)}px`);
  pill.style.setProperty('--seg-to-x', `${toLeft.toFixed(1)}px`);
  pill.style.setProperty('--seg-to-y', `${toTop.toFixed(1)}px`);
  pill.style.setProperty('--seg-to-w', `${toRect.width.toFixed(1)}px`);
  pill.style.setProperty('--seg-to-h', `${toRect.height.toFixed(1)}px`);

  seg.classList.add('is-sliding');
  seg.appendChild(pill);
  let cleaned = false;
  const finish = () => {
    if (cleaned) return;
    cleaned = true;
    pill.remove();
    seg.classList.remove('is-sliding');
  };
  pill.addEventListener('animationend', finish, { once: true });
  setTimeout(finish, 300);
}

function syncSegmentedActiveButton(container, groupName, dataKey, value) {
  const seg = container?.querySelector(`.segmented[data-segmented="${groupName}"]`);
  if (!seg) return;
  seg.querySelectorAll('button').forEach((b) => {
    const active = b.dataset[dataKey] === value;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

// Auto-read via IntersectionObserver (silent header check update)
let readObserver = null;
function attachReadSentinel() {
  if (readObserver) { readObserver.disconnect(); readObserver = null; }
  const sentinel = document.querySelector('.read-sentinel');
  if (!sentinel || typeof IntersectionObserver === 'undefined') return;
  readObserver = new IntersectionObserver((entries) => {
    for (const item of entries) {
      if (item.isIntersecting && app.activeEntryId) {
        markEntryAsRead(app.activeEntryId);
      }
    }
  }, { threshold: 0.4 });
  readObserver.observe(sentinel);
}

function markEntryAsRead(id) {
  if (!ALL_ENTRY_IDS.has(id) || userState.readIds.includes(id)) return;
  userState.readIds.push(id);
  saveUserState();
  syncHeaderAndNav();
}

// Unified <dialog id="modal"> with smooth zoom open/close
let modalCloseTimer = null;
let suppressBackgroundClickUntil = 0;

function isOverlayOpen() {
  return Boolean(modalEl?.open);
}

function isLightboxOpen() {
  return Boolean(modalEl?.open && modalEl?.classList?.contains('is-lightbox'));
}

let lightboxState = null;
let lightboxNavToken = 0;

function openModalWithZoom(isLightbox = false) {
  if (!modalEl) return;
  if (modalCloseTimer) { clearTimeout(modalCloseTimer); modalCloseTimer = null; }
  modalEl.classList.remove('is-closing');
  modalEl.classList.toggle('is-lightbox', Boolean(isLightbox));
  if (!modalEl.open) {
    try { modalEl.showModal(); } catch { modalEl.setAttribute('open', ''); }
  }
  syncWakeLock();
}

function closeModalWithZoom() {
  if (!modalEl?.open) return;
  lightboxState = null;
  suppressBackgroundClickUntil = Date.now() + 300;
  if (!settings.animations) {
    modalEl.classList.remove('is-closing', 'is-lightbox');
    try { modalEl.close(); } catch { modalEl.removeAttribute('open'); }
    syncWakeLock();
    return;
  }
  if (modalEl.classList.contains('is-closing')) return;
  modalEl.classList.add('is-closing');
  if (modalCloseTimer) clearTimeout(modalCloseTimer);
  modalCloseTimer = setTimeout(() => {
    modalCloseTimer = null;
    modalEl.classList.remove('is-closing', 'is-lightbox');
    if (modalEl.open) {
      try { modalEl.close(); } catch { modalEl.removeAttribute('open'); }
    }
    syncWakeLock();
  }, 190);
}

modalEl?.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeModalWithZoom();
});

modalEl?.addEventListener('click', (event) => {
  if (event.target === modalEl) {
    event.preventDefault();
    event.stopPropagation();
    closeModalWithZoom();
  }
});

function getEntryDetailPlates(entry, mode = settings.pillMode) {
  if (!entry) return [];
  if (mode === 'red') {
    return entry.red?.image
      ? [{ entry, src: entry.red.image, caption: getCaseCode(entry) }]
      : [];
  }
  const plates = [];
  for (const bp of getBluePlates(entry)) {
    plates.push({
      entry,
      src: bp.image,
      caption: `${entry.nameKo} — ${bp.caption || ''}`.replace(/\s+—\s*$/, '')
    });
  }
  for (const tr of (entry.traditions || [])) {
    if (!tr?.image) continue;
    plates.push({
      entry,
      src: tr.image,
      caption: `${tr.culture} 전승 — ${tr.caption || (tr.names || []).join(' · ')}`
    });
  }
  return plates;
}

function findAdjacentLightboxTarget(delta) {
  if (!lightboxState || !app.activeEntryId) return null;
  const curEntry = ENTRY_MAP.get(lightboxState.entryId || app.currentId);
  if (!curEntry) return null;
  const curPlates = getEntryDetailPlates(curEntry, settings.pillMode);
  const curIdx = curPlates.findIndex((p) => p.src === lightboxState.src);
  if (curIdx >= 0 && curPlates[curIdx + delta]) {
    return curPlates[curIdx + delta];
  }
  if (app.activeTab === 'random') {
    if (delta < 0) {
      for (let i = randomHistoryIndex - 1; i >= 0; i -= 1) {
        const candidate = ENTRY_MAP.get(randomHistory[i]);
        if (!isEntryAccessible(candidate)) continue;
        const plates = getEntryDetailPlates(candidate, settings.pillMode);
        if (plates.length) return { ...plates[plates.length - 1], historyIdx: i };
      }
    } else if (delta > 0 && randomHistoryIndex < randomHistory.length - 1) {
      for (let i = randomHistoryIndex + 1; i < randomHistory.length; i += 1) {
        const candidate = ENTRY_MAP.get(randomHistory[i]);
        if (!isEntryAccessible(candidate)) continue;
        const plates = getEntryDetailPlates(candidate, settings.pillMode);
        if (plates.length) return { ...plates[0], historyIdx: i };
      }
    }
    return null;
  }
  const ordered = getOrderedReadyEntries(curEntry.id);
  const idx = ordered.findIndex((e) => e.id === curEntry.id);
  if (idx < 0) return null;
  for (let i = idx + delta; i >= 0 && i < ordered.length; i += delta) {
    const candidate = ordered[i];
    const plates = getEntryDetailPlates(candidate, settings.pillMode);
    if (plates.length) {
      return delta < 0 ? plates[plates.length - 1] : plates[0];
    }
  }
  return null;
}

function prefetchAdjacentLightboxPlates() {
  const prev = findAdjacentLightboxTarget(-1);
  const next = findAdjacentLightboxTarget(1);
  if (prev?.src) preloadImage(prev.src);
  if (next?.src) preloadImage(next.src);
}

function applyLightboxPaperMetrics(paperEl, nw, nh) {
  if (!paperEl || !(nw > 0 && nh > 0)) return;
  paperEl.style?.setProperty?.('--plate-ar', (nw / nh).toFixed(4));
  paperEl.style?.setProperty?.('--plate-max-w', `${nw}px`);
  paperEl.style?.setProperty?.('--plate-max-h', `${nh}px`);
}

function renderPlateLightboxContent(src, caption = '', triggerEl = null, entryId = app.activeEntryId ? app.currentId : null) {
  if (!modalEl || !src) return;
  lightboxState = { src, caption, entryId };
  const hasPrev = Boolean(findAdjacentLightboxTarget(-1));
  const hasNext = Boolean(findAdjacentLightboxTarget(1));
  const dims = PLATE_DIMS[src];
  const srcImg = triggerEl?.querySelector?.('img');
  const nw = (Array.isArray(dims) && dims[0] > 0) ? dims[0] : (srcImg?.naturalWidth || 0);
  const nh = (Array.isArray(dims) && dims[1] > 0) ? dims[1] : (srcImg?.naturalHeight || 0);
  const paperStyles = [];
  if (nw > 0 && nh > 0) {
    paperStyles.push(`--plate-ar:${(nw / nh).toFixed(4)}`, `--plate-max-w:${nw}px`, `--plate-max-h:${nh}px`);
  }
  const arAttr = paperStyles.length ? ` style="${paperStyles.join(';')}"` : '';

  modalEl.innerHTML = `
    <div class="plate-lightbox-fullscreen">
      <button type="button" class="plate-lightbox-close" data-action="close" aria-label="도판 확대 닫기" title="닫기">${icon('x')}</button>
      <div class="plate-lightbox-stage" data-action="close">
        <div class="plate-lightbox-paper"${arAttr}>
          <img src="${escapeHtml(getMediaUrl(src))}" alt="${escapeHtml(caption || '도판 확대 이미지')}" decoding="sync" draggable="false" />
        </div>
      </div>
      <div class="plate-lightbox-bar">
        <button type="button" class="plate-lightbox-nav is-prev" data-action="lightbox-prev" aria-label="이전 도판" title="이전 도판"${hasPrev ? '' : ' disabled'}>${icon('chevron-left')}</button>
        <div class="plate-lightbox-caption"${caption ? '' : ' hidden'}>${escapeHtml(caption)}</div>
        <button type="button" class="plate-lightbox-nav is-next" data-action="lightbox-next" aria-label="다음 도판" title="다음 도판"${hasNext ? '' : ' disabled'}>${icon('chevron-right')}</button>
      </div>
    </div>
  `;

  const lbPaper = modalEl.querySelector?.('.plate-lightbox-paper');
  const lbImg = modalEl.querySelector?.('.plate-lightbox-paper img');
  if (lbImg && !arAttr) {
    const syncMetrics = () => {
      if (lbImg.naturalWidth > 0 && lbImg.naturalHeight > 0) {
        applyLightboxPaperMetrics(lbPaper, lbImg.naturalWidth, lbImg.naturalHeight);
      }
    };
    if (lbImg.complete && lbImg.naturalWidth > 0) syncMetrics();
    else lbImg.addEventListener?.('load', syncMetrics, { once: true });
  }

  const stage = modalEl.querySelector?.('.plate-lightbox-stage');
  if (stage && typeof stage.addEventListener === 'function') {
    let sx = 0;
    let sy = 0;
    let swiped = false;
    stage.addEventListener('touchstart', (e) => {
      if (e.touches?.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      swiped = false;
    }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (!e.changedTouches?.length) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        swiped = true;
        navigatePlateLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
    stage.addEventListener('click', (e) => {
      if (swiped) {
        swiped = false;
        e.stopPropagation();
      }
    }, true);
  }
  prefetchAdjacentLightboxPlates();
}

async function navigatePlateLightbox(delta) {
  const target = findAdjacentLightboxTarget(delta);
  if (!target) {
    showToast(delta > 0 ? '마지막 도판입니다.' : '첫 번째 도판입니다.');
    return false;
  }
  const token = ++lightboxNavToken;
  const preImg = await preloadImageAsync(target.src);
  if (token !== lightboxNavToken || !isLightboxOpen()) return false;

  lightboxState = { src: target.src, caption: target.caption, entryId: target.entry?.id || null };
  if (app.activeEntryId && target.entry && target.entry.id !== app.currentId) {
    app.activeEntryId = target.entry.id;
    app.currentId = target.entry.id;
    if (app.activeTab in tabEntryIds) {
      tabEntryIds[app.activeTab] = target.entry.id;
    }
    if (typeof target.historyIdx === 'number') {
      randomHistoryIndex = target.historyIdx;
    }
    render(0);
  }

  const lbPaper = modalEl.querySelector?.('.plate-lightbox-paper');
  const lbImg = modalEl.querySelector?.('.plate-lightbox-paper img');
  const capEl = modalEl.querySelector?.('.plate-lightbox-caption');
  const prevBtn = modalEl.querySelector?.('.plate-lightbox-nav.is-prev');
  const nextBtn = modalEl.querySelector?.('.plate-lightbox-nav.is-next');
  if (!lbImg || !lbPaper) {
    renderPlateLightboxContent(target.src, target.caption, null, target.entry?.id || null);
    return true;
  }
  const dims = PLATE_DIMS[target.src];
  const nw = (Array.isArray(dims) && dims[0] > 0) ? dims[0] : (preImg?.naturalWidth || 0);
  const nh = (Array.isArray(dims) && dims[1] > 0) ? dims[1] : (preImg?.naturalHeight || 0);
  applyLightboxPaperMetrics(lbPaper, nw, nh);
  lbImg.src = target.src;
  lbImg.alt = target.caption || '도판 확대 이미지';
  if (capEl) {
    capEl.textContent = target.caption || '';
    capEl.hidden = !target.caption;
  }
  if (prevBtn) prevBtn.disabled = !findAdjacentLightboxTarget(-1);
  if (nextBtn) nextBtn.disabled = !findAdjacentLightboxTarget(1);
  prefetchAdjacentLightboxPlates();
  return true;
}

function openPlateLightbox(src, caption = '', triggerEl = null) {
  if (!modalEl || !src) return;
  lightboxNavToken += 1;
  renderPlateLightboxContent(src, caption, triggerEl, app.activeEntryId ? app.currentId : null);
  openModalWithZoom(true);
}

function openBackupModal() {
  if (!modalEl) return;
  modalEl.innerHTML = `
    <div class="modal-inner">
      <div class="modal-top">
        <h2>열람 정보 백업 · 복원</h2>
        <button type="button" data-action="close" aria-label="닫기">${icon('x')}</button>
      </div>
      <p class="modal-note">${escapeHtml(storageNotice())}</p>
      <div class="modal-actions">
        <button type="button" data-action="backup-export">JSON 백업 내보내기</button>
        <button type="button" data-action="backup-import">JSON 백업 가져오기</button>
      </div>
    </div>
  `;
  openModalWithZoom(false);
}

function openResetReadModal() {
  if (!modalEl) return;
  modalEl.innerHTML = `
    <div class="modal-inner">
      <div class="modal-top">
        <h2>열람 정보 초기화</h2>
        <button type="button" data-action="close" aria-label="닫기">${icon('x')}</button>
      </div>
      <p class="modal-note">지금까지 기록된 열람 완료 항목(${userState.readIds.length.toLocaleString()}건)과 튜토리얼 안내 여부를 모두 초기화합니다. 즐겨찾기 목록은 그대로 유지됩니다.</p>
      <div class="modal-actions">
        <button type="button" class="reset-tone-btn" data-action="confirm-reset-read">초기화</button>
        <button type="button" data-action="close">취소</button>
      </div>
    </div>
  `;
  openModalWithZoom(false);
}

function matchesReadStatusFilter(entry, readStatus) {
  if (readStatus === 'hold') return Boolean(entry.hold);
  if (readStatus === 'hidden') return Boolean(entry.hidden && !entry.hold);
  if (readStatus === 'unread') return !userState.readIds.includes(entry.id);
  if (readStatus === 'read') return userState.readIds.includes(entry.id);
  if (readStatus === 'bookmarked') return userState.bookmarks.includes(entry.id);
  return true;
}

function getRandomFilteredLists() {
  const source = getSourcePoolForStatus(randomFilter.readStatus);
  const baseList = source.filter((e) => {
    if (!matchesRegionAndCulture(e, randomFilter.region, randomFilter.culture)) return false;
    if (randomFilter.caseType !== 'all' && e.caseType !== randomFilter.caseType) return false;
    return matchesReadStatusFilter(e, randomFilter.readStatus);
  });
  const selectedTags = randomFilter.tags || [];
  const list = selectedTags.length
    ? baseList.filter((e) => selectedTags.every((t) => (e.tags || []).includes(t)))
    : baseList;
  return { baseList, list };
}

function getRandomFilteredPool() {
  return getRandomFilteredLists().list;
}

function hasActiveRandomFilter() {
  return randomFilter.readStatus !== 'all' || randomFilter.region !== 'all' || randomFilter.culture !== 'all' || randomFilter.caseType !== 'all' || (randomFilter.tags || []).length > 0;
}

function getDictionaryFilteredLists() {
  if (app.query.trim() && app.searchScope !== 'title' && !hasBodySearchIndex() && !bodySearchPromise) {
    ensureBodySearchIndex().then((loaded) => {
      if (loaded && !app.activeEntryId && app.activeTab === 'index' && app.query.trim() && app.searchScope !== 'title') {
        updateDictionaryResults({ resetPage: false });
      }
    });
  }
  const hiddenMode = getHiddenModeForStatus(app.readStatus);
  const baseList = filterEntries({
    region: app.region,
    culture: app.culture,
    caseType: app.caseType,
    tag: 'all',
    query: app.query,
    scope: app.searchScope,
    sort: app.sort,
    hiddenMode
  }).filter((e) => matchesReadStatusFilter(e, app.readStatus));
  const selectedTags = app.tags || [];
  const list = selectedTags.length
    ? baseList.filter((e) => selectedTags.every((t) => (e.tags || []).includes(t)))
    : baseList;
  return { baseList, list };
}

function hasActiveIndexFilter() {
  return app.region !== 'all' || app.culture !== 'all' || app.caseType !== 'all' || app.readStatus !== 'all' || (app.tags || []).length > 0;
}

function hasAnyIndexResettable() {
  return hasActiveIndexFilter() || Boolean(app.query.trim()) || app.searchScope !== 'all';
}

// Shared filter modal renderer: single source of truth for Index & Random filter UI (each keeps its own selected values)
function buildFilterModalSlots(mode) {
  const isRandom = mode === 'random';
  const state = isRandom ? randomFilter : app;
  const { list } = isRandom ? getRandomFilteredLists() : getDictionaryFilteredLists();
  const source = getSourcePoolForStatus(state.readStatus);
  const activeRegions = REGIONS.filter((r) => r.id !== 'all' && source.some((e) => matchesRegionAndCulture(e, r.id, 'all')));
  const subCultures = state.region !== 'all' ? getRegionSubCultures(state.region, source) : [];
  const caseTypes = CASE_TYPES.filter((c) => source.some((e) => e.caseType === c.id));
  const statuses = [
    { id: 'bookmarked', label: `즐겨찾기 (${userState.bookmarks.length})` },
    { id: 'unread', label: '미열람' },
    { id: 'read', label: '열람 완료' }
  ];
  if (devMode) {
    statuses.push({ id: 'hidden', label: `숨김 (${HIDDEN_ENTRIES.length})` });
    statuses.push({ id: 'hold', label: `보류 (${HOLD_ENTRIES.length})` });
  }
  const usedTags = [...TYPE_TAGS, ...TRAIT_TAGS].filter((t) => source.some((e) => (e.tags || []).includes(t)));
  const selectedTags = state.tags || [];
  const prefix = isRandom ? 'set-random' : 'set-index';
  const canReset = isRandom ? hasActiveRandomFilter() : hasAnyIndexResettable();
  const resetAction = isRandom ? 'reset-random-filter' : 'clear-filters';
  const applyAction = isRandom ? 'apply-random-filter' : 'close';
  const applyDisabled = isRandom && !list.length;
  const applyLabel = list.length ? `${isRandom ? '열람' : '보기'} (${list.length}편)` : '일치하는 항목 없음';

  return {
    isRandom,
    hasSubCultures: subCultures.length > 0,
    status: `
      <div class="modal-filter-head">
        <p class="modal-filter-label">열람 · 즐겨찾기 상태</p>
        ${state.readStatus !== 'all' ? `<button type="button" class="filter-group-clear" data-action="${prefix}-status" data-status="all">해제</button>` : ''}
      </div>
      <div class="modal-filter-grid is-status">
        ${statuses.map((s) => `<button type="button" class="chip-btn ${state.readStatus === s.id ? 'active' : ''}" data-action="${prefix}-status" data-status="${s.id}" aria-pressed="${state.readStatus === s.id ? 'true' : 'false'}">${s.label}</button>`).join('')}
      </div>
    `,
    region: `
      <div class="modal-filter-head">
        <p class="modal-filter-label">권역</p>
        ${state.region !== 'all' ? `<button type="button" class="filter-group-clear" data-action="${prefix}-region" data-region="all">해제</button>` : ''}
      </div>
      <div class="modal-filter-grid is-region">
        ${activeRegions.map((r) => `<button type="button" class="chip-btn ${state.region === r.id ? 'active' : ''}" data-action="${prefix}-region" data-region="${r.id}" aria-pressed="${state.region === r.id ? 'true' : 'false'}">${r.label}</button>`).join('')}
      </div>
    `,
    subcultureInner: subCultures.length ? `
      <div class="modal-subfilter">
        <div class="modal-filter-head">
          <p class="modal-filter-label is-sub">문화권</p>
          ${state.culture !== 'all' ? `<button type="button" class="filter-group-clear" data-action="${prefix}-culture" data-culture="all">해제</button>` : ''}
        </div>
        <div class="modal-filter-grid is-subculture">
          ${subCultures.map((c) => `<button type="button" class="chip-btn is-sub-chip${state.culture === c ? ' active' : ''}" data-action="${prefix}-culture" data-culture="${escapeHtml(c)}" aria-pressed="${state.culture === c ? 'true' : 'false'}">${escapeHtml(getCultureDisplayLabel(c))}</button>`).join('')}
        </div>
      </div>
    ` : '',
    caseType: `
      <div class="modal-filter-head">
        <p class="modal-filter-label">관측 유형</p>
        ${state.caseType !== 'all' ? `<button type="button" class="filter-group-clear" data-action="${prefix}-case-type" data-case-type="all">해제</button>` : ''}
      </div>
      <div class="modal-filter-grid is-casetype">
        ${caseTypes.map((c) => `<button type="button" class="chip-btn ${state.caseType === c.id ? 'active' : ''}" data-action="${prefix}-case-type" data-case-type="${c.id}" aria-pressed="${state.caseType === c.id ? 'true' : 'false'}">${c.label}</button>`).join('')}
      </div>
    `,
    tags: `
      <div class="modal-filter-head">
        <p class="modal-filter-label">유형 · 성질 태그 <span class="modal-filter-hint">중복 선택</span></p>
        ${selectedTags.length > 0 ? `<button type="button" class="filter-group-clear" data-action="${prefix}-tag" data-tag="all">해제</button>` : ''}
      </div>
      <div class="modal-filter-grid is-tags">
        ${usedTags.map((t) => {
          const isActive = selectedTags.includes(t);
          const count = list.filter((e) => (e.tags || []).includes(t)).length;
          const isDim = count === 0 && !isActive;
          return `<button type="button" class="chip-btn${isActive ? ' active' : ''}${isDim ? ' is-dim' : ''}" data-action="${prefix}-tag" data-tag="${escapeHtml(t)}" aria-pressed="${isActive ? 'true' : 'false'}"${isDim ? ' disabled' : ''}>${escapeHtml(t)}</button>`;
        }).join('')}
      </div>
    `,
    canReset,
    resetAction,
    applyAction,
    applyDisabled,
    applyLabel
  };
}

function renderSharedFilterModalContent(mode) {
  const s = buildFilterModalSlots(mode);
  return `
    <div class="modal-inner filter-modal" data-filter-mode="${mode}" role="dialog" aria-label="${s.isRandom ? '무작위 열람 필터' : '사전 탐색 필터'}">
      <div class="modal-top filter-modal-top">
        <h2 class="filter-modal-title">필터</h2>
        <button type="button" data-action="close" aria-label="닫기">${icon('x')}</button>
      </div>
      <div class="modal-filter-group" data-filter-slot="status">${s.status}</div>
      <div class="modal-filter-group">
        <div data-filter-slot="region">${s.region}</div>
        <div class="modal-subfilter-acc${s.hasSubCultures ? ' is-open' : ''}" data-filter-slot="subculture" aria-hidden="${s.hasSubCultures ? 'false' : 'true'}">
          <div class="modal-subfilter-clip" data-filter-slot="subculture-inner">${s.subcultureInner}</div>
        </div>
      </div>
      <div class="modal-filter-group" data-filter-slot="casetype">${s.caseType}</div>
      <div class="modal-filter-group" data-filter-slot="tags">${s.tags}</div>
      <div class="modal-actions filter-modal-actions">
        <button type="button" class="filter-reset-btn" data-action="${s.resetAction}"${s.canReset ? '' : ' disabled'}>초기화</button>
        <button type="button" class="filter-apply-btn" data-action="${s.applyAction}"${s.applyDisabled ? ' disabled' : ''}>${s.applyLabel}</button>
      </div>
    </div>
  `;
}

function updateFilterModalInPlace(mode) {
  if (!modalEl || !isOverlayOpen()) return;
  const root = modalEl.querySelector(`.filter-modal[data-filter-mode="${mode}"]`);
  if (!root) {
    modalEl.innerHTML = renderSharedFilterModalContent(mode);
    return;
  }
  const s = buildFilterModalSlots(mode);
  const statusEl = root.querySelector('[data-filter-slot="status"]');
  const regionEl = root.querySelector('[data-filter-slot="region"]');
  const subAccEl = root.querySelector('[data-filter-slot="subculture"]');
  const subInnerEl = root.querySelector('[data-filter-slot="subculture-inner"]');
  const caseEl = root.querySelector('[data-filter-slot="casetype"]');
  const tagsEl = root.querySelector('[data-filter-slot="tags"]');
  const resetBtn = root.querySelector('.filter-reset-btn');
  const applyBtn = root.querySelector('.filter-apply-btn');

  if (statusEl) statusEl.innerHTML = s.status;
  if (regionEl) regionEl.innerHTML = s.region;
  if (subAccEl && subInnerEl) {
    if (s.hasSubCultures) {
      subInnerEl.innerHTML = s.subcultureInner;
      subAccEl.setAttribute('aria-hidden', 'false');
      subAccEl.classList.add('is-open');
    } else {
      subAccEl.setAttribute('aria-hidden', 'true');
      subAccEl.classList.remove('is-open');
    }
  }
  if (caseEl) caseEl.innerHTML = s.caseType;
  if (tagsEl) tagsEl.innerHTML = s.tags;
  if (resetBtn) resetBtn.disabled = !s.canReset;
  if (applyBtn) {
    applyBtn.disabled = s.applyDisabled;
    applyBtn.textContent = s.applyLabel;
  }
}

function renderRandomFilterModalContent() {
  return renderSharedFilterModalContent('random');
}

function openRandomFilterModal() {
  if (!modalEl) return;
  modalEl.innerHTML = renderRandomFilterModalContent();
  openModalWithZoom(false);
}

function renderIndexFilterModalContent() {
  return renderSharedFilterModalContent('index');
}

function openIndexFilterModal() {
  if (!modalEl) return;
  modalEl.innerHTML = renderIndexFilterModalContent();
  openModalWithZoom(false);
}

async function handleBackupExport() {
  const payload = createBackupPayload(userState, settings);
  const json = JSON.stringify(payload, null, 2);
  const filename = `archive-0-backup-${new Date().toISOString().slice(0, 10)}.json`;
  try {
    const nativeRes = await exportNativeBackup(filename, json);
    if (nativeRes?.cancelled) return;
    if (!nativeRes) {
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    showToast('백업 파일 저장 완료');
    closeModalWithZoom();
  } catch (err) {
    showToast(err?.message || '백업 실패');
  }
}

// Header & Bottom Nav Sync
function syncHeaderAndNav() {
  const brandBtn = document.getElementById('btn-brand');
  if (brandBtn) {
    if (!brandBtn.querySelector('.brand-emblem-slot')) {
      brandBtn.innerHTML = `
        <span class="brand-emblem-slot" aria-hidden="true">
          <svg class="brand-emblem-eclipse" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <circle cx="12" cy="12" r="7.5" />
            <path d="M12 4.5 A7.5 7.5 0 0 0 12 19.5 Z" fill="currentColor" stroke="none" />
          </svg>
          <svg class="brand-back-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </span>
        <span class="brand-wordmark">ARCHIVE 0</span>
      `;
    }
    brandBtn.classList.toggle('is-detail', Boolean(app.activeEntryId) || app.activeTab === 'settings');
  }

  document.querySelectorAll('[data-pill-btn="red"]').forEach((btn) => {
    btn.classList.toggle('active', settings.pillMode === 'red');
    btn.setAttribute('aria-pressed', String(settings.pillMode === 'red'));
  });
  document.querySelectorAll('[data-pill-btn="blue"]').forEach((btn) => {
    btn.classList.toggle('active', settings.pillMode === 'blue');
    btn.setAttribute('aria-pressed', String(settings.pillMode === 'blue'));
  });
  const showModeHint = shouldShowModeHint();
  document.querySelectorAll('.mode-switch, .header-mode-bars').forEach((el) => {
    el.classList.toggle('is-mode-hint', showModeHint);
  });

  const isDetail = Boolean(app.activeEntryId);
  const isRandom = app.activeTab === 'random';
  const readBtn = document.getElementById('btn-read-icon');
  const bmBtn = document.getElementById('btn-bookmark');
  const filterBtn = document.getElementById('btn-random-filter');
  readBtn.classList.toggle('hidden', !isDetail);
  bmBtn.classList.toggle('hidden', !isDetail);
  if (btnFabList) btnFabList.classList.toggle('hidden', isRandom);
  const settingsBtn = document.getElementById('btn-settings-icon');
  if (settingsBtn) {
    const showSettings = !isDetail && app.activeTab === 'index';
    settingsBtn.classList.toggle('hidden', !showSettings);
    if (showSettings && !settingsBtn.innerHTML) settingsBtn.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
  }
  if (filterBtn) {
    filterBtn.classList.toggle('hidden', !isRandom);
    filterBtn.innerHTML = icon('filter');
    const isFiltered = hasActiveRandomFilter();
    filterBtn.classList.toggle('is-filtered', isFiltered);
    filterBtn.setAttribute('aria-pressed', String(isFiltered));
  }

  const isRead = userState.readIds.includes(app.currentId);
  const isBm = userState.bookmarks.includes(app.currentId);
  readBtn.innerHTML = icon('check-circle');
  readBtn.classList.toggle('is-read', isRead);
  bmBtn.innerHTML = icon('bookmark');
  bmBtn.classList.toggle('is-bookmarked', isBm);

  const tabs = [
    { id: 'index', icon: 'archive-dossier', svg: '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter"><path d="M5 7V4h6l1.5 3"/><rect x="3" y="7" width="18" height="13"/><line x1="7" y1="11.5" x2="17" y2="11.5"/><line x1="7" y1="15.5" x2="13.5" y2="15.5"/></svg>', label: '사전 탐색' },
    { id: 'random', icon: 'shuffle', label: '무작위 열람' },
    { id: 'settings', icon: 'settings', label: '설정' }
  ];
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    const t = tabs.find((x) => x.id === btn.dataset.tab);
    if (!t) return;
    btn.classList.toggle('active', app.activeTab === t.id);
    btn.setAttribute('aria-label', t.label);
    btn.setAttribute('title', t.label);
    btn.innerHTML = `${t.svg || icon(t.icon)}<span>${t.label}</span>`;
  });
}

// Helpers for CASE labels & views
function getCaseName(entry) {
  return String(entry?.nameEn || entry?.id || '').toUpperCase();
}
function getDisplayOrig(entry) {
  const en = String(entry?.nameEn || '').trim();
  const orig = String(entry?.nameOrig || '').trim();
  if (!orig || orig.toLowerCase() === en.toLowerCase()) return en;
  if (!en) return orig;
  return `${en} / ${orig}`;
}
function getRedPlateSubLabel(entry) {
  const en = String(entry?.nameEn || '').trim();
  const orig = String(entry?.nameOrig || '').trim();
  if (!orig || orig.toLowerCase() === en.toLowerCase()) return '';
  return orig;
}
const REGION_ISO_MAP = {
  // Specific regionLabel keys (checked first)
  KOREA: 'KR',
  JAPAN: 'JP',
  CHINA: 'CN',
  'EAST ASIA': 'EA',
  INDIA: 'IN',
  INDONESIA: 'ID',
  PHILIPPINES: 'PH',
  'SOUTHEAST ASIA': 'SEA',
  EGYPT: 'EG',
  GREECE: 'GR',
  ROME: 'IT',
  'EGYPT · GREECE': 'EG·GR',
  'GREECE / NEAR EAST': 'GR·ME',
  NORDIC: 'NO',
  SCANDINAVIA: 'NO',
  'NORDIC · SÁPMI': 'NO',
  EUROPE: 'EU',
  'ALPINE EUROPE': 'EU',
  'EASTERN EUROPE': 'EU',
  FRANCE: 'FR',
  IRELAND: 'IE',
  SCOTLAND: 'GB',
  'SCOTLAND · FAROE': 'GB·FO',
  SLAVIC: 'RU',
  'MIDDLE EAST': 'ME',
  MESOPOTAMIA: 'ME',
  ARABIA: 'ME',
  PERSIA: 'IR',
  'PERSIA · CENTRAL ASIA': 'IR',
  'PERSIA · ARABIA': 'IR·ME',
  'NORTH AMERICA': 'NA',
  'SOUTH AMERICA': 'SA',
  'CENTRAL AMERICA': 'CA',
  'LATIN AMERICA': 'LA',
  MESOAMERICA: 'MX',
  AMERICAS: 'AM',
  WEST: 'GB·US',
  AFRICA: 'AF',
  'SOUTHERN AFRICA': 'ZA',
  OCEANIA: 'OC',
  // Canonical region ID fallbacks & Korean labels
  'east-asia': 'EA', 'south-asia': 'IN', 'southeast-asia': 'SEA', egypt: 'EG', 'greco-roman': 'GR',
  nordic: 'NO', europe: 'EU', asia: 'AS', 'middle-east': 'ME', americas: 'AM', 'americas-other': 'AM', africa: 'AF', oceania: 'OC',
  '일본': 'JP', '한국': 'KR', '중국': 'CN', '그리스': 'GR', '북유럽': 'NO',
  '켈트': 'IE', '유럽': 'EU', '슬라브': 'RU', '북미': 'NA', '남미': 'SA',
  '중동': 'ME', '이집트': 'EG', '아프리카': 'AF', '인도': 'IN', '동남아': 'SEA', '오세아니아': 'OC'
};
function getRegionIsoCode(entry) {
  if (entry?.regionCode) return String(entry.regionCode).toUpperCase();
  const labelKey = String(entry?.regionLabel || '').trim().toUpperCase();
  const regionKey = String(entry?.region || '').trim().toLowerCase();
  return REGION_ISO_MAP[labelKey] || REGION_ISO_MAP[regionKey] || labelKey;
}
function getCaseCode(entry) {
  return `LOG / ${getCaseName(entry)} / ${getRegionIsoCode(entry)}`;
}

// Redact toggle persistence (archive-0-redact-v1)
const REDACT_STORAGE_KEY = 'archive-0-redact-v1';
let redactEnabled = (() => {
  try { return localStorage.getItem(REDACT_STORAGE_KEY) !== 'off'; } catch { return true; }
})();
function applyRedactToDocument() {
  document.documentElement.dataset.redact = redactEnabled ? 'on' : 'off';
}
applyRedactToDocument();

// Surveillance telemetry + 4.5s idle lock + Repeat Viewer counter + Ghost stamp
const survSessionStart = Date.now();
const survLoginTime = new Date().toTimeString().slice(0, 8);
let survIsIdle = false;
let survIdleTimer = 0;
let survLastEntryId = null;
const survVisitCounts = (() => {
  try { return JSON.parse(localStorage.getItem('archive0-view-counts') || '{}'); } catch { return {}; }
})();
function trackSurveillanceVisit(entry) {
  const entryId = entry?.id;
  if (!entryId || entryId === survLastEntryId) return;
  const hadPrev = Boolean(survLastEntryId);
  survVisitCounts[entryId] = (survVisitCounts[entryId] || 0) + 1;
  survLastEntryId = entryId;
  try { localStorage.setItem('archive0-view-counts', JSON.stringify(survVisitCounts)); } catch {}
  if (hadPrev) flashGhostStamp(entry);
}
const REREAD_DRIFT_TIERS = {
  2: [
    (n) => `REPEAT VIEWER · #${n}`,
    () => 'RETURNED TO FILE',
    () => 'PREVIOUSLY OPENED'
  ],
  3: [
    () => 'ALREADY CHECKED',
    () => 'RECORD UNCHANGED',
    () => 'STILL CHECKING?'
  ],
  4: [
    () => 'RETURN NOTED',
    () => 'NOTHING WAS ADDED',
    (n) => `REPEATED · #${n}`
  ],
  5: [
    () => 'STOP VERIFYING',
    () => 'FILE ALREADY CLOSED',
    (n) => `SAME READER · #${n}`,
    (n) => `SESSION FLAGGED · #${n}`
  ]
};
function getReReadAccessLine(entryId, count) {
  if (count < 2) return `MIRROR // ${survLoginTime}`;
  const tier = count >= 5 ? 5 : count;
  const pool = REREAD_DRIFT_TIERS[tier];
  let hash = 0;
  const key = String(entryId || '');
  for (let i = 0; i < key.length; i += 1) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  const pick = pool[(hash + count) % pool.length];
  return pick(String(count).padStart(2, '0'));
}
function updateSurveillanceStrip() {
  const acc = document.getElementById('surv-access');
  const st = document.getElementById('surv-state');
  if (!acc || !st) return;
  const count = survVisitCounts[app.currentId] || 1;
  acc.textContent = getReReadAccessLine(app.currentId, count);
  const sec = Math.floor((Date.now() - survSessionStart) / 1000);
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  const compact = window.innerWidth <= 480;
  st.textContent = survIsIdle
    ? (compact ? '2 CONNECTED' : 'VIEWER · 2 CONNECTED')
    : (compact ? `T+${mm}:${ss}` : `T+${mm}:${ss} · ${window.innerWidth}x${window.innerHeight}`);
}
let survIntervalId = 0;
let lastSurvResetAt = 0;

function syncSurveillanceInterval() {
  const shouldRun = settings.pillMode === 'red'
    && Boolean(app.activeEntryId)
    && (typeof document === 'undefined' || document.visibilityState !== 'hidden');
  if (shouldRun && !survIntervalId) {
    updateSurveillanceStrip();
    survIntervalId = setInterval(updateSurveillanceStrip, 1000);
  } else if (!shouldRun && survIntervalId) {
    clearInterval(survIntervalId);
    survIntervalId = 0;
  }
}

function resetSurveillanceIdle(event) {
  if (settings.pillMode !== 'red' || !app.activeEntryId || document.hidden) return;
  const now = Date.now();
  if (event && (event.type === 'mousemove' || event.type === 'scroll') && !survIsIdle && now - lastSurvResetAt < 250) {
    return;
  }
  lastSurvResetAt = now;
  if (survIsIdle) {
    survIsIdle = false;
    document.documentElement.classList.remove('is-viewer-idle');
    updateSurveillanceStrip();
  }
  clearTimeout(survIdleTimer);
  survIdleTimer = setTimeout(() => {
    if (settings.pillMode === 'red' && app.activeEntryId && !document.hidden) {
      survIsIdle = true;
      document.documentElement.classList.add('is-viewer-idle');
      updateSurveillanceStrip();
    }
  }, 4500);
}
['mousemove', 'scroll', 'keydown', 'touchstart', 'click'].forEach((evt) => {
  window.addEventListener(evt, resetSurveillanceIdle, { passive: true });
});

function flashGhostStamp(entry) {
  if (!settings.animations || !entry) return;
  const el = document.getElementById('ghost-stamp');
  if (!el) return;
  el.textContent = settings.pillMode === 'red'
    ? `LOG // ${entry.id}`
    : String(entry.regionLabel || '');
  el.classList.remove('is-flashing');
  void el.offsetWidth;
  el.classList.add('is-flashing');
}

function getOrderedReadyEntries(entryId) {
  const target = ENTRY_MAP.get(entryId);
  const targetGroup = devMode ? getEntryVisibilityGroup(target) : 'visible';
  const hiddenMode = targetGroup === 'hold' ? 'hold' : (targetGroup === 'hidden' ? 'only' : 'visible');
  const filtered = getDictionaryFilteredLists().list.filter((e) => isEntryAccessible(e) && getEntryVisibilityGroup(e) === targetGroup);
  if (filtered.some((e) => e.id === entryId)) return filtered;
  return filterEntries({ sort: app.sort, hiddenMode }).filter(isEntryAccessible);
}

function getDetailPagerTargets(entryId, orderedList = null) {
  if (app.activeTab === 'random') {
    const canPrev = randomHistoryIndex > 0;
    const rawPrev = canPrev ? ENTRY_MAP.get(randomHistory[randomHistoryIndex - 1]) : null;
    const prevEntry = isEntryAccessible(rawPrev) ? rawPrev : null;
    return { isRandom: true, prev: prevEntry, next: null };
  }
  const ordered = Array.isArray(orderedList) ? orderedList : getOrderedReadyEntries(entryId);
  const idx = ordered.findIndex((e) => e.id === entryId);
  if (idx < 0 || ordered.length < 2) return { isRandom: false, prev: null, next: null, empty: true };
  return {
    isRandom: false,
    prev: idx > 0 ? ordered[idx - 1] : null,
    next: idx < ordered.length - 1 ? ordered[idx + 1] : null,
  };
}

function renderDetailSideNavHtml(entryId, orderedList = null) {
  const { isRandom, prev, next, empty } = getDetailPagerTargets(entryId, orderedList);
  if (empty) return '';
  const isRed = settings.pillMode === 'red';
  const getLabel = (e) => (isRed ? `LOG / ${getCaseName(e)}` : e.nameKo);

  const prevHtml = prev
    ? (isRandom
      ? `<button type="button" class="detail-side-nav is-prev" data-action="random-prev" aria-label="${escapeHtml(`직전 기록: ${getLabel(prev)}`)}" title="${escapeHtml(`직전 기록: ${getLabel(prev)}`)}">${icon('chevron-left')}</button>`
      : `<button type="button" class="detail-side-nav is-prev" data-action="nav-entry" data-entry-id="${escapeHtml(prev.id)}" aria-label="${escapeHtml(`${isRed ? '이전 기록' : '이전 항목'}: ${getLabel(prev)}`)}" title="${escapeHtml(`${isRed ? '이전 기록' : '이전 항목'}: ${getLabel(prev)}`)}">${icon('chevron-left')}</button>`)
    : '';

  const nextHtml = isRandom
    ? `<button type="button" class="detail-side-nav is-next" data-action="random-next" aria-label="다음 무작위 열람" title="다음 무작위 열람">${icon('chevron-right')}</button>`
    : (next
      ? `<button type="button" class="detail-side-nav is-next" data-action="nav-entry" data-entry-id="${escapeHtml(next.id)}" aria-label="${escapeHtml(`${isRed ? '다음 기록' : '다음 항목'}: ${getLabel(next)}`)}" title="${escapeHtml(`${isRed ? '다음 기록' : '다음 항목'}: ${getLabel(next)}`)}">${icon('chevron-right')}</button>`
      : '');

  return prevHtml || nextHtml ? `${prevHtml}${nextHtml}` : '';
}

function renderDetailPagerHtml(entryId, orderedList = null) {
  const isRed = settings.pillMode === 'red';
  const renderBlueEn = (entry) => (!isRed && entry?.nameEn
    ? `<span class="pn-en">${escapeHtml(entry.nameEn)}</span>`
    : '');
  const { isRandom, prev, next, empty } = getDetailPagerTargets(entryId, orderedList);
  if (empty) return '';

  if (isRandom) {
    return `
      <div class="detail-footer">
        <nav class="detail-prev-next" aria-label="무작위 이전 및 다음 항목 이동">
          ${prev
            ? `<button type="button" class="prev-next-btn prev" data-action="random-prev">
                <span class="pn-dir">← 직전 기록</span>
                <strong${isRed ? ' class="pn-tape"' : ''}>${escapeHtml(isRed ? `LOG / ${getCaseName(prev)}` : prev.nameKo)}${renderBlueEn(prev)}</strong>
              </button>`
            : '<div class="prev-next-spacer"></div>'}
          <button type="button" class="prev-next-btn next" data-action="random-next">
            <span class="pn-dir">다음 무작위 →</span>
            <strong>새로운 항목 열람</strong>
          </button>
        </nav>
      </div>
    `;
  }

  return `
    <div class="detail-footer">
      <nav class="detail-prev-next" aria-label="이전 및 다음 항목 이동">
        ${prev
          ? `<button type="button" class="prev-next-btn prev" data-action="nav-entry" data-entry-id="${escapeHtml(prev.id)}">
              <span class="pn-dir">${isRed ? '← 이전 기록' : '← 이전 항목'}</span>
              <strong${isRed ? ' class="pn-tape"' : ''}>${escapeHtml(isRed ? `LOG / ${getCaseName(prev)}` : prev.nameKo)}${renderBlueEn(prev)}</strong>
            </button>`
          : '<div class="prev-next-spacer"></div>'}
        ${next
          ? `<button type="button" class="prev-next-btn next" data-action="nav-entry" data-entry-id="${escapeHtml(next.id)}">
              <span class="pn-dir">${isRed ? '다음 기록 →' : '다음 항목 →'}</span>
              <strong${isRed ? ' class="pn-tape"' : ''}>${escapeHtml(isRed ? `LOG / ${getCaseName(next)}` : next.nameKo)}${renderBlueEn(next)}</strong>
            </button>`
          : '<div class="prev-next-spacer"></div>'}
      </nav>
    </div>
  `;
}

function renderDetailPlaceholderHtml(entryId, failed) {
  return failed
    ? `<div class="detail-loading is-error">
        <p>기록 본문을 불러오지 못했습니다.</p>
        <button type="button" class="empty-reset-btn" data-action="retry-entry-detail" data-entry-id="${escapeHtml(entryId)}">다시 불러오기</button>
      </div>`
    : '<p class="detail-loading">기록을 불러오는 중…</p>';
}

function renderBlueNoPlateHtml(entry) {
  return `
    <aside class="blue-no-plate" aria-label="고전 도판 미수록 안내">
      <span class="blue-no-plate-kicker">도판 미수록</span>
      <p class="blue-no-plate-reason">${escapeHtml(entry.blue.missingReason || '이 항목은 당사자를 직접 다룬 검증된 고전·역사 도판이 확인되지 않아 도판 영역을 비워 두었습니다.')}</p>
    </aside>
  `;
}

function renderBlueProseInnerHtml(entry) {
  const relations = (
    entry.relations?.length
      ? entry.relations
      : (entry.relatedIds || []).map((id) => ({ targetId: id, type: 'similar_to', confidence: 'uncertain', note: '' }))
  ).map((r) => ({ ...r, target: ENTRY_MAP.get(r.targetId) })).filter((r) => isEntryAccessible(r.target));
  const origin = entry.origin;
  return `
    ${(entry.blue.sections || []).map((sec) => `
      <section class="blue-section">
        <h2>${escapeHtml(sec.title)}</h2>
        ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      </section>
    `).join('')}
    ${entry.traditions?.length ? `
      <section class="blue-section">
        <h2>문화권별 전승</h2>
        <div class="blue-traditions-list">
          ${entry.traditions.map((tr) => {
            const trImg = tr.image || '';
            const trCaption = `${tr.culture} 전승 — ${tr.caption || (tr.names || []).join(' · ')}`;
            const safeRefs = (tr.refs || []).map((r) => ({ label: r.label, url: safeExternalUrl(r.url) })).filter((r) => r.url);
            return `
              <article class="blue-tradition-card">
                <div class="blue-tradition-head">
                  <span class="blue-tradition-culture">${escapeHtml(tr.culture)}</span>
                  ${tr.names?.length ? `<span class="blue-tradition-names">${escapeHtml(tr.names.join(' · '))}</span>` : ''}
                </div>
                ${trImg ? `
                  <figure class="blue-tradition-figure">
                    <button type="button" class="blue-tradition-plate" data-action="zoom-plate" data-src="${escapeHtml(trImg)}" data-caption="${escapeHtml(trCaption)}">
                      <img src="${escapeHtml(getMediaUrl(trImg))}"${getImgDimAttrs(trImg)} alt="${escapeHtml(tr.caption || tr.culture)}" loading="lazy" decoding="async" />
                    </button>
                    ${tr.caption ? `<figcaption class="blue-tradition-caption">${escapeHtml(tr.caption)}</figcaption>` : ''}
                  </figure>
                ` : ''}
                <div class="blue-tradition-rows">
                  ${tr.appearance ? `
                    <div class="blue-origin-row">
                      <span class="blue-origin-label">외형</span>
                      <span class="blue-origin-val">${escapeHtml(tr.appearance)}</span>
                    </div>
                  ` : ''}
                  ${tr.characteristics ? `
                    <div class="blue-origin-row">
                      <span class="blue-origin-label">특징·역할</span>
                      <span class="blue-origin-val">${escapeHtml(tr.characteristics)}</span>
                    </div>
                  ` : ''}
                  ${tr.folklore ? `
                    <div class="blue-origin-row">
                      <span class="blue-origin-label">전승 기록</span>
                      <span class="blue-origin-val">${escapeHtml(tr.folklore)}</span>
                    </div>
                  ` : ''}
                </div>
                ${safeRefs.length ? `
                  <div class="blue-tradition-refs">
                    ${safeRefs.map((r) => `<a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.label)}</a>`).join('')}
                  </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      </section>
    ` : ''}
    ${origin ? `
      <section class="blue-section">
        <h2>기원 및 전승 맥락</h2>
        <div class="blue-origin-card">
          ${entry.aliases?.length ? `
            <div class="blue-origin-row">
              <span class="blue-origin-label">별칭</span>
              <span class="blue-origin-val">${escapeHtml(entry.aliases.join(' · '))}</span>
            </div>
          ` : ''}
          ${entry.culture?.length ? `
            <div class="blue-origin-row">
              <span class="blue-origin-label">문화권</span>
              <span class="blue-origin-val">${escapeHtml(entry.culture.join(' · '))}</span>
            </div>
          ` : ''}
          <div class="blue-origin-row">
            <span class="blue-origin-label">기원 추정</span>
            <span class="blue-origin-val">
              ${escapeHtml(origin.culture)}
              ${CERTAINTY_LEVELS[origin.certainty] ? `<span class="blue-certainty-badge">${escapeHtml(CERTAINTY_LEVELS[origin.certainty])}</span>` : ''}
            </span>
          </div>
          <div class="blue-origin-row">
            <span class="blue-origin-label">최초 기록</span>
            <span class="blue-origin-val">${escapeHtml(origin.firstRecorded)}</span>
          </div>
          <div class="blue-origin-row">
            <span class="blue-origin-label">확산·전승</span>
            <span class="blue-origin-val">${escapeHtml(origin.spread)}</span>
          </div>
        </div>
      </section>
    ` : ''}
    ${(() => {
      const isSimilarType = (t) => t === 'similar_to' || t === 'variant_of';
      const lineageRels = relations.filter((r) => !isSimilarType(r.type));
      const similarRels = relations.filter((r) => isSimilarType(r.type));
      const renderRelCards = (list) => list.map((r) => {
        const typeLabel = RELATION_TYPES[r.type] || '유사 모티프';
        const confLabel = CERTAINTY_LEVELS[r.confidence] || '';
        const lineageCls = !isSimilarType(r.type) ? ' is-lineage' : '';
        return `
          <button type="button" class="relation-card" data-action="open-entry" data-entry-id="${escapeHtml(r.target.id)}">
            <span class="relation-card-top">
              <span class="relation-target">${escapeHtml(r.target.nameKo)}</span>
              <span class="relation-badge${lineageCls}">${escapeHtml(typeLabel)}</span>
              ${confLabel ? `<span class="relation-confidence">${escapeHtml(confLabel)}</span>` : ''}
            </span>
            ${r.note ? `<span class="relation-note">${escapeHtml(r.note)}</span>` : ''}
          </button>
        `;
      }).join('');
      return `
        ${lineageRels.length ? `
          <section class="blue-section">
            <h2>연관 항목</h2>
            <div class="relation-list">${renderRelCards(lineageRels)}</div>
          </section>
        ` : ''}
        ${similarRels.length ? `
          <section class="blue-section">
            <h2>유사 항목</h2>
            <div class="relation-list">${renderRelCards(similarRels)}</div>
          </section>
        ` : ''}
      `;
    })()}
    ${entry.blue.refs?.length ? (() => {
      const safeRefs = entry.blue.refs.map((r) => ({ label: r.label, url: safeExternalUrl(r.url) })).filter((r) => r.url);
      return safeRefs.length ? `
        <section class="blue-section">
          <h2>참고 문헌</h2>
          <ul class="ref-list">
            ${safeRefs.map((r) => `<li><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.label)} ↗</a></li>`).join('')}
          </ul>
        </section>
      ` : '';
    })() : ''}
  `;
}

function patchDetailViewBody(entry, orderedList) {
  if (!entry || app.activeEntryId !== entry.id) return;
  const proseEl = document.getElementById('detail-prose-stack');
  if (!proseEl) {
    render(window.scrollY || 0, { skipScroll: true });
    return;
  }
  const detailReady = Boolean(entry.detailLoaded);
  const detailFailed = !detailReady && detailLoadFailed.has(entry.id);
  if (settings.pillMode === 'red') {
    proseEl.innerHTML = detailReady
      ? (entry.red.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')
      : renderDetailPlaceholderHtml(entry.id, detailFailed);
  } else {
    if (detailReady) {
      const bluePlates = getBluePlates(entry);
      if (bluePlates.length) {
        const idx = getActiveBluePlateIdx(entry);
        const activePlate = bluePlates[idx];
        const fig = document.querySelector('.blue-figure');
        const stage = fig?.querySelector('.blue-plate-stage');
        const zoomBtn = fig?.querySelector('.archival-plate');
        const img = zoomBtn?.querySelector('img');
        const fullCap = `${entry.nameKo} — ${activePlate.caption || ''}`.replace(/\s+—\s*$/, '');
        if (stage) {
          const isMulti = bluePlates.length > 1;
          stage.classList.toggle('is-multi', isMulti);
          const ar = getBlueStageArValue(bluePlates);
          if (ar) stage.style.setProperty('--plate-ar', ar);
        }
        if (zoomBtn) {
          zoomBtn.dataset.src = activePlate.image;
          zoomBtn.dataset.caption = fullCap;
        }
        if (img) {
          img.alt = activePlate.caption || entry.nameKo;
          if (img.dataset.trackSrc !== activePlate.image) {
            const dims = PLATE_DIMS[activePlate.image];
            if (Array.isArray(dims) && dims[0] > 0 && dims[1] > 0) {
              img.width = dims[0];
              img.height = dims[1];
            }
            img.dataset.trackSrc = activePlate.image;
            delete img.dataset.imgRetried;
            img.src = getMediaUrl(activePlate.image);
          }
        }
        if (stage) {
          const existingSwitcher = stage.querySelector('.blue-plate-switcher');
          if (bluePlates.length > 1) {
            const nextHtml = renderBluePlateSwitcherHtml(entry.id, bluePlates.length, idx);
            if (existingSwitcher) existingSwitcher.outerHTML = nextHtml;
            else stage.insertAdjacentHTML('beforeend', nextHtml);
          } else if (existingSwitcher) {
            existingSwitcher.remove();
          }
        }
        if (fig) {
          let capEl = fig.querySelector('.blue-caption');
          if (activePlate.caption) {
            if (!capEl) {
              capEl = document.createElement('figcaption');
              capEl.className = 'blue-caption';
              fig.appendChild(capEl);
            }
            capEl.textContent = activePlate.caption;
          } else if (capEl) {
            capEl.remove();
          }
        }
      } else {
        const slot = document.getElementById('blue-plate-slot');
        if (slot) slot.innerHTML = renderBlueNoPlateHtml(entry);
      }
    }
    proseEl.innerHTML = detailReady
      ? renderBlueProseInnerHtml(entry)
      : renderDetailPlaceholderHtml(entry.id, detailFailed);
  }
  if (detailReady) {
    const sentinelSlot = document.getElementById('detail-read-sentinel-slot');
    if (sentinelSlot && !sentinelSlot.querySelector('.read-sentinel')) {
      sentinelSlot.innerHTML = '<div class="read-sentinel" aria-hidden="true"></div>';
    }
    attachReadSentinel();
    prefetchEntryImages(entry, orderedList);
  }
}

function renderDetailView(main) {
  const candidate = ENTRY_MAP.get(app.currentId);
  const entry = isEntryAccessible(candidate) ? candidate : READY_ENTRIES[0];
  const caseCode = getCaseCode(entry);
  const orderedList = app.activeTab === 'random' ? null : getOrderedReadyEntries(entry.id);
  trackSurveillanceVisit(entry);
  requestAnimationFrame(() => { updateSurveillanceStrip(); resetSurveillanceIdle(); });
  const showPageHint = shouldShowPageHint(entry.id, orderedList);
  const enterDir = (shouldAnimate() && !document.hidden) ? pendingDetailEnterDir : null;
  pendingDetailEnterDir = null;
  const enterClass = enterDir === 'next'
    ? ' is-enter-next'
    : enterDir === 'prev'
      ? ' is-enter-prev'
      : enterDir === 'open'
        ? ' is-enter-open'
        : '';
  const pageHintBtnHtml = showPageHint
    ? `<div class="page-gesture-guide" aria-hidden="true">
        <span class="pgg-swipe">
          <span class="pgg-swipe-trail"></span>
          <span class="pgg-swipe-finger"></span>
          <span class="pgg-swipe-chev">${icon('chevron-left')}</span>
        </span>
        <span class="pgg-keys">
          <span class="pgg-key pgg-key-l">${icon('arrow-left')}</span>
          <span class="pgg-key pgg-key-r">${icon('arrow-right')}</span>
        </span>
      </div>`
    : '';
  document.title = settings.pillMode === 'red' ? `ARCHIVE 0 — ${caseCode}` : `ARCHIVE 0 — ${entry.nameKo}`;

  const detailReady = Boolean(entry.detailLoaded);
  const detailFailed = !detailReady && detailLoadFailed.has(entry.id);
  if (!detailReady && !detailFailed) {
    ensureEntryDetail(entry.id).then(() => {
      patchDetailViewBody(entry, orderedList);
    });
  } else {
    prefetchEntryImages(entry, orderedList);
  }
  const detailPlaceholderHtml = renderDetailPlaceholderHtml(entry.id, detailFailed);

  if (settings.pillMode === 'red') {
    const redImg = entry.red.image;
    const redLoading = redImg && !loadedImageSrcs.has(redImg) ? ' data-img-loading="1"' : '';
    main.innerHTML = `
      <section class="entry-detail-page${showPageHint ? ' is-page-hint' : ''}${enterClass}">
        <article>
          <div class="red-hero-wrap${redImg ? '' : ' is-empty'}"${redLoading}>
            ${redImg ? `
              <button type="button" class="red-hero-btn" data-action="zoom-plate" data-src="${escapeHtml(redImg)}" data-caption="${escapeHtml(caseCode)}">
                <img src="${escapeHtml(getMediaUrl(redImg))}"${getImgDimAttrs(redImg)} data-track-src="${escapeHtml(redImg)}" alt="${escapeHtml(caseCode)}" class="red-hero-img" fetchpriority="high" />
              </button>
            ` : ''}
            <div class="red-hero-meta">
              <h1 class="tape-code">${escapeHtml(caseCode)}</h1>
            </div>
            <div class="vhs-scanlines" aria-hidden="true"></div>
            <div class="red-hero-fade" aria-hidden="true"></div>
            <div class="forensic-corners" aria-hidden="true"></div>
          </div>
          <div class="red-body-wrap">
            <blockquote class="red-epigraph">${escapeHtml(entry.red.epigraph)}</blockquote>
            <div id="detail-prose-stack" class="prose-stack">
              ${detailReady
                ? (entry.red.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')
                : detailPlaceholderHtml}
            </div>
            <div class="surveillance-strip" aria-hidden="true">
              <span id="surv-access">MIRROR // --:--:--</span>
              <span class="surveillance-status"><span class="surveillance-dot"></span><span id="surv-state">T+00:00</span></span>
            </div>
            <div id="detail-read-sentinel-slot">${detailReady ? '<div class="read-sentinel" aria-hidden="true"></div>' : ''}</div>
            ${renderDetailPagerHtml(entry.id, orderedList)}
          </div>
        </article>
        ${renderDetailSideNavHtml(entry.id, orderedList)}
        ${pageHintBtnHtml}
      </section>
    `;
  } else {
    const bluePlates = getBluePlates(entry);
    const blueIdx = getActiveBluePlateIdx(entry);
    const activeBlue = bluePlates[blueIdx] || null;
    const blueImg = activeBlue?.image || null;
    const blueCapText = activeBlue?.caption || '';
    const blueCaption = `${entry.nameKo} — ${blueCapText}`.replace(/\s+—\s*$/, '');
    const blueLoading = blueImg && !loadedImageSrcs.has(blueImg) ? ' data-img-loading="1"' : '';
    const isMultiBlue = bluePlates.length > 1;
    const blueSwitcherHtml = renderBluePlateSwitcherHtml(entry.id, bluePlates.length, blueIdx);
    main.innerHTML = `
      <section class="entry-detail-page${showPageHint ? ' is-page-hint' : ''}${enterClass}">
        <article class="blue-wrap">
          <div class="blue-header">
            <h1 class="blue-title">${escapeHtml(entry.nameKo)}<span class="blue-orig">[${escapeHtml(getDisplayOrig(entry))}]</span></h1>
            <div class="blue-tags" role="group" aria-label="항목 태그 필터">${(entry.tags || []).map((t) => `<button type="button" class="blue-tag-chip" data-action="filter-by-tag" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('')}</div>
          </div>
          ${blueImg ? `
            <figure class="blue-figure">
              <div class="blue-plate-stage${isMultiBlue ? ' is-multi' : ''}"${getBlueStageArStyle(bluePlates)}>
                <button type="button" class="archival-plate"${blueLoading} data-action="zoom-plate" data-src="${escapeHtml(blueImg)}" data-caption="${escapeHtml(blueCaption)}">
                  <img src="${escapeHtml(getMediaUrl(blueImg))}"${getImgDimAttrs(blueImg)} data-track-src="${escapeHtml(blueImg)}" alt="${escapeHtml(blueCapText || entry.nameKo)}" fetchpriority="high" />
                </button>
                ${blueSwitcherHtml}
              </div>
              ${blueCapText ? `<figcaption class="blue-caption">${escapeHtml(blueCapText)}</figcaption>` : ''}
            </figure>
          ` : `<div id="blue-plate-slot">${detailReady ? renderBlueNoPlateHtml(entry) : ''}</div>`}
          <div id="detail-prose-stack" class="prose-stack">
            ${detailReady ? renderBlueProseInnerHtml(entry) : detailPlaceholderHtml}
          </div>
          <div id="detail-read-sentinel-slot">${detailReady ? '<div class="read-sentinel" aria-hidden="true"></div>' : ''}</div>
          ${renderDetailPagerHtml(entry.id, orderedList)}
        </article>
        ${renderDetailSideNavHtml(entry.id, orderedList)}
        ${pageHintBtnHtml}
      </section>
    `;
  }
  if (enterClass) {
    if (detailEnterTimer) clearTimeout(detailEnterTimer);
    detailEnterTimer = setTimeout(() => {
      detailEnterTimer = 0;
      const pageEl = main.querySelector?.('.entry-detail-page');
      pageEl?.classList?.remove('is-enter-next', 'is-enter-prev', 'is-enter-open');
    }, 260);
  }
  if (detailReady) attachReadSentinel();
}

function renderCardQuickActionsHtml(entryId) {
  const isRead = userState.readIds.includes(entryId);
  const isBm = userState.bookmarks.includes(entryId);
  const safeId = escapeHtml(entryId);
  return `
    <div class="card-quick-actions">
      <button type="button" class="card-icon-btn card-read-btn${isRead ? ' active' : ''}" data-action="toggle-card-read" data-entry-id="${safeId}" aria-label="${isRead ? '열람 완료 해제' : '열람 완료 표시'}" aria-pressed="${isRead ? 'true' : 'false'}" title="${isRead ? '열람 완료됨 (클릭 시 해제)' : '열람 완료 표시'}">${icon('check-circle')}</button>
      <button type="button" class="card-icon-btn card-bookmark-btn${isBm ? ' active' : ''}" data-action="toggle-card-bookmark" data-entry-id="${safeId}" aria-label="${isBm ? '즐겨찾기 해제' : '즐겨찾기 추가'}" aria-pressed="${isBm ? 'true' : 'false'}" title="${isBm ? '즐겨찾기 해제' : '즐겨찾기 추가'}">${icon(isBm ? 'bookmark-check' : 'bookmark')}</button>
    </div>
  `;
}

function getGalleryPageSize() {
  return GALLERY_PAGE_SIZE;
}

function getGalleryPageRange(totalItems, requestedPage = app.galleryPage, pageSize = getGalleryPageSize()) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const page = Math.min(totalPages, Math.max(1, Math.floor(Number(requestedPage) || 1)));
  const start = (page - 1) * pageSize;
  const end = Math.min(totalItems, start + pageSize);
  return { page, totalPages, pageSize, start, end };
}

function getPaginationSlots(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const slots = [1];
  const left = Math.max(2, current - 1);
  const right = Math.min(total - 1, current + 1);
  if (left > 2) slots.push('ellipsis');
  for (let p = left; p <= right; p += 1) slots.push(p);
  if (right < total - 1) slots.push('ellipsis');
  slots.push(total);
  return slots;
}

function renderGalleryPaginationHtml(page, totalPages) {
  if (totalPages <= 1) return '';
  const slots = getPaginationSlots(page, totalPages);
  return `
    <nav class="gallery-pagination" aria-label="도감 페이지 이동">
      <button type="button" class="page-nav-btn" data-action="set-gallery-page" data-page="${page - 1}" aria-label="이전 페이지" title="이전 페이지"${page <= 1 ? ' disabled' : ''}>${icon('chevron-left')}</button>
      <div class="page-num-list">
        ${slots.map((slot) => (
          slot === 'ellipsis'
            ? '<span class="page-ellipsis" aria-hidden="true">…</span>'
            : `<button type="button" class="page-num-btn${slot === page ? ' active' : ''}" data-action="set-gallery-page" data-page="${slot}"${slot === page ? ' aria-current="page"' : ''}>${slot}</button>`
        )).join('')}
      </div>
      <button type="button" class="page-nav-btn" data-action="set-gallery-page" data-page="${page + 1}" aria-label="다음 페이지" title="다음 페이지"${page >= totalPages ? ' disabled' : ''}>${icon('chevron-right')}</button>
    </nav>
  `;
}

function renderTopPaginationHtml(page, totalPages) {
  if (totalPages < 1) return '';
  return `
    <nav class="summary-pager" aria-label="상단 도감 페이지 이동">
      <button type="button" class="summary-page-btn" data-action="set-gallery-page" data-page="${page - 1}" aria-label="이전 페이지" title="이전 페이지"${page <= 1 ? ' disabled' : ''}>${icon('chevron-left')}</button>
      <span class="summary-page-num" aria-live="polite"><strong>${page}</strong> / ${totalPages}</span>
      <button type="button" class="summary-page-btn" data-action="set-gallery-page" data-page="${page + 1}" aria-label="다음 페이지" title="다음 페이지"${page >= totalPages ? ' disabled' : ''}>${icon('chevron-right')}</button>
    </nav>
  `;
}

function renderDictionaryResultsHtml(list) {
  const totalCount = getSourcePoolForStatus(app.readStatus).length;
  const hasFilter = hasAnyIndexResettable();
  const buildSummaryBarHtml = (pagerHtml = '') => {
    const rightParts = [];
    if (hasFilter) {
      rightParts.push('<button type="button" class="summary-reset-btn" data-action="clear-filters" aria-label="필터 초기화">필터 초기화</button>');
    }
    if (pagerHtml) rightParts.push(pagerHtml);
    return `
      <div class="summary-bar">
        <span id="dict-count" class="summary-count">일치 <strong>${list.length.toLocaleString()}</strong> / ${totalCount.toLocaleString()}편</span>
        ${rightParts.length ? `<span class="summary-bar-right">${rightParts.join('')}</span>` : ''}
      </div>
    `;
  };

  if (dictionaryViewMode === 'grid') {
    const mode = settings.pillMode;
    const accessible = list.filter(isEntryAccessible);
    if (!accessible.length) {
      app.galleryPage = 1;
      return `
        ${buildSummaryBarHtml()}
        <div class="empty-state">
          <p class="empty-msg">일치하는 삽화가 없습니다.</p>
          ${hasFilter ? '<button type="button" class="empty-reset-btn" data-action="clear-filters">필터 초기화</button>' : ''}
        </div>
      `;
    }
    const { page, totalPages, start, end } = getGalleryPageRange(accessible.length);
    app.galleryPage = page;
    const pageItems = accessible.slice(start, end);
    const cards = pageItems.map((e) => {
      const badge = getNonPublicBadgeLabel(e);
      if (mode === 'red') {
        const sub = getRedPlateSubLabel(e);
        return { id: e.id, mode: 'red', name: getCaseName(e), tag: badge ? `${sub ? `${sub} · ` : ''}${badge}` : sub, src: e.red?.image ? getThumbSrc(e, 'red') : null };
      }
      const sub = getDisplayOrig(e);
      return { id: e.id, mode: 'blue', name: e.nameKo, tag: badge ? `${sub ? `${sub} · ` : ''}${badge}` : sub, src: e.blue?.image ? getThumbSrc(e, 'blue') : null };
    });
    return `
      ${buildSummaryBarHtml(renderTopPaginationHtml(page, totalPages))}
      <div class="gallery-grid is-chamfer-grid${dictionaryGridDensity === 'compact' ? ' is-dense-grid' : ''}">
        ${cards.map((c) => {
          const isLoading = c.src && !loadedImageSrcs.has(c.src) ? ' data-img-loading="1"' : '';
          const safeId = escapeHtml(c.id);
          const isRed = c.mode === 'red';
          return `
            <div class="plate-tile is-chamfer${isRed ? '' : ' is-blue-chamfer'}">
              <div class="chamfer-border">
                <div class="chamfer-card">
                  <button type="button" class="plate-tile-img-btn${c.src ? '' : ' is-empty'}"${isLoading} data-action="open-entry" data-entry-id="${safeId}" aria-label="${escapeHtml(c.name)} 열람">
                    ${c.src ? `<img src="${escapeHtml(getMediaUrl(c.src))}"${getImgDimAttrs(c.src)} data-track-src="${escapeHtml(c.src)}" alt="${escapeHtml(c.name)}"${isRed ? ' class="is-red"' : ''} loading="lazy" decoding="async" />` : '<span>도판 미수록</span>'}
                  </button>
                  <div class="chamfer-foot">
                    <button type="button" class="plate-tile-label-btn" data-action="open-entry" data-entry-id="${safeId}">
                      <span class="chamfer-name">${escapeHtml(c.name)}</span>
                      ${c.tag ? `<span class="chamfer-orig">${escapeHtml(c.tag)}</span>` : ''}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      ${renderGalleryPaginationHtml(page, totalPages)}
    `;
  }

  const summaryBarHtml = buildSummaryBarHtml();

  if (!list.length) {
    const waitingBodyIndex = Boolean(app.query.trim() && app.searchScope !== 'title' && !hasBodySearchIndex() && bodySearchPromise);
    return `
      ${summaryBarHtml}
      <div class="empty-state">
        <p class="empty-msg">${waitingBodyIndex ? '본문 검색 색인을 불러오는 중…' : '일치하는 기록이 없습니다.'}</p>
        ${!waitingBodyIndex && hasFilter ? '<button type="button" class="empty-reset-btn" data-action="clear-filters">필터 초기화</button>' : ''}
      </div>
    `;
  }
  return `
    ${summaryBarHtml}
    <div class="hairline-list">
      ${list.map((e) => {
        const safeId = escapeHtml(e.id);
        const rowSummary = settings.pillMode === 'red'
          ? (e.red?.epigraph || '')
          : (e.blue?.rowSummary || e.blue?.sections?.[0]?.paragraphs?.[0] || '');
        const rowThumb = settings.pillMode === 'red'
          ? (e.red?.image ? getThumbSrc(e, 'red') : '')
          : (e.blue?.image ? getThumbSrc(e, 'blue') : '');
        return `
          <div class="entry-row">
            <button type="button" class="entry-row-main" data-action="open-entry" data-entry-id="${safeId}">
              <div>
                <div>
                  <span class="entry-row-title">${escapeHtml(e.nameKo)}</span>
                  <span class="entry-row-orig">${escapeHtml(getDisplayOrig(e))}</span>
                  ${getNonPublicBadgeLabel(e) ? `<span class="entry-row-arrow">${getNonPublicBadgeLabel(e)}</span>` : (e.ready ? '' : '<span class="entry-row-arrow">예정</span>')}
                </div>
                ${rowSummary ? `<p class="entry-row-summary">${escapeHtml(rowSummary)}</p>` : ''}
              </div>
            </button>
            ${rowThumb ? `<img src="${escapeHtml(getMediaUrl(rowThumb))}" alt="" class="entry-row-thumb" loading="lazy" decoding="async" aria-hidden="true" />` : ''}
            ${renderCardQuickActionsHtml(e.id)}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderIndexFilterBarInnerHtml() {
  const chips = [
    `<button type="button" class="chip-btn ${app.readStatus === 'all' ? 'active' : ''}" data-action="set-index-status" data-status="all" aria-pressed="${app.readStatus === 'all' ? 'true' : 'false'}">전체</button>`,
    `<button type="button" class="chip-btn ${app.readStatus === 'bookmarked' ? 'active' : ''}" data-action="set-index-status" data-status="bookmarked" aria-pressed="${app.readStatus === 'bookmarked' ? 'true' : 'false'}">즐겨찾기 (${userState.bookmarks.length})</button>`
  ];
  if (devMode) {
    chips.push(`<button type="button" class="chip-btn ${app.readStatus === 'hidden' ? 'active' : ''}" data-action="set-index-status" data-status="hidden" aria-pressed="${app.readStatus === 'hidden' ? 'true' : 'false'}">숨김 (${HIDDEN_ENTRIES.length})</button>`);
    chips.push(`<button type="button" class="chip-btn ${app.readStatus === 'hold' ? 'active' : ''}" data-action="set-index-status" data-status="hold" aria-pressed="${app.readStatus === 'hold' ? 'true' : 'false'}">보류 (${HOLD_ENTRIES.length})</button>`);
  }
  if (app.readStatus === 'unread' || app.readStatus === 'read') {
    chips.push(`<button type="button" class="chip-btn active" data-action="set-index-status" data-status="all">${app.readStatus === 'unread' ? '미열람' : '열람 완료'} ✕</button>`);
  }
  if (app.region !== 'all') {
    const rLabel = REGIONS.find((r) => r.id === app.region)?.label || app.region;
    const chipLabel = app.culture !== 'all' ? `${rLabel} · ${getCultureDisplayLabel(app.culture)}` : rLabel;
    chips.push(`<button type="button" class="chip-btn active" data-action="set-index-region" data-region="all">${escapeHtml(chipLabel)} ✕</button>`);
  }
  if (app.caseType !== 'all') {
    const cLabel = CASE_TYPES.find((c) => c.id === app.caseType)?.label || app.caseType;
    chips.push(`<button type="button" class="chip-btn active" data-action="set-index-case-type" data-case-type="all">${escapeHtml(cLabel)} ✕</button>`);
  }
  for (const t of app.tags || []) {
    chips.push(`<button type="button" class="chip-btn active" data-action="set-index-tag" data-tag="${escapeHtml(t)}">${escapeHtml(t)} ✕</button>`);
  }
  return `
    <div class="filter-chips pill-row" style="padding:0;" role="group" aria-label="탐색 빠른 필터">
      ${chips.join('')}
    </div>
  `;
}

function capturePillScrolls() {
  const row = document.querySelector?.('#index-filter-bar .pill-row');
  if (row) savedPillScrolls.indexFilter = row.scrollLeft || 0;
}

function restorePillScrolls() {
  const row = document.querySelector?.('#index-filter-bar .pill-row');
  if (!row) return;
  const maxScroll = Math.max(0, (row.scrollWidth || 0) - (row.clientWidth || 0));
  row.scrollLeft = Math.min(Math.max(0, savedPillScrolls.indexFilter || 0), maxScroll);
  syncPillScrollFades(row);
}

function syncSortAndViewControls() {
  const scopeBtn = document.getElementById('search-scope-btn');
  const scopePopover = document.getElementById('search-scope-popover');
  const searchInput = document.getElementById('index-search');
  if (scopeBtn) {
    scopeBtn.classList.toggle('open', searchScopeMenuOpen);
    scopeBtn.classList.toggle('is-scoped', app.searchScope !== 'all');
    scopeBtn.setAttribute('aria-expanded', searchScopeMenuOpen ? 'true' : 'false');
    const labelSpan = scopeBtn.querySelector('span');
    if (labelSpan) labelSpan.textContent = SEARCH_SCOPE_LABELS[app.searchScope] || SEARCH_SCOPE_LABELS.all;
  }
  if (scopePopover) {
    scopePopover.hidden = !searchScopeMenuOpen;
    scopePopover.querySelectorAll('[data-action="set-search-scope"]').forEach((item) => {
      const active = item.dataset.scope === app.searchScope;
      item.classList.toggle('active', active);
      item.setAttribute('aria-checked', active ? 'true' : 'false');
    });
  }
  if (searchInput) {
    searchInput.placeholder = SEARCH_SCOPE_PLACEHOLDERS[app.searchScope] || SEARCH_SCOPE_PLACEHOLDERS.all;
  }

  const filterBtn = document.getElementById('btn-index-filter');
  if (filterBtn) {
    const isFiltered = hasActiveIndexFilter();
    filterBtn.classList.toggle('is-filtered', isFiltered);
    filterBtn.setAttribute('aria-pressed', isFiltered ? 'true' : 'false');
  }
  const displayBtn = document.getElementById('display-menu-btn');
  const displayPopover = document.getElementById('display-menu-popover');
  const isGrid = dictionaryViewMode === 'grid';
  const isCompact = isGrid && dictionaryGridDensity === 'compact';
  const activeViewKey = isGrid ? (isCompact ? 'grid-compact' : 'grid-default') : 'list';
  if (displayBtn) {
    displayBtn.classList.toggle('open', displayMenuOpen);
    displayBtn.classList.toggle('is-sorted', app.sort !== 'en');
    displayBtn.setAttribute('aria-expanded', displayMenuOpen ? 'true' : 'false');
  }
  if (displayPopover) {
    displayPopover.hidden = !displayMenuOpen;
    displayPopover.querySelectorAll('[data-action="set-sort"]').forEach((item) => {
      const active = item.dataset.sort === app.sort;
      item.classList.toggle('active', active);
      item.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    displayPopover.querySelectorAll('[data-action="set-dict-view"]').forEach((item) => {
      const active = item.dataset.view === activeViewKey;
      item.classList.toggle('active', active);
      item.setAttribute('aria-checked', active ? 'true' : 'false');
    });
  }
}

function renderIndexFilterRailInnerHtml(precomputedList = null) {
  const { list } = precomputedList ? { list: precomputedList } : getDictionaryFilteredLists();
  const source = getSourcePoolForStatus(app.readStatus);
  const activeRegions = REGIONS.filter((r) => r.id !== 'all' && source.some((e) => matchesRegionAndCulture(e, r.id, 'all')));
  const subCultures = app.region !== 'all' ? getRegionSubCultures(app.region, source) : [];
  const caseTypes = CASE_TYPES.filter((c) => source.some((e) => e.caseType === c.id));
  const statuses = [
    { id: 'bookmarked', label: `즐겨찾기 (${userState.bookmarks.length})` },
    { id: 'unread', label: '미열람' },
    { id: 'read', label: '열람 완료' }
  ];
  if (devMode) {
    statuses.push({ id: 'hidden', label: `숨김 (${HIDDEN_ENTRIES.length})` });
    statuses.push({ id: 'hold', label: `보류 (${HOLD_ENTRIES.length})` });
  }
  const usedTags = [...TYPE_TAGS, ...TRAIT_TAGS].filter((t) => source.some((e) => (e.tags || []).includes(t)));
  const selectedTags = app.tags || [];
  const canReset = hasAnyIndexResettable();

  return `
    <div class="ifr-head">
      <span class="ifr-title">필터</span>
      <button type="button" class="ifr-reset-btn" data-action="clear-filters"${canReset ? '' : ' disabled'}>초기화</button>
    </div>
    <div class="ifr-group">
      <div class="ifr-label">
        <span>열람 · 즐겨찾기</span>
        ${app.readStatus !== 'all' ? '<button type="button" class="filter-group-clear" data-action="set-index-status" data-status="all">해제</button>' : ''}
      </div>
      <div class="ifr-chip-grid" role="group" aria-label="열람 및 즐겨찾기 상태">
        ${statuses.map((s) => `<button type="button" class="ifr-chip${app.readStatus === s.id ? ' active' : ''}" data-action="set-index-status" data-status="${s.id}" aria-pressed="${app.readStatus === s.id ? 'true' : 'false'}">${escapeHtml(s.label)}</button>`).join('')}
      </div>
    </div>
    <div class="ifr-group">
      <div class="ifr-label">
        <span>권역</span>
        ${app.region !== 'all' ? '<button type="button" class="filter-group-clear" data-action="set-index-region" data-region="all">해제</button>' : ''}
      </div>
      <div class="ifr-chip-grid" role="group" aria-label="권역 필터">
        ${activeRegions.map((r) => `<button type="button" class="ifr-chip${app.region === r.id ? ' active' : ''}" data-action="set-index-region" data-region="${r.id}" aria-pressed="${app.region === r.id ? 'true' : 'false'}">${escapeHtml(r.label)}</button>`).join('')}
      </div>
      ${subCultures.length ? `
        <div class="ifr-subfilter">
          <div class="ifr-label is-sub">
            <span>문화권</span>
            ${app.culture !== 'all' ? '<button type="button" class="filter-group-clear" data-action="set-index-culture" data-culture="all">해제</button>' : ''}
          </div>
          <div class="ifr-chip-grid" role="group" aria-label="문화권 필터">
            ${subCultures.map((c) => `<button type="button" class="ifr-chip is-sub-chip${app.culture === c ? ' active' : ''}" data-action="set-index-culture" data-culture="${escapeHtml(c)}" aria-pressed="${app.culture === c ? 'true' : 'false'}">${escapeHtml(getCultureDisplayLabel(c))}</button>`).join('')}
          </div>
        </div>
      ` : ''}
    </div>
    <div class="ifr-group">
      <div class="ifr-label">
        <span>관측 유형</span>
        ${app.caseType !== 'all' ? '<button type="button" class="filter-group-clear" data-action="set-index-case-type" data-case-type="all">해제</button>' : ''}
      </div>
      <div class="ifr-chip-grid" role="group" aria-label="관측 유형 필터">
        ${caseTypes.map((c) => `<button type="button" class="ifr-chip${app.caseType === c.id ? ' active' : ''}" data-action="set-index-case-type" data-case-type="${c.id}" aria-pressed="${app.caseType === c.id ? 'true' : 'false'}">${escapeHtml(c.label)}</button>`).join('')}
      </div>
    </div>
    <div class="ifr-group">
      <div class="ifr-label">
        <span>유형 · 성질 태그</span>
        ${selectedTags.length > 0
          ? '<button type="button" class="filter-group-clear" data-action="set-index-tag" data-tag="all">해제</button>'
          : '<span class="ifr-label-sub">중복</span>'}
      </div>
      <ul class="ifr-tag-list" role="group" aria-label="유형 및 성질 태그">
        ${usedTags.map((t) => {
          const isActive = selectedTags.includes(t);
          const count = list.filter((e) => (e.tags || []).includes(t)).length;
          const isDim = count === 0 && !isActive;
          return `<li><button type="button" class="ifr-tag-item${isActive ? ' active' : ''}${isDim ? ' is-dim' : ''}" data-action="set-index-tag" data-tag="${escapeHtml(t)}" aria-pressed="${isActive ? 'true' : 'false'}"${isDim ? ' disabled' : ''}><span class="ifr-tag-name">${escapeHtml(t)}</span><span class="ifr-tag-count">${count}</span></button></li>`;
        }).join('')}
      </ul>
    </div>
  `;
}

function updateDictionaryResults({ resetPage = true } = {}) {
  capturePillScrolls();
  tabOpenedEntryIds.index = null;
  tabOpenedEntryContext.index = null;
  if (resetPage) app.galleryPage = 1;
  const { list } = getDictionaryFilteredLists();
  const resultsEl = document.getElementById('dict-results');
  const filterBarEl = document.getElementById('index-filter-bar');
  const filterRailEl = document.getElementById('index-filter-rail');
  const clearBtn = document.querySelector('.search-clear-btn');
  if (resultsEl) {
    resultsEl.innerHTML = renderDictionaryResultsHtml(list);
    if (filterBarEl) filterBarEl.innerHTML = renderIndexFilterBarInnerHtml();
    if (filterRailEl) {
      const prevRailScroll = filterRailEl.scrollTop;
      filterRailEl.innerHTML = renderIndexFilterRailInnerHtml(list);
      filterRailEl.scrollTop = prevRailScroll;
    }
    if (clearBtn) clearBtn.classList.toggle('hidden', !app.query);
    syncSortAndViewControls();
    syncLoadedImages();
    restorePillScrolls();
  } else {
    renderIndexView(mainEl);
  }
}

function renderIndexView(main) {
  document.title = 'ARCHIVE 0 — 사전 탐색';
  const { list } = getDictionaryFilteredLists();
  const isGrid = dictionaryViewMode === 'grid';
  const isCompact = isGrid && dictionaryGridDensity === 'compact';
  const activeViewKey = isGrid ? (isCompact ? 'grid-compact' : 'grid-default') : 'list';
  const isFiltered = hasActiveIndexFilter();

  main.innerHTML = `
    <section class="page-pad">
      <div class="search-row">
        <div class="search-box">
          <div class="search-scope-wrap">
            <button type="button" id="search-scope-btn" class="search-scope-btn${searchScopeMenuOpen ? ' open' : ''}${app.searchScope !== 'all' ? ' is-scoped' : ''}" data-action="toggle-scope-menu" aria-label="검색 범위" aria-expanded="${searchScopeMenuOpen ? 'true' : 'false'}" aria-haspopup="menu">
              <span>${SEARCH_SCOPE_LABELS[app.searchScope] || SEARCH_SCOPE_LABELS.all}</span>
              ${icon('chevron-down', 'search-scope-chevron')}
            </button>
            <div id="search-scope-popover" class="search-scope-popover" role="menu" aria-label="검색 범위 선택"${searchScopeMenuOpen ? '' : ' hidden'}>
              <button type="button" role="menuitemradio" aria-checked="${app.searchScope === 'all' ? 'true' : 'false'}" class="sort-menu-item${app.searchScope === 'all' ? ' active' : ''}" data-action="set-search-scope" data-scope="all">
                <span>전체</span>
                ${icon('check')}
              </button>
              <button type="button" role="menuitemradio" aria-checked="${app.searchScope === 'title' ? 'true' : 'false'}" class="sort-menu-item${app.searchScope === 'title' ? ' active' : ''}" data-action="set-search-scope" data-scope="title">
                <span>표제어</span>
                ${icon('check')}
              </button>
              <button type="button" role="menuitemradio" aria-checked="${app.searchScope === 'body' ? 'true' : 'false'}" class="sort-menu-item${app.searchScope === 'body' ? ' active' : ''}" data-action="set-search-scope" data-scope="body">
                <span>본문</span>
                ${icon('check')}
              </button>
            </div>
          </div>
          <input id="index-search" type="search" value="${escapeHtml(app.query)}" placeholder="${SEARCH_SCOPE_PLACEHOLDERS[app.searchScope] || SEARCH_SCOPE_PLACEHOLDERS.all}" autocomplete="off" />
          <button type="button" class="search-clear-btn ${app.query ? '' : 'hidden'}" data-action="clear-search" aria-label="검색어 지우기">✕</button>
          <span class="search-box-icon" aria-hidden="true">${icon('search')}</span>
        </div>
        <div class="sort-menu-wrap">
          <button type="button" id="display-menu-btn" class="sort-icon-btn${displayMenuOpen ? ' open' : ''}${app.sort !== 'en' ? ' is-sorted' : ''}" data-action="toggle-display-menu" aria-label="보기 및 정렬" title="보기 및 정렬" aria-expanded="${displayMenuOpen ? 'true' : 'false'}" aria-haspopup="menu">
            <svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4.5" y="10.75" width="2.5" height="2.5"/><rect x="10.75" y="10.75" width="2.5" height="2.5"/><rect x="17" y="10.75" width="2.5" height="2.5"/></svg>
          </button>
          <div id="display-menu-popover" class="sort-menu-popover" role="menu" aria-label="보기 방식 및 정렬 기준"${displayMenuOpen ? '' : ' hidden'}>
            <div class="sort-menu-group-label">보기 방식</div>
            <button type="button" role="menuitemradio" aria-checked="${activeViewKey === 'list' ? 'true' : 'false'}" class="sort-menu-item${activeViewKey === 'list' ? ' active' : ''}" data-action="set-dict-view" data-view="list">
              <span>상세 목록</span>
              ${icon('check')}
            </button>
            <button type="button" role="menuitemradio" aria-checked="${activeViewKey === 'grid-default' ? 'true' : 'false'}" class="sort-menu-item${activeViewKey === 'grid-default' ? ' active' : ''}" data-action="set-dict-view" data-view="grid-default">
              <span><span class="view-label-mobile">도감 · 2열</span><span class="view-label-desktop">도감 · 3열</span><span class="view-label-wide">도감 · 4열</span></span>
              ${icon('check')}
            </button>
            <button type="button" role="menuitemradio" aria-checked="${activeViewKey === 'grid-compact' ? 'true' : 'false'}" class="sort-menu-item${activeViewKey === 'grid-compact' ? ' active' : ''}" data-action="set-dict-view" data-view="grid-compact">
              <span><span class="view-label-mobile">도감 · 3열</span><span class="view-label-desktop">도감 · 4열</span><span class="view-label-wide">도감 · 6열</span></span>
              ${icon('check')}
            </button>
            <div class="sort-menu-divider" role="separator"></div>
            <div class="sort-menu-group-label">정렬 기준</div>
            <button type="button" role="menuitemradio" aria-checked="${app.sort === 'en' ? 'true' : 'false'}" class="sort-menu-item${app.sort === 'en' ? ' active' : ''}" data-action="set-sort" data-sort="en">
              <span>알파벳 순 (A–Z)</span>
              ${icon('check')}
            </button>
            <button type="button" role="menuitemradio" aria-checked="${app.sort === 'ko' ? 'true' : 'false'}" class="sort-menu-item${app.sort === 'ko' ? ' active' : ''}" data-action="set-sort" data-sort="ko">
              <span>한글 가나다 순</span>
              ${icon('check')}
            </button>
            <button type="button" role="menuitemradio" aria-checked="${app.sort === 'seq' ? 'true' : 'false'}" class="sort-menu-item${app.sort === 'seq' ? ' active' : ''}" data-action="set-sort" data-sort="seq">
              <span>수록 번호 순</span>
              ${icon('check')}
            </button>
          </div>
        </div>
        <button type="button" id="btn-index-filter" class="view-toggle-btn${isFiltered ? ' is-filtered' : ''}" data-action="open-index-filter" aria-label="탐색 필터" title="탐색 필터" aria-pressed="${isFiltered ? 'true' : 'false'}">
          ${icon('filter')}
        </button>
      </div>
      <div id="index-filter-bar" class="filter-bar">
        ${renderIndexFilterBarInnerHtml()}
      </div>
      <div id="dict-results">
        ${renderDictionaryResultsHtml(list)}
      </div>
      <aside id="index-filter-rail" class="index-filter-rail" aria-label="탐색 필터">
        ${renderIndexFilterRailInnerHtml(list)}
      </aside>
    </section>
  `;
  syncLoadedImages();
  restorePillScrolls();
}

function renderSettingsView(main) {
  document.title = 'ARCHIVE 0 — 설정';
  const hasReads = userState.readIds.length > 0 || modeHintSeen || pageHintSeen;

  main.innerHTML = `
    <section class="page-pad">
      <div class="panel">
        <div class="setting-row">
          <span class="setting-label">글자 크기</span>
          <div class="segmented" data-segmented="fontsize" role="group" aria-label="글자 크기">
            <button type="button" class="${settings.fontSize === 'normal' ? 'active' : ''}" data-action="set-fontsize" data-fs-opt="normal">기본</button>
            <button type="button" class="${settings.fontSize === 'large' ? 'active' : ''}" data-action="set-fontsize" data-fs-opt="large">크게</button>
          </div>
        </div>

        <div class="setting-row">
          <span class="setting-label">열람 중 화면 켜짐 유지</span>
          <button type="button" role="switch" id="btn-toggle-awake" class="setting-switch ${settings.keepAwake ? 'is-on' : ''}" data-action="toggle-awake" aria-checked="${settings.keepAwake ? 'true' : 'false'}">
            <span class="setting-switch-track" aria-hidden="true"><span class="setting-switch-thumb"></span></span>
          </button>
        </div>

        <div class="setting-row">
          <span class="setting-label">화면 전환 애니메이션</span>
          <button type="button" role="switch" id="btn-toggle-anim" class="setting-switch ${settings.animations ? 'is-on' : ''}" data-action="toggle-anim" aria-checked="${settings.animations ? 'true' : 'false'}">
            <span class="setting-switch-track" aria-hidden="true"><span class="setting-switch-thumb"></span></span>
          </button>
        </div>

        <div class="setting-row">
          <span class="setting-label">검열 가림막 표시</span>
          <button type="button" role="switch" id="btn-toggle-redact" class="setting-switch ${redactEnabled ? 'is-on' : ''}" data-action="toggle-redact" aria-checked="${redactEnabled ? 'true' : 'false'}">
            <span class="setting-switch-track" aria-hidden="true"><span class="setting-switch-thumb"></span></span>
          </button>
        </div>
      </div>

      <div class="panel">
        <div class="setting-row">
          <span class="setting-label">열람 정보 관리</span>
          <button type="button" class="setting-action-btn" data-action="open-backup">내보내기 / 가져오기</button>
        </div>
        <div class="setting-row">
          <span class="setting-label">열람 정보 초기화</span>
          <button type="button" id="btn-reset-read" class="setting-action-btn" data-action="open-reset-read" ${hasReads ? '' : 'disabled'}>초기화</button>
        </div>
      </div>

      <div class="panel">
        <h2 data-action="tap-dev-trigger">아카이브 및 출처 표기</h2>
        <p class="colophon" data-action="tap-dev-trigger">
          • 수록 현황: 정식 ${READY_ENTRIES.length}편<br />
          • 블루 모드 도판·문헌: 위키미디어 공용(Public Domain · CC0 · CC BY · CC BY-SA)의 고전 판화·유물·회화 자료 및 공개 민속·학술 문헌을 참조하며, 개별 도판의 원작자·소장처·라이선스는 각 항목 하단에 별도 표기합니다.<br />
          • 서체: IBM Plex Sans KR, Nanum Gothic Coding, Noto Sans Devanagari, Noto Sans Arabic (SIL Open Font License 1.1).<br />
          • 저장 안내: 열람 기록·즐겨찾기·설정은 이 기기 브라우저에만 로컬 저장됩니다.
        </p>
        <p class="colophon colophon-notice" data-action="tap-dev-trigger">
          <span class="colophon-notice-code">[공식 고지 · 분류 코드 0-FICTION]</span><br />
          본 저장소(ARCHIVE 0)에 수록된 모든 기록 문구와 관측 이미지는 어떠한 현장 채록이나 실물 회수에서 비롯된 것이 아니며, <strong>전량 AI 모델로 생성한 뒤 담당 인원의 수동 검수·윤문을 거쳐 제작된 완전한 허구</strong>입니다. 이는 공식적으로 확인된 사실이며, 기록 속 지명·시각·증언·현상이 실제와 유사하더라도 단순한 우연의 일치로 간주합니다. 실제 존재 여부나 원본 매체의 소재를 추가로 문의하거나 추적하지 마십시오.<br />
          본 저장소의 자체 생성 텍스트 및 레드 모드 이미지에는 <strong>별도의 저작권 및 권리 주장이 없으며(퍼블릭 도메인 / 자유 이용 가능)</strong>, 복제·재배포·2차 변형 시 별도의 허가나 출처 표기를 요구하지 않습니다. 어차피 소유권을 주장할 기관은 처음부터 존재하지 않았습니다. <span class="redacted" tabindex="0">회수된 원본 필름의 보존 기한은 이미 만료되었습니다.</span>
        </p>
        ${devMode ? `
          <div class="setting-row" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);">
            <span class="setting-label">개발자 모드 활성 (숨김 ${HIDDEN_ENTRIES.length}편 · 보류 ${HOLD_ENTRIES.length}편 열람 가능)</span>
            <button type="button" class="setting-action-btn" data-action="disable-dev-mode">끄기</button>
          </div>
        ` : ''}
      </div>
    </section>
  `;
}

// Pill Row Horizontal Scroll Fades & Drag/Wheel Scroll
function syncPillScrollFades(el) {
  if (!el?.classList) return;
  const sw = el.scrollWidth || 0;
  const cw = el.clientWidth || 0;
  if (sw <= cw + 2) {
    el.classList.remove('fade-left', 'fade-right');
    return;
  }
  const sl = el.scrollLeft || 0;
  el.classList.toggle('fade-left', sl > 4);
  el.classList.toggle('fade-right', sl + cw < sw - 4);
}

function syncAllPillScrollFades() {
  document.querySelectorAll('.pill-row').forEach(syncPillScrollFades);
}

let suppressPillClickUntil = 0;
(function setupPillRowDragScroll() {
  let row = null;
  let startX = 0;
  let startScroll = 0;
  let moved = false;

  document.addEventListener('mousedown', (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    row = event.target?.closest?.('.pill-row') || null;
    if (!row) return;
    startX = event.clientX;
    startScroll = row.scrollLeft;
    moved = false;
  });

  document.addEventListener('mousemove', (event) => {
    if (!row) return;
    const dx = event.clientX - startX;
    if (!moved && Math.abs(dx) > 5) {
      moved = true;
      row.classList.add('dragging');
    }
    if (moved) {
      row.scrollLeft = startScroll - dx;
      if (row.closest?.('#index-filter-bar')) savedPillScrolls.indexFilter = row.scrollLeft || 0;
      syncPillScrollFades(row);
    }
  });

  const endDrag = () => {
    if (!row) return;
    if (moved) suppressPillClickUntil = Date.now() + 180;
    row.classList.remove('dragging');
    row = null;
    moved = false;
  };
  document.addEventListener('mouseup', endDrag);
  window.addEventListener('blur', endDrag);

  document.addEventListener('wheel', (event) => {
    const targetRow = event.target?.closest?.('.pill-row');
    if (!targetRow || targetRow.scrollWidth <= targetRow.clientWidth + 2) return;
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      targetRow.scrollLeft += event.deltaY;
      if (targetRow.closest?.('#index-filter-bar')) savedPillScrolls.indexFilter = targetRow.scrollLeft || 0;
      syncPillScrollFades(targetRow);
      event.preventDefault();
    }
  }, { passive: false });

  document.addEventListener('scroll', (event) => {
    if (event.target?.classList?.contains?.('pill-row')) {
      if (event.target.closest?.('#index-filter-bar')) savedPillScrolls.indexFilter = event.target.scrollLeft || 0;
      syncPillScrollFades(event.target);
    }
  }, true);

  window.addEventListener('resize', syncAllPillScrollFades, { passive: true });
})();

// Navigation, History & Random Draw
function initRandomLanding() {
  const pool = getRandomFilteredPool();
  const list = pool.length ? pool : READY_ENTRIES;
  if (!list.length) return;
  const picked = consumeNextRandomEntry(list, null) || list[0];
  randomHistory = [picked.id];
  randomHistoryIndex = 0;
  queuedRandomNextId = null;
  app.activeTab = 'random';
  app.activeEntryId = picked.id;
  app.currentId = picked.id;
}

function drawNextRandomEntry() {
  const pool = getRandomFilteredPool();
  if (!pool.length) {
    queuedRandomNextId = null;
    showToast('조건에 맞는 항목이 없습니다. 필터를 조정해 주세요.');
    openRandomFilterModal();
    return;
  }
  if (randomHistoryIndex < randomHistory.length - 1) {
    randomHistoryIndex += 1;
    openEntry(randomHistory[randomHistoryIndex], settings.pillMode === 'red', true, 'next');
    return;
  }
  queuedRandomNextId = null;
  const picked = consumeNextRandomEntry(pool, app.currentId) || pool[0];
  if (!picked) return;
  randomHistory.push(picked.id);
  randomHistoryIndex = randomHistory.length - 1;
  openEntry(picked.id, settings.pillMode === 'red', true, 'next');
}

function stepPrevRandomEntry() {
  if (randomHistoryIndex <= 0) {
    showToast('첫 번째 무작위 기록입니다.');
    return false;
  }
  randomHistoryIndex -= 1;
  openEntry(randomHistory[randomHistoryIndex], settings.pillMode === 'red', true, 'prev');
  return true;
}

function findListEntryCard(entryId) {
  if (!mainEl || typeof mainEl.querySelectorAll !== 'function' || !entryId) return null;
  const triggers = mainEl.querySelectorAll('[data-action="open-entry"]');
  let targetEl = null;
  for (const el of triggers || []) {
    if (el?.dataset?.entryId === entryId) {
      targetEl = el;
      break;
    }
  }
  return targetEl?.closest?.('.entry-row, .plate-tile') || targetEl || null;
}

function openEntry(id, withTransition = false, pushHistory = true, enterDir = null) {
  const resolvedId = LEGACY_ENTRY_ID_MAP[id] || id;
  if (!isEntryAccessible(ENTRY_MAP.get(resolvedId))) return;
  const wasInList = !app.activeEntryId && app.activeTab === 'index';
  const prevId = app.activeEntryId;
  if (wasInList) capturePillScrolls();
  if (!app.activeEntryId && app.activeTab in tabScrollY) {
    tabScrollY[app.activeTab] = window.scrollY || 0;
  }
  const sourceTop = wasInList ? findListEntryCard(resolvedId)?.getBoundingClientRect?.()?.top : null;
  if (prevId !== resolvedId) {
    detailPillScroll.entryId = resolvedId;
    detailPillScroll.red = 0;
    detailPillScroll.blue = 0;
  }
  app.activeEntryId = resolvedId;
  app.currentId = resolvedId;
  pendingDetailEnterDir = enterDir || (wasInList ? 'open' : (prevId && prevId !== resolvedId ? 'next' : null));
  if (app.activeTab in tabEntryIds) {
    tabEntryIds[app.activeTab] = resolvedId;
    if (wasInList) {
      tabOpenedEntryIds[app.activeTab] = resolvedId;
      tabOpenedEntryContext[app.activeTab] = {
        id: resolvedId,
        cardTop: Number.isFinite(sourceTop) ? sourceTop : null,
        pillMode: settings.pillMode,
        viewMode: dictionaryViewMode,
        density: dictionaryGridDensity,
        galleryPage: app.galleryPage
      };
    }
  }
  if (pushHistory && window.history?.pushState) {
    try { history.pushState({ entryId: resolvedId, tab: app.activeTab }, '', window.location.pathname + window.location.search); } catch {}
  }
  render(0);
  if (withTransition) triggerVhsTransition();
}

let scrollRestoreToken = 0;
let cancelScrollRestoreBound = false;

function bindCancelScrollRestoreListeners() {
  if (cancelScrollRestoreBound || typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
  cancelScrollRestoreBound = true;
  const cancel = () => { scrollRestoreToken += 1; };
  window.addEventListener('wheel', cancel, { passive: true });
  window.addEventListener('touchstart', cancel, { passive: true });
  window.addEventListener('pointerdown', cancel, { passive: true });
}

function scrollToListEntry(entryId, desiredViewportTop = null) {
  const targetCard = findListEntryCard(entryId);
  if (!targetCard || typeof targetCard.getBoundingClientRect !== 'function') return false;
  if (typeof window === 'undefined') return false;
  bindCancelScrollRestoreListeners();
  const token = ++scrollRestoreToken;

  const getDesiredTop = (rectHeight) => {
    const headerH = document.querySelector?.('header')?.getBoundingClientRect?.()?.height || 56;
    const navH = document.querySelector?.('nav[aria-label="주 메뉴"]')?.getBoundingClientRect?.()?.height || 64;
    const viewportH = window.innerHeight || 800;
    const usableH = Math.max(200, viewportH - headerH - navH);
    const centeredTop = headerH + Math.max(16, (usableH - rectHeight) / 2);
    if (!Number.isFinite(desiredViewportTop)) return centeredTop;
    const minTop = headerH + 8;
    const maxTop = Math.max(minTop, viewportH - navH - rectHeight - 8);
    return Math.min(maxTop, Math.max(minTop, desiredViewportTop));
  };

  const alignStep = () => {
    if (token !== scrollRestoreToken || app.activeEntryId || app.activeTab !== 'index' || !targetCard.isConnected) {
      return false;
    }
    const rect = targetCard.getBoundingClientRect();
    const desiredTop = getDesiredTop(rect.height || 0);
    const delta = rect.top - desiredTop;
    if (Math.abs(delta) <= 2) {
      tabScrollY[app.activeTab] = window.scrollY ?? window.pageYOffset ?? 0;
      return false;
    }
    const currentScroll = window.scrollY ?? window.pageYOffset ?? 0;
    const targetTop = Math.max(0, currentScroll + delta);
    window.scrollTo?.({ top: targetTop, behavior: 'instant' });
    const afterScroll = window.scrollY ?? window.pageYOffset ?? targetTop;
    tabScrollY[app.activeTab] = afterScroll;
    return Math.abs(afterScroll - currentScroll) >= 0.5;
  };

  for (let i = 0; i < 4; i += 1) {
    if (!alignStep()) break;
  }

  if (typeof requestAnimationFrame === 'function') {
    let frameCount = 0;
    const minFrames = 3;
    const maxFrames = 8;
    const settleFrame = () => {
      if (token !== scrollRestoreToken || app.activeEntryId || app.activeTab !== 'index' || !targetCard.isConnected) {
        return;
      }
      frameCount += 1;
      const moved = alignStep();
      if (frameCount < maxFrames && (moved || frameCount < minFrames)) {
        requestAnimationFrame(settleFrame);
      }
    };
    requestAnimationFrame(settleFrame);
  }
  return true;
}

function renderAfterDetailClose(lastEntryId, openedEntryId, openedContext = null) {
  let targetGalleryPage = app.galleryPage;
  if (app.activeTab === 'index' && dictionaryViewMode === 'grid' && lastEntryId) {
    const accessible = getDictionaryFilteredLists().list.filter(isEntryAccessible);
    const idx = accessible.findIndex((e) => e.id === lastEntryId);
    if (idx >= 0) {
      targetGalleryPage = Math.floor(idx / getGalleryPageSize()) + 1;
      app.galleryPage = targetGalleryPage;
    }
  }
  const viewChanged = Boolean(
    openedContext && (
      openedContext.pillMode !== settings.pillMode
      || openedContext.viewMode !== dictionaryViewMode
      || openedContext.density !== dictionaryGridDensity
      || (dictionaryViewMode === 'grid' && openedContext.galleryPage !== targetGalleryPage)
    )
  );
  const movedEntry = Boolean(lastEntryId && (!openedEntryId || lastEntryId !== openedEntryId || viewChanged));
  render(0, { skipScroll: true });
  if (app.activeTab === 'index' && lastEntryId) {
    if (movedEntry) {
      if (scrollToListEntry(lastEntryId)) return;
    } else if (scrollToListEntry(lastEntryId, openedContext?.cardTop ?? null)) {
      return;
    }
  }
  if (typeof window !== 'undefined') {
    window.scrollTo?.({ top: tabScrollY[app.activeTab] || 0, behavior: 'instant' });
  }
}

function closeEntryPage(fromPopState = false) {
  if (!app.activeEntryId) return;
  const lastEntryId = app.activeEntryId;
  const openedEntryId = app.activeTab === 'random'
    ? null
    : (app.activeTab in tabOpenedEntryIds ? tabOpenedEntryIds[app.activeTab] : null);
  const openedContext = app.activeTab === 'random'
    ? null
    : (app.activeTab in tabOpenedEntryContext ? tabOpenedEntryContext[app.activeTab] : null);
  app.activeEntryId = null;
  detailPillScroll.entryId = null;
  detailPillScroll.red = 0;
  detailPillScroll.blue = 0;
  if (app.activeTab in tabEntryIds) {
    tabEntryIds[app.activeTab] = null;
    tabOpenedEntryIds[app.activeTab] = null;
    tabOpenedEntryContext[app.activeTab] = null;
  }
  if (app.activeTab === 'random') {
    app.activeTab = 'index';
  }
  if (!fromPopState && window.history?.replaceState) {
    try { history.replaceState({ tab: app.activeTab }, '', window.location.pathname + window.location.search); } catch {}
  }
  renderAfterDetailClose(lastEntryId, openedEntryId, openedContext);
  if (settings.pillMode === 'red') triggerVhsTransition();
}

function switchTab(tab) {
  if (!app.activeEntryId && app.activeTab === 'index') {
    capturePillScrolls();
  }
  if (tab === 'random') {
    if (!app.activeEntryId && app.activeTab in tabScrollY) {
      tabScrollY[app.activeTab] = window.scrollY || 0;
    }
    app.activeTab = 'random';
    if (randomHistoryIndex >= 0 && app.activeEntryId && app.currentId === randomHistory[randomHistoryIndex]) {
      drawNextRandomEntry();
    } else if (randomHistoryIndex >= 0 && isEntryAccessible(ENTRY_MAP.get(randomHistory[randomHistoryIndex]))) {
      openEntry(randomHistory[randomHistoryIndex], settings.pillMode === 'red', true);
    } else {
      drawNextRandomEntry();
    }
    return;
  }
  if (tab === app.activeTab) {
    if (app.activeEntryId) {
      closeEntryPage();
    } else {
      window.scrollTo({ top: 0, behavior: settings.animations ? 'smooth' : 'auto' });
    }
    return;
  }
  if (!app.activeEntryId && app.activeTab in tabScrollY) {
    tabScrollY[app.activeTab] = window.scrollY || 0;
  }
  app.activeTab = tab;
  const remembered = tab in tabEntryIds ? tabEntryIds[tab] : null;
  const rememberedEntry = remembered && isEntryAccessible(ENTRY_MAP.get(remembered)) ? remembered : null;
  const cleanUrl = window.location.pathname + window.location.search;
  if (tab === 'index' && rememberedEntry) {
    const openedEntryId = tabOpenedEntryIds.index || null;
    const openedContext = tabOpenedEntryContext.index || null;
    app.activeEntryId = null;
    tabEntryIds.index = null;
    tabOpenedEntryIds.index = null;
    tabOpenedEntryContext.index = null;
    if (window.history?.pushState) {
      try { history.pushState({ tab }, '', cleanUrl); } catch {}
    }
    renderAfterDetailClose(rememberedEntry, openedEntryId, openedContext);
  } else {
    app.activeEntryId = rememberedEntry;
    if (app.activeEntryId) {
      app.currentId = app.activeEntryId;
      if (window.history?.pushState) {
        try { history.pushState({ entryId: app.activeEntryId, tab }, '', cleanUrl); } catch {}
      }
      render(0);
    } else {
      if (window.history?.pushState) {
        try { history.pushState({ tab }, '', cleanUrl); } catch {}
      }
      render(tabScrollY[tab] || 0);
    }
  }
  if (settings.pillMode === 'red') triggerVhsTransition();
}

function captureVisibleListAnchor() {
  if (!mainEl || typeof mainEl.querySelectorAll !== 'function' || typeof window === 'undefined') return null;
  const headerH = document.querySelector?.('header')?.getBoundingClientRect?.()?.height || 56;
  const navH = document.querySelector?.('nav[aria-label="주 메뉴"]')?.getBoundingClientRect?.()?.height || 64;
  const viewportH = window.innerHeight || 800;
  const targetY = headerH + 36;
  const cards = mainEl.querySelectorAll('.plate-tile, .entry-row');
  let best = null;
  let bestDist = Infinity;
  for (const card of cards || []) {
    const trigger = card.querySelector?.('[data-action="open-entry"]');
    const entryId = trigger?.dataset?.entryId;
    if (!entryId || typeof card.getBoundingClientRect !== 'function') continue;
    const rect = card.getBoundingClientRect();
    if (rect.bottom <= headerH + 8 || rect.top >= viewportH - navH - 8) continue;
    const dist = Math.abs(rect.top - targetY);
    if (dist < bestDist) {
      bestDist = dist;
      best = { entryId, top: rect.top };
    }
  }
  return best;
}

const detailPillScroll = { entryId: null, red: 0, blue: 0 };

function switchPill(mode) {
  if (settings.pillMode === mode) return;
  markModeHintSeen();
  const prevMode = settings.pillMode;
  const keepY = window.scrollY || 0;
  const inDetail = Boolean(app.activeEntryId);
  const inIndex = !inDetail && app.activeTab === 'index';
  const anchor = inIndex && keepY > 2 ? captureVisibleListAnchor() : null;
  let restoreY = keepY;
  if (inDetail) {
    if (detailPillScroll.entryId !== app.activeEntryId) {
      detailPillScroll.entryId = app.activeEntryId;
      detailPillScroll.red = 0;
      detailPillScroll.blue = 0;
    }
    detailPillScroll[prevMode] = keepY;
    restoreY = detailPillScroll[mode] || 0;
  }
  settings = saveSettings({ ...settings, pillMode: mode });
  applySettingsToDocument(settings);
  if (anchor) {
    render(0, { skipScroll: true });
    if (!scrollToListEntry(anchor.entryId, anchor.top)) {
      window.scrollTo?.({ top: keepY, behavior: 'instant' });
    }
  } else {
    render(inDetail ? restoreY : keepY);
  }
  triggerVhsTransition();
}

const SESSION_TAB_KEY = 'archive0-session-tab-v1';

function render(scrollTopTarget = 0, { skipScroll = false } = {}) {
  scrollRestoreToken += 1;
  try { sessionStorage.setItem(SESSION_TAB_KEY, app.activeTab); } catch {}
  if (app.activeEntryId) renderDetailView(mainEl);
  else if (app.activeTab === 'index') renderIndexView(mainEl);
  else if (app.activeTab === 'settings') renderSettingsView(mainEl);
  syncLoadedImages();
  syncHeaderAndNav();
  syncWakeLock();
  syncSurveillanceInterval();
  suppressDetailFabReveal(180);
  if (!skipScroll) {
    if (scrollTopTarget > 0) {
      requestAnimationFrame(() => window.scrollTo({ top: scrollTopTarget, behavior: 'auto' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }
}

// Hash Routing (#entry/<id>, legacy #entry=<id>, and tab hashes)
function applyHashLocation(hashStr) {
  const h = String(hashStr || '').replace(/^#/, '');
  if (!h) return;
  if (h === 'mode=blue' || h === 'mode=red') {
    settings = saveSettings({ ...settings, pillMode: h.slice(5) });
    applySettingsToDocument(settings);
    return;
  }
  if (h === 'gallery') {
    app.activeTab = 'index';
    app.activeEntryId = null;
    dictionaryViewMode = 'grid';
    saveDictionaryViewMode('grid');
    return;
  }
  if (h === 'library' || h === 'bookmarks') {
    app.activeTab = 'index';
    app.readStatus = 'bookmarked';
    app.activeEntryId = null;
    return;
  }
  if (['index', 'settings'].includes(h)) {
    app.activeTab = h;
    app.activeEntryId = null;
    return;
  }
  if (h === 'random') {
    app.activeTab = 'random';
    app.activeEntryId = null;
    return;
  }
  let eid = '';
  if (h.startsWith('entry/')) eid = h.slice(6);
  else if (h.startsWith('entry=')) eid = h.slice(6);
  const resolved = LEGACY_ENTRY_ID_MAP[eid] || eid;
  if (resolved && isEntryAccessible(ENTRY_MAP.get(resolved))) {
    if (app.activeTab === 'random') app.activeTab = 'index';
    app.activeEntryId = resolved;
    app.currentId = resolved;
  }
}

window.addEventListener('popstate', (event) => {
  const state = event?.state;
  displayMenuOpen = false;
  searchScopeMenuOpen = false;
  if (state?.entryId && isEntryAccessible(ENTRY_MAP.get(state.entryId))) {
    if (state.tab) app.activeTab = state.tab;
    openEntry(state.entryId, settings.pillMode === 'red', false);
  } else if (state?.tab && ['index', 'random', 'settings'].includes(state.tab)) {
    const prevEntryId = app.activeEntryId;
    const prevTab = app.activeTab;
    const openedEntryId = prevTab === 'random'
      ? null
      : (state.tab in tabOpenedEntryIds ? tabOpenedEntryIds[state.tab] : null);
    const openedContext = prevTab === 'random'
      ? null
      : (state.tab in tabOpenedEntryContext ? tabOpenedEntryContext[state.tab] : null);
    app.activeTab = state.tab;
    app.activeEntryId = null;
    if (state.tab in tabEntryIds) {
      tabEntryIds[state.tab] = null;
      tabOpenedEntryIds[state.tab] = null;
      tabOpenedEntryContext[state.tab] = null;
    }
    if (state.tab === 'random' && randomHistoryIndex >= 0 && isEntryAccessible(ENTRY_MAP.get(randomHistory[randomHistoryIndex]))) {
      app.activeEntryId = randomHistory[randomHistoryIndex];
      app.currentId = app.activeEntryId;
      render(0);
      if (settings.pillMode === 'red') triggerVhsTransition();
      return;
    }
    if (prevEntryId && state.tab === 'index') {
      renderAfterDetailClose(prevEntryId, openedEntryId, openedContext);
    } else {
      render(tabScrollY[state.tab] || 0);
    }
    if (settings.pillMode === 'red') triggerVhsTransition();
  } else if (app.activeEntryId) {
    closeEntryPage(true);
  }
});

window.addEventListener('hashchange', () => {
  const prevTab = app.activeTab;
  const prevEntry = app.activeEntryId;
  const prevReadStatus = app.readStatus;
  applyHashLocation(window.location.hash);
  if (app.activeTab === 'random' && !app.activeEntryId) {
    initRandomLanding();
  }
  if (app.activeTab !== prevTab || app.activeEntryId !== prevEntry || app.readStatus !== prevReadStatus) {
    render(0);
  }
});

// Detail FAB Stack (scroll + wheel + touchmove; always reveals list button even on short pages)
let detailFabHideTimer = 0;
let suppressFabRevealUntil = 0;

function clearDetailFabTimer() {
  if (detailFabHideTimer) { clearTimeout(detailFabHideTimer); detailFabHideTimer = 0; }
}

function setDetailFabVisible(visible) {
  if (!fabStackEl) return;
  fabStackEl.classList.toggle('is-scroll-visible', Boolean(visible));
}

function suppressDetailFabReveal(ms = 180) {
  suppressFabRevealUntil = Date.now() + ms;
  clearDetailFabTimer();
  setDetailFabVisible(false);
}

function syncDetailScrollButtons() {
  if (!fabStackEl || !btnScrollTop || !btnScrollBottom) return;
  if (btnFabList) btnFabList.classList.toggle('hidden', app.activeTab === 'random');
  if (!app.activeEntryId) {
    setDetailFabVisible(false);
    return;
  }
  const docHeight = Math.max(document.documentElement.scrollHeight || 0, document.body.scrollHeight || 0);
  const winH = window.innerHeight || 0;
  const sy = window.scrollY ?? window.pageYOffset ?? 0;
  const atTop = sy <= 16;
  const atBottom = docHeight <= winH + 16 || sy + winH >= docHeight - 24;
  btnScrollTop.classList.toggle('is-edge', atTop);
  btnScrollBottom.classList.toggle('is-edge', atBottom);
}

function revealDetailFabsOnScroll() {
  if (!app.activeEntryId) return;
  if (Date.now() < suppressFabRevealUntil) return;
  syncDetailScrollButtons();
  setDetailFabVisible(true);
  clearDetailFabTimer();
  detailFabHideTimer = setTimeout(() => {
    detailFabHideTimer = 0;
    setDetailFabVisible(false);
  }, 1200);
}

let railLastScrollY = typeof window !== 'undefined' ? (window.scrollY || 0) : 0;
let railOffset = 0;
let railVelocity = 0;
let railRafId = 0;
let railLastFrameTs = 0;

function resetRailTension() {
  if (railRafId) {
    cancelAnimationFrame(railRafId);
    railRafId = 0;
  }
  railOffset = 0;
  railVelocity = 0;
  railLastFrameTs = 0;
  railLastScrollY = typeof window !== 'undefined' ? (window.scrollY || 0) : 0;
  const rail = typeof document !== 'undefined' ? document.getElementById('index-filter-rail') : null;
  if (rail) rail.style.transform = '';
}

function stepRailTension(ts) {
  const rail = document.getElementById('index-filter-rail');
  if (!rail || app.activeEntryId || app.activeTab !== 'index' || !shouldAnimate() || window.innerWidth < 1760) {
    resetRailTension();
    return;
  }
  const dt = Math.min(0.05, Math.max(0.001, railLastFrameTs ? (ts - railLastFrameTs) / 1000 : 0.016));
  railLastFrameTs = ts;
  // Critically damped spring (zeta ≈ 0.93) for weighted archival return without bouncy overshoot
  const accel = -140 * railOffset - 22 * railVelocity;
  railVelocity += accel * dt;
  railOffset += railVelocity * dt;
  if (railOffset > 10) {
    railOffset = 10;
    if (railVelocity > 0) railVelocity *= -0.1;
  } else if (railOffset < -10) {
    railOffset = -10;
    if (railVelocity < 0) railVelocity *= -0.1;
  }
  if (Math.abs(railOffset) < 0.04 && Math.abs(railVelocity) < 0.1) {
    rail.style.transform = '';
    railOffset = 0;
    railVelocity = 0;
    railLastFrameTs = 0;
    railRafId = 0;
    return;
  }
  rail.style.transform = `translate3d(0, ${railOffset.toFixed(2)}px, 0)`;
  railRafId = requestAnimationFrame(stepRailTension);
}

function updateRailTensionOnScroll() {
  const curY = window.scrollY || 0;
  const dy = curY - railLastScrollY;
  railLastScrollY = curY;
  if (app.activeEntryId || app.activeTab !== 'index' || !shouldAnimate() || window.innerWidth < 1760) {
    if (railOffset || railRafId) resetRailTension();
    return;
  }
  const rail = document.getElementById('index-filter-rail');
  if (!rail || Math.abs(dy) < 0.5) return;
  const impulse = Math.max(-180, Math.min(180, dy));
  railVelocity += -impulse * 1.15;
  railVelocity = Math.max(-220, Math.min(220, railVelocity));
  railOffset = Math.max(-10, Math.min(10, railOffset + -impulse * 0.04));
  if (!railRafId) {
    railLastFrameTs = 0;
    railRafId = requestAnimationFrame(stepRailTension);
  }
}

window.addEventListener('scroll', () => {
  syncDetailScrollButtons();
  revealDetailFabsOnScroll();
  updateRailTensionOnScroll();
}, { passive: true });

window.addEventListener('wheel', (event) => {
  if (!app.activeEntryId || isOverlayOpen()) return;
  if (Math.abs(event.deltaY) > 2) {
    revealDetailFabsOnScroll();
  }
}, { passive: true });

function toggleEntryRead(entryId) {
  if (!entryId) return;
  const idx = userState.readIds.indexOf(entryId);
  if (idx >= 0) userState.readIds.splice(idx, 1);
  else userState.readIds.push(entryId);
  const nowRead = idx < 0;
  saveUserState();
  syncHeaderAndNav();
  if (!app.activeEntryId && app.activeTab === 'index' && (app.readStatus === 'read' || app.readStatus === 'unread')) {
    updateDictionaryResults({ resetPage: false });
  } else {
    document.querySelectorAll(`[data-action="toggle-card-read"][data-entry-id="${CSS?.escape ? CSS.escape(entryId) : entryId}"]`).forEach((btn) => {
      btn.classList.toggle('active', nowRead);
      btn.setAttribute('aria-pressed', nowRead ? 'true' : 'false');
      btn.setAttribute('aria-label', nowRead ? '열람 완료 해제' : '열람 완료 표시');
      btn.title = nowRead ? '열람 완료됨 (클릭 시 해제)' : '열람 완료 표시';
    });
  }
  showToast(nowRead ? '열람 완료' : '열람 해제');
}

function toggleEntryBookmark(entryId) {
  if (!entryId) return;
  const idx = userState.bookmarks.indexOf(entryId);
  if (idx >= 0) userState.bookmarks.splice(idx, 1);
  else userState.bookmarks.push(entryId);
  const nowBm = idx < 0;
  saveUserState();
  syncHeaderAndNav();
  if (!app.activeEntryId && app.activeTab === 'index' && app.readStatus === 'bookmarked') {
    updateDictionaryResults({ resetPage: false });
  } else {
    document.querySelectorAll(`[data-action="toggle-card-bookmark"][data-entry-id="${CSS?.escape ? CSS.escape(entryId) : entryId}"]`).forEach((btn) => {
      btn.classList.toggle('active', nowBm);
      btn.setAttribute('aria-pressed', nowBm ? 'true' : 'false');
      btn.setAttribute('aria-label', nowBm ? '즐겨찾기 해제' : '즐겨찾기 추가');
      btn.title = nowBm ? '즐겨찾기 해제' : '즐겨찾기 추가';
      btn.innerHTML = icon(nowBm ? 'bookmark-check' : 'bookmark');
    });
    const bmChip = document.querySelector('#index-filter-bar [data-action="set-index-status"][data-status="bookmarked"]');
    if (bmChip) {
      bmChip.textContent = `즐겨찾기 (${userState.bookmarks.length})`;
    }
    const bmRailBtn = document.querySelector('#index-filter-rail [data-action="set-index-status"][data-status="bookmarked"]');
    if (bmRailBtn) {
      bmRailBtn.textContent = `즐겨찾기 (${userState.bookmarks.length})`;
    }
  }
  showToast(nowBm ? '즐겨찾기에 저장' : '즐겨찾기 해제');
}

// Single document-level event delegation ([data-action] / [data-tab])
document.addEventListener('click', (event) => {
  if (Date.now() < suppressPillClickUntil && event.target?.closest?.('.pill-row')) {
    return;
  }

  const tabBtn = event.target?.closest?.('[data-tab]');
  if (tabBtn) {
    displayMenuOpen = false;
    searchScopeMenuOpen = false;
    switchTab(tabBtn.dataset.tab);
    return;
  }

  const actionEl = event.target?.closest?.('[data-action]');
  if (!actionEl) {
    if (displayMenuOpen || searchScopeMenuOpen) {
      displayMenuOpen = false;
      searchScopeMenuOpen = false;
      syncSortAndViewControls();
    }
    return;
  }
  const action = actionEl.dataset.action;
  if (displayMenuOpen && action !== 'toggle-display-menu' && action !== 'set-sort' && action !== 'set-dict-view') {
    displayMenuOpen = false;
    syncSortAndViewControls();
  }
  if (searchScopeMenuOpen && action !== 'toggle-scope-menu' && action !== 'set-search-scope') {
    searchScopeMenuOpen = false;
    syncSortAndViewControls();
  }

  if (action === 'open-settings') {
    if (!app.activeEntryId && app.activeTab in tabScrollY) {
      tabScrollY[app.activeTab] = window.scrollY || 0;
    }
    app.activeTab = 'settings';
    app.activeEntryId = null;
    if (window.history?.pushState) {
      try { history.pushState({ tab: 'settings' }, '', window.location.pathname + window.location.search); } catch {}
    }
    render(tabScrollY.settings || 0);
  } else if (action === 'header-title') {
    if (app.activeTab === 'settings') {
      app.activeTab = 'index';
      app.activeEntryId = null;
      render(tabScrollY.index || 0);
      return;
    }
    if (app.activeEntryId) closeEntryPage();
    else if (app.activeTab !== 'index') switchTab('index');
    else window.scrollTo({ top: 0, behavior: settings.animations ? 'smooth' : 'auto' });
  } else if (action === 'toggle-pill') {
    switchPill(settings.pillMode === 'red' ? 'blue' : 'red');
  } else if (action === 'toggle-read') {
    toggleEntryRead(app.currentId);
  } else if (action === 'toggle-bookmark') {
    toggleEntryBookmark(app.currentId);
  } else if (action === 'toggle-card-read') {
    event.preventDefault();
    event.stopPropagation();
    toggleEntryRead(actionEl.dataset.entryId);
  } else if (action === 'toggle-card-bookmark') {
    event.preventDefault();
    event.stopPropagation();
    toggleEntryBookmark(actionEl.dataset.entryId);
  } else if (action === 'open-entry') {
    if (isOverlayOpen() || Date.now() < suppressBackgroundClickUntil) return;
    const rawId = actionEl.dataset.entryId;
    const target = ENTRY_MAP.get(LEGACY_ENTRY_ID_MAP[rawId] || rawId);
    if (isEntryAccessible(target)) {
      if (app.activeTab === 'random') {
        if (randomHistoryIndex < randomHistory.length - 1) {
          randomHistory = randomHistory.slice(0, randomHistoryIndex + 1);
        }
        if (randomHistory[randomHistoryIndex] !== target.id) {
          randomHistory.push(target.id);
          randomHistoryIndex = randomHistory.length - 1;
        }
        recordRandomExposure(target.id);
      }
      openEntry(target.id, settings.pillMode === 'red');
    } else showToast(`${target?.nameKo || '해당'} 항목은 수록 예정입니다.`);
  } else if (action === 'filter-by-tag') {
    if (isOverlayOpen() || Date.now() < suppressBackgroundClickUntil) return;
    const tag = actionEl.dataset.tag || 'all';
    const fromGroup = devMode ? getEntryVisibilityGroup(ENTRY_MAP.get(app.currentId)) : 'visible';
    const mappedRegion = tag && tag !== 'all' ? CULTURE_TO_REGION.get(tag) : null;
    app.query = '';
    app.searchScope = 'all';
    if (mappedRegion) {
      app.region = mappedRegion;
      app.culture = getRegionSubCultures(mappedRegion).includes(tag) ? tag : 'all';
      app.tags = [];
    } else {
      app.region = 'all';
      app.culture = 'all';
      app.tags = tag && tag !== 'all' ? [tag] : [];
    }
    app.caseType = 'all';
    app.readStatus = fromGroup === 'hold' ? 'hold' : (fromGroup === 'hidden' ? 'hidden' : 'all');
    app.galleryPage = 1;
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = 0;
    app.activeEntryId = null;
    app.activeTab = 'index';
    tabEntryIds.index = null;
    tabOpenedEntryIds.index = null;
    tabOpenedEntryContext.index = null;
    savedPillScrolls.indexFilter = 0;
    if (window.history?.pushState) {
      try { history.pushState({ tab: 'index' }, '', window.location.pathname + window.location.search); } catch {}
    }
    render(0);
    if (settings.pillMode === 'red') triggerVhsTransition();
  } else if (action === 'nav-entry') {
    if (isOverlayOpen() || Date.now() < suppressBackgroundClickUntil) return;
    markPageHintSeen();
    const enterDir = (actionEl.classList?.contains('prev') || actionEl.classList?.contains('is-prev')) ? 'prev' : 'next';
    openEntry(actionEl.dataset.entryId, settings.pillMode === 'red', true, enterDir);
  } else if (action === 'close-detail') {
    suppressDetailFabReveal(180);
    closeEntryPage();
  } else if (action === 'scroll-top') {
    window.scrollTo({ top: 0, behavior: settings.animations ? 'smooth' : 'auto' });
    revealDetailFabsOnScroll();
  } else if (action === 'scroll-bottom') {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: settings.animations ? 'smooth' : 'auto' });
    revealDetailFabsOnScroll();
  } else if (action === 'select-blue-plate') {
    event.preventDefault();
    event.stopPropagation();
    const id = actionEl.dataset.entryId || app.activeEntryId;
    const entry = ENTRY_MAP.get(id);
    const bluePlates = getBluePlates(entry);
    const idx = Number(actionEl.dataset.idx);
    if (!entry || !Number.isInteger(idx) || idx < 0 || idx >= bluePlates.length) return;
    if ((activeBluePlateIdx.get(id) || 0) === idx) return;
    activeBluePlateIdx.set(id, idx);
    const plate = bluePlates[idx];
    const fig = actionEl.closest('.blue-figure');
    const stage = fig?.querySelector('.blue-plate-stage');
    const zoomBtn = stage?.querySelector('.archival-plate');
    const img = zoomBtn?.querySelector('img');
    const fullCap = `${entry.nameKo} — ${plate.caption || ''}`.replace(/\s+—\s*$/, '');
    if (stage) {
      if (bluePlates.length <= 1) {
        const ar = getPlateArValue(plate.image);
        if (ar) stage.style.setProperty('--plate-ar', ar);
      }
      stage.querySelectorAll('.blue-plate-tab').forEach((tab) => {
        const isActive = Number(tab.dataset.idx) === idx;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }
    if (zoomBtn) {
      zoomBtn.dataset.src = plate.image;
      zoomBtn.dataset.caption = fullCap;
      zoomBtn.removeAttribute('data-img-error');
      if (loadedImageSrcs.has(plate.image)) zoomBtn.removeAttribute('data-img-loading');
      else zoomBtn.setAttribute('data-img-loading', '1');
    }
    if (img) {
      const dims = PLATE_DIMS[plate.image];
      if (Array.isArray(dims) && dims[0] > 0 && dims[1] > 0) {
        img.width = dims[0];
        img.height = dims[1];
      }
      img.alt = plate.caption || entry.nameKo;
      img.dataset.trackSrc = plate.image;
      delete img.dataset.imgRetried;
      img.src = getMediaUrl(plate.image);
      if (img.complete && img.naturalWidth > 0) markImageLoaded(img);
    }
    if (fig) {
      let capEl = fig.querySelector('.blue-caption');
      if (plate.caption) {
        if (!capEl) {
          capEl = document.createElement('figcaption');
          capEl.className = 'blue-caption';
          fig.appendChild(capEl);
        }
        capEl.textContent = plate.caption;
      } else if (capEl) {
        capEl.remove();
      }
    }
  } else if (action === 'zoom-plate') {
    if (isOverlayOpen() || Date.now() < suppressBackgroundClickUntil) return;
    openPlateLightbox(actionEl.dataset.src, actionEl.dataset.caption || '', actionEl);
  } else if (action === 'lightbox-prev') {
    event.preventDefault();
    event.stopPropagation();
    navigatePlateLightbox(-1);
  } else if (action === 'lightbox-next') {
    event.preventDefault();
    event.stopPropagation();
    navigatePlateLightbox(1);
  } else if (action === 'close') {
    event.preventDefault();
    event.stopPropagation();
    closeModalWithZoom();
  } else if (action === 'retry-entry-detail') {
    const id = actionEl.dataset.entryId || app.activeEntryId;
    if (id) {
      detailLoadFailed.delete(id);
      render(window.scrollY || 0, { skipScroll: true });
    }
  } else if (action === 'clear-search') {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = 0;
    app.query = '';
    const input = document.getElementById('index-search');
    if (input) { input.value = ''; input.focus(); }
    updateDictionaryResults();
  } else if (action === 'clear-filters') {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = 0;
    app.query = '';
    app.searchScope = 'all';
    app.region = 'all';
    app.culture = 'all';
    app.caseType = 'all';
    app.readStatus = 'all';
    app.tags = [];
    app.galleryPage = 1;
    savedPillScrolls.indexFilter = 0;
    tabOpenedEntryIds.index = null;
    tabOpenedEntryContext.index = null;
    searchScopeMenuOpen = false;
    if (isOverlayOpen()) updateFilterModalInPlace('index');
    renderIndexView(mainEl);
  } else if (action === 'toggle-scope-menu') {
    displayMenuOpen = false;
    searchScopeMenuOpen = !searchScopeMenuOpen;
    syncSortAndViewControls();
    if (!searchScopeMenuOpen && event.detail > 0) actionEl.blur();
  } else if (action === 'set-search-scope') {
    const nextScope = ['all', 'title', 'body'].includes(actionEl.dataset.scope) ? actionEl.dataset.scope : 'all';
    app.searchScope = nextScope;
    searchScopeMenuOpen = false;
    updateDictionaryResults();
    if (event.detail > 0) document.getElementById('search-scope-btn')?.blur();
  } else if (action === 'open-index-filter') {
    openIndexFilterModal();
  } else if (action === 'set-index-status') {
    const rawStatus = actionEl.dataset.status || 'all';
    if (isDevOnlyStatus(rawStatus) && !devMode) return;
    const nextStatus = rawStatus !== 'all' && app.readStatus === rawStatus ? 'all' : rawStatus;
    const prevPoolKey = isDevOnlyStatus(app.readStatus) ? app.readStatus : 'visible';
    const nextPoolKey = isDevOnlyStatus(nextStatus) ? nextStatus : 'visible';
    app.readStatus = nextStatus;
    if (prevPoolKey !== nextPoolKey) {
      const pool = getSourcePoolForStatus(nextStatus);
      if (app.region !== 'all' && !pool.some((e) => matchesRegionAndCulture(e, app.region, 'all'))) {
        app.region = 'all';
        app.culture = 'all';
      } else if (app.culture !== 'all' && !pool.some((e) => matchesRegionAndCulture(e, app.region, app.culture))) {
        app.culture = 'all';
      }
      if (app.caseType !== 'all' && !pool.some((e) => e.caseType === app.caseType)) app.caseType = 'all';
      app.tags = (app.tags || []).filter((t) => pool.some((e) => (e.tags || []).includes(t)));
    }
    if (isOverlayOpen()) updateFilterModalInPlace('index');
    updateDictionaryResults();
  } else if (action === 'set-index-region' || action === 'set-region') {
    const rawRegion = actionEl.dataset.region || 'all';
    const nextRegion = rawRegion !== 'all' && app.region === rawRegion ? 'all' : rawRegion;
    if (nextRegion !== app.region) app.culture = 'all';
    app.region = nextRegion;
    if (isOverlayOpen()) updateFilterModalInPlace('index');
    updateDictionaryResults();
  } else if (action === 'set-index-culture') {
    const rawCulture = actionEl.dataset.culture || 'all';
    app.culture = rawCulture !== 'all' && app.culture === rawCulture ? 'all' : rawCulture;
    if (isOverlayOpen()) updateFilterModalInPlace('index');
    updateDictionaryResults();
  } else if (action === 'set-index-case-type' || action === 'set-case-type') {
    const rawCaseType = actionEl.dataset.caseType || 'all';
    app.caseType = rawCaseType !== 'all' && app.caseType === rawCaseType ? 'all' : rawCaseType;
    if (isOverlayOpen()) updateFilterModalInPlace('index');
    updateDictionaryResults();
  } else if (action === 'set-index-tag' || action === 'toggle-tag') {
    if (actionEl.disabled) return;
    const nextTag = actionEl.dataset.tag || 'all';
    app.tags = toggleFilterTag(app.tags, nextTag);
    if (isOverlayOpen()) updateFilterModalInPlace('index');
    updateDictionaryResults();
  } else if (action === 'toggle-display-menu') {
    searchScopeMenuOpen = false;
    displayMenuOpen = !displayMenuOpen;
    syncSortAndViewControls();
    if (!displayMenuOpen && event.detail > 0) actionEl.blur();
  } else if (action === 'set-sort') {
    const nextSort = actionEl.dataset.sort;
    app.sort = nextSort === 'ko' || nextSort === 'seq' ? nextSort : 'en';
    saveDictionarySort(app.sort);
    displayMenuOpen = false;
    updateDictionaryResults();
    if (event.detail > 0) document.getElementById('display-menu-btn')?.blur();
  } else if (action === 'set-dict-view') {
    const viewOpt = actionEl.dataset.view;
    const prevWasGrid = dictionaryViewMode === 'grid';
    const prevPageSize = getGalleryPageSize();
    const prevFirstIdx = Math.max(0, (app.galleryPage - 1) * prevPageSize);
    if (viewOpt === 'grid-compact') {
      dictionaryViewMode = 'grid';
      dictionaryGridDensity = 'compact';
      saveDictionaryViewMode('grid');
      saveDictionaryGridDensity('compact');
    } else if (viewOpt === 'grid-default') {
      dictionaryViewMode = 'grid';
      dictionaryGridDensity = 'default';
      saveDictionaryViewMode('grid');
      saveDictionaryGridDensity('default');
    } else {
      dictionaryViewMode = 'list';
      saveDictionaryViewMode('list');
    }
    if (dictionaryViewMode === 'grid' && prevWasGrid) {
      app.galleryPage = Math.floor(prevFirstIdx / getGalleryPageSize()) + 1;
    } else {
      app.galleryPage = 1;
    }
    displayMenuOpen = false;
    updateDictionaryResults({ resetPage: false });
    if (event.detail > 0) document.getElementById('display-menu-btn')?.blur();
  } else if (action === 'set-gallery-page') {
    if (actionEl.disabled) return;
    const nextPage = Math.floor(Number(actionEl.dataset.page));
    if (!Number.isFinite(nextPage) || nextPage < 1 || nextPage === app.galleryPage) return;
    app.galleryPage = nextPage;
    tabScrollY.index = 0;
    updateDictionaryResults({ resetPage: false });
    window.scrollTo?.({ top: 0, behavior: 'instant' });
  } else if (action === 'random-prev') {
    markPageHintSeen();
    stepPrevRandomEntry();
  } else if (action === 'random-next') {
    markPageHintSeen();
    drawNextRandomEntry();
  } else if (action === 'open-random-filter') {
    openRandomFilterModal();
  } else if (action === 'set-random-status') {
    const rawStatus = actionEl.dataset.status || 'all';
    if (isDevOnlyStatus(rawStatus) && !devMode) return;
    const nextStatus = rawStatus !== 'all' && randomFilter.readStatus === rawStatus ? 'all' : rawStatus;
    const prevPoolKey = isDevOnlyStatus(randomFilter.readStatus) ? randomFilter.readStatus : 'visible';
    const nextPoolKey = isDevOnlyStatus(nextStatus) ? nextStatus : 'visible';
    randomFilter.readStatus = nextStatus;
    if (prevPoolKey !== nextPoolKey) {
      const pool = getSourcePoolForStatus(nextStatus);
      if (randomFilter.region !== 'all' && !pool.some((e) => matchesRegionAndCulture(e, randomFilter.region, 'all'))) {
        randomFilter.region = 'all';
        randomFilter.culture = 'all';
      } else if (randomFilter.culture !== 'all' && !pool.some((e) => matchesRegionAndCulture(e, randomFilter.region, randomFilter.culture))) {
        randomFilter.culture = 'all';
      }
      if (randomFilter.caseType !== 'all' && !pool.some((e) => e.caseType === randomFilter.caseType)) randomFilter.caseType = 'all';
      randomFilter.tags = (randomFilter.tags || []).filter((t) => pool.some((e) => (e.tags || []).includes(t)));
    }
    queuedRandomNextId = null;
    saveRandomFilter();
    updateFilterModalInPlace('random');
    syncHeaderAndNav();
  } else if (action === 'set-random-region') {
    const rawRegion = actionEl.dataset.region || 'all';
    const nextRegion = rawRegion !== 'all' && randomFilter.region === rawRegion ? 'all' : rawRegion;
    if (nextRegion !== randomFilter.region) randomFilter.culture = 'all';
    randomFilter.region = nextRegion;
    queuedRandomNextId = null;
    saveRandomFilter();
    updateFilterModalInPlace('random');
    syncHeaderAndNav();
  } else if (action === 'set-random-culture') {
    const rawCulture = actionEl.dataset.culture || 'all';
    randomFilter.culture = rawCulture !== 'all' && randomFilter.culture === rawCulture ? 'all' : rawCulture;
    queuedRandomNextId = null;
    saveRandomFilter();
    updateFilterModalInPlace('random');
    syncHeaderAndNav();
  } else if (action === 'set-random-case-type') {
    const rawCaseType = actionEl.dataset.caseType || 'all';
    randomFilter.caseType = rawCaseType !== 'all' && randomFilter.caseType === rawCaseType ? 'all' : rawCaseType;
    queuedRandomNextId = null;
    saveRandomFilter();
    updateFilterModalInPlace('random');
    syncHeaderAndNav();
  } else if (action === 'set-random-tag') {
    if (actionEl.disabled) return;
    const nextTag = actionEl.dataset.tag || 'all';
    randomFilter.tags = toggleFilterTag(randomFilter.tags, nextTag);
    queuedRandomNextId = null;
    saveRandomFilter();
    updateFilterModalInPlace('random');
    syncHeaderAndNav();
  } else if (action === 'reset-random-filter') {
    randomFilter.readStatus = 'all';
    randomFilter.region = 'all';
    randomFilter.culture = 'all';
    randomFilter.caseType = 'all';
    randomFilter.tags = [];
    queuedRandomNextId = null;
    saveRandomFilter();
    updateFilterModalInPlace('random');
    syncHeaderAndNav();
  } else if (action === 'apply-random-filter') {
    const pool = getRandomFilteredPool();
    if (!pool.length) return;
    queuedRandomNextId = null;
    saveRandomFilter();
    closeModalWithZoom();
    if (!app.activeEntryId || !pool.some((e) => e.id === app.currentId)) {
      drawNextRandomEntry();
    } else if (app.activeTab === 'random') {
      ensureQueuedRandomNext(app.currentId);
    }
  } else if (action === 'tap-dev-trigger') {
    devTapCount += 1;
    clearTimeout(devTapTimer);
    devTapTimer = setTimeout(() => { devTapCount = 0; }, 1800);
    if (devTapCount === 4) {
      showToast(devMode ? '1회 더 누르면 개발자 모드가 꺼집니다.' : '1회 더 누르면 개발자 모드가 켜집니다.');
    } else if (devTapCount >= 5) {
      devTapCount = 0;
      clearTimeout(devTapTimer);
      setDevMode(!devMode);
      render(tabScrollY.settings || 0);
      showToast(devMode ? `개발자 모드 활성 (숨김 ${HIDDEN_ENTRIES.length}편 · 보류 ${HOLD_ENTRIES.length}편 필터 추가)` : '개발자 모드 해제');
    }
  } else if (action === 'disable-dev-mode') {
    devTapCount = 0;
    clearTimeout(devTapTimer);
    setDevMode(false);
    render(tabScrollY.settings || 0);
    showToast('개발자 모드 해제');
  } else if (action === 'set-fontsize') {
    const nextFs = actionEl.dataset.fsOpt;
    if (settings.fontSize === nextFs) return;
    const snap = captureSegmentedSnapshot(mainEl, 'fontsize');
    settings = saveSettings({ ...settings, fontSize: nextFs });
    applySettingsToDocument(settings);
    document.documentElement.dataset.fontsize = settings.fontSize;
    syncSegmentedActiveButton(mainEl, 'fontsize', 'fsOpt', nextFs);
    runSegmentedSlideAnimation(mainEl, snap);
  } else if (action === 'toggle-awake') {
    settings = saveSettings({ ...settings, keepAwake: !settings.keepAwake });
    actionEl.classList.toggle('is-on', settings.keepAwake);
    actionEl.setAttribute('aria-checked', settings.keepAwake ? 'true' : 'false');
    syncWakeLock();
  } else if (action === 'toggle-anim') {
    settings = saveSettings({ ...settings, animations: !settings.animations });
    actionEl.classList.toggle('is-on', settings.animations);
    actionEl.setAttribute('aria-checked', settings.animations ? 'true' : 'false');
  } else if (action === 'toggle-redact') {
    redactEnabled = !redactEnabled;
    try { localStorage.setItem(REDACT_STORAGE_KEY, redactEnabled ? 'on' : 'off'); } catch {}
    applyRedactToDocument();
    actionEl.classList.toggle('is-on', redactEnabled);
    actionEl.setAttribute('aria-checked', redactEnabled ? 'true' : 'false');
    showToast(redactEnabled ? '검열 가림막을 켰습니다.' : '검열 가림막을 껐습니다.');
    applySettingsToDocument(settings);
  } else if (action === 'open-backup') {
    openBackupModal();
  } else if (action === 'backup-export') {
    handleBackupExport();
  } else if (action === 'backup-import') {
    closeModalWithZoom();
    backupFileEl?.click();
  } else if (action === 'open-reset-read') {
    openResetReadModal();
  } else if (action === 'confirm-reset-read') {
    userState.readIds = [];
    saveUserState();
    resetTutorialHints();
    resetRandomDeck();
    syncHeaderAndNav();
    const resetBtn = document.getElementById('btn-reset-read');
    if (resetBtn) resetBtn.disabled = true;
    closeModalWithZoom();
    showToast('열람 기록을 초기화했습니다.');
  }
});

// Preload body search index proactively on search input focus
document.addEventListener('focusin', (event) => {
  if (event.target?.id === 'index-search' && app.searchScope !== 'title' && !hasBodySearchIndex()) {
    ensureBodySearchIndex();
  }
});

// IME-safe partial search update (never re-renders #index-search input)
document.addEventListener('input', (event) => {
  if (event.target?.id === 'index-search') {
    app.query = event.target.value || '';
    const clearBtn = document.querySelector('.search-clear-btn');
    if (clearBtn) clearBtn.classList.toggle('hidden', !app.query);
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      searchDebounceTimer = 0;
      updateDictionaryResults();
    }, 120);
  }
});

// Backup file import
backupFileEl?.addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  try {
    const text = await file.text();
    const { state: nextState, settings: nextSettings } = parseBackupPayload(text, ALL_ENTRY_IDS, LEGACY_ENTRY_ID_MAP);
    userState = nextState;
    saveUserState();
    if (nextSettings) {
      settings = saveSettings(nextSettings);
      applySettingsToDocument(settings);
    }
    render(0);
    showToast('백업 복원 완료');
  } catch (err) {
    showToast(err?.message || '복원 실패');
  }
});

// Native Android Back & Resume Bridge
installNativeNavigation(
  () => {
    if (isOverlayOpen()) { closeModalWithZoom(); return true; }
    if (app.activeEntryId) { closeEntryPage(); return true; }
    if (app.activeTab !== 'index') { switchTab('index'); return true; }
    return false;
  },
  () => { applySettingsToDocument(settings); syncWakeLock(); }
);

// Page Navigation (Keyboard Arrows, Touch Swipe, Mouse Drag)
function isInteractiveInput(target) {
  return Boolean(target?.closest?.('textarea, input, select, button, a, [role="button"], [tabindex], [contenteditable="true"]'));
}

function navigateEntryRelative(delta) {
  if (!app.activeEntryId) return false;
  if (app.activeTab === 'random') {
    if (delta > 0) {
      markPageHintSeen();
      drawNextRandomEntry();
      return true;
    }
    const moved = stepPrevRandomEntry();
    if (moved) markPageHintSeen();
    return moved;
  }
  const ordered = getOrderedReadyEntries(app.currentId);
  if (ordered.length < 2) return false;
  const idx = ordered.findIndex((e) => e.id === app.currentId);
  if (idx < 0) return false;
  const next = ordered[idx + delta];
  if (!next) return false;
  markPageHintSeen();
  openEntry(next.id, settings.pillMode === 'red', true, delta > 0 ? 'next' : 'prev');
  return true;
}

function canNavigateEntryRelative(delta) {
  if (!app.activeEntryId) return false;
  if (app.activeTab === 'random') {
    return delta > 0 ? getRandomFilteredPool().length > 0 : randomHistoryIndex > 0;
  }
  const ordered = getOrderedReadyEntries(app.currentId);
  if (ordered.length < 2) return false;
  const idx = ordered.findIndex((e) => e.id === app.currentId);
  if (idx < 0) return false;
  return Boolean(ordered[idx + delta]);
}

let swipeStartX = null;
let swipeStartY = null;
let swipeAxis = null; // null | 'x' | 'y'
let swipePageEl = null;
let swipeArticleEl = null;
let swipeSettleTimer = 0;

function clearSwipeDragState(settle = false) {
  const page = swipePageEl;
  const art = swipeArticleEl;
  swipeStartX = null;
  swipeStartY = null;
  swipeAxis = null;
  swipePageEl = null;
  swipeArticleEl = null;
  if (!page || !art) return;
  if (swipeSettleTimer) { clearTimeout(swipeSettleTimer); swipeSettleTimer = 0; }
  page.classList.remove('is-swipe-dragging');
  if (settle && shouldAnimate()) {
    page.classList.add('is-swipe-settle');
    art.style.transform = 'translate3d(0, 0, 0)';
    art.style.opacity = '1';
    swipeSettleTimer = setTimeout(() => {
      swipeSettleTimer = 0;
      page.classList.remove('is-swipe-settle');
      art.style.transform = '';
      art.style.opacity = '';
    }, 220);
  } else {
    page.classList.remove('is-swipe-settle');
    art.style.transform = '';
    art.style.opacity = '';
  }
}

document.addEventListener('touchstart', (event) => {
  if (isOverlayOpen() || !app.activeEntryId) return;
  if (event?.touches && event.touches.length !== 1) {
    clearSwipeDragState(true);
    return;
  }
  if (isInteractiveInput(event?.target)) return;
  const touch = event?.changedTouches?.[0] || event?.touches?.[0];
  if (!touch) return;
  if (swipeSettleTimer) { clearTimeout(swipeSettleTimer); swipeSettleTimer = 0; }
  swipeStartX = touch.clientX;
  swipeStartY = touch.clientY;
  swipeAxis = null;
  swipePageEl = mainEl?.querySelector?.('.entry-detail-page') || null;
  swipeArticleEl = swipePageEl?.querySelector?.(':scope > article') || null;
  if (swipePageEl && swipeArticleEl) {
    swipePageEl.classList.remove('is-swipe-settle');
    swipeArticleEl.style.transform = '';
    swipeArticleEl.style.opacity = '';
  }
}, { passive: true });

document.addEventListener('touchmove', (event) => {
  if (swipeStartX === null || swipeStartY === null) return;
  if (isOverlayOpen() || !app.activeEntryId) {
    clearSwipeDragState(false);
    return;
  }
  const touch = event?.changedTouches?.[0] || event?.touches?.[0];
  if (!touch) return;
  const rawDx = touch.clientX - swipeStartX;
  const rawDy = touch.clientY - swipeStartY;
  const absDx = Math.abs(rawDx);
  const absDy = Math.abs(rawDy);

  if (!swipeAxis && (absDx > 8 || absDy > 8)) {
    if (absDy >= absDx * 1.1) {
      swipeAxis = 'y';
    } else if (absDx > absDy * 1.2) {
      swipeAxis = 'x';
    }
  }

  if (swipeAxis === 'y') {
    const upDelta = -rawDy;
    if (upDelta > 14 && upDelta > absDx * 1.2) {
      revealDetailFabsOnScroll();
    }
    return;
  }

  if (swipeAxis === 'x' && swipePageEl && swipeArticleEl && shouldAnimate()) {
    const delta = rawDx < 0 ? 1 : -1;
    const canGo = canNavigateEntryRelative(delta);
    const maxOffset = canGo ? 96 : 24;
    const damp = canGo ? 0.52 : 0.22;
    const offset = Math.max(-maxOffset, Math.min(maxOffset, rawDx * damp));
    const opacity = canGo ? Math.max(0.62, 1 - Math.abs(offset) / 260) : Math.max(0.88, 1 - Math.abs(offset) / 220);
    swipePageEl.classList.add('is-swipe-dragging');
    swipeArticleEl.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0)`;
    swipeArticleEl.style.opacity = opacity.toFixed(3);
  }
}, { passive: true });

document.addEventListener('touchend', (event) => {
  if (swipeStartX === null || swipeStartY === null) return;
  const startX = swipeStartX;
  const startY = swipeStartY;
  const axis = swipeAxis;
  if (isOverlayOpen() || !app.activeEntryId) {
    clearSwipeDragState(false);
    return;
  }
  const touch = event?.changedTouches?.[0];
  if (!touch) {
    clearSwipeDragState(true);
    return;
  }
  const dx = touch.clientX - startX;
  const dy = touch.clientY - startY;
  if (axis !== 'y' && Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
    const moved = dx < 0 ? navigateEntryRelative(1) : navigateEntryRelative(-1);
    if (moved) {
      clearSwipeDragState(false);
    } else {
      clearSwipeDragState(true);
      showToast(dx < 0 ? '마지막 항목입니다.' : '첫 번째 항목입니다.');
    }
    return;
  }
  clearSwipeDragState(axis === 'x');
}, { passive: true });

document.addEventListener('touchcancel', () => {
  if (swipeStartX === null && !swipePageEl) return;
  clearSwipeDragState(swipeAxis === 'x');
}, { passive: true });

let mouseDownX = null;
let mouseDownY = null;

document.addEventListener('mousedown', (event) => {
  if (isOverlayOpen() || !app.activeEntryId) return;
  if (isInteractiveInput(event?.target)) return;
  mouseDownX = event?.clientX ?? null;
  mouseDownY = event?.clientY ?? null;
});

document.addEventListener('mouseup', (event) => {
  if (mouseDownX === null || mouseDownY === null) return;
  const startX = mouseDownX;
  const startY = mouseDownY;
  mouseDownX = null;
  mouseDownY = null;
  if (isOverlayOpen() || !app.activeEntryId) return;
  if (typeof window !== 'undefined' && window.getSelection?.()?.toString()?.trim()?.length) return;
  const dx = (event?.clientX ?? startX) - startX;
  const dy = (event?.clientY ?? startY) - startY;
  if (Math.abs(dx) >= 60 && Math.abs(dx) > Math.abs(dy) * 1.25) {
    if (dx < 0) {
      if (!navigateEntryRelative(1)) showToast('마지막 항목입니다.');
    } else {
      if (!navigateEntryRelative(-1)) showToast('첫 번째 항목입니다.');
    }
  }
});

document.addEventListener('keydown', (event) => {
  if (event?.key === 'Escape' && isOverlayOpen()) {
    closeModalWithZoom();
    return;
  }
  if (event?.key === 'Escape' && (displayMenuOpen || searchScopeMenuOpen)) {
    displayMenuOpen = false;
    searchScopeMenuOpen = false;
    syncSortAndViewControls();
    return;
  }
  if (isLightboxOpen()) {
    if (event?.key === 'ArrowLeft') {
      event.preventDefault();
      navigatePlateLightbox(-1);
    } else if (event?.key === 'ArrowRight') {
      event.preventDefault();
      navigatePlateLightbox(1);
    }
    return;
  }
  if (!isOverlayOpen() && (event?.key === 'Enter' || event?.key === ' ')) {
    const zoomTrigger = event.target?.closest?.('[data-action="zoom-plate"]');
    if (zoomTrigger && String(zoomTrigger.tagName || '').toUpperCase() !== 'BUTTON') {
      event.preventDefault();
      openPlateLightbox(zoomTrigger.dataset.src, zoomTrigger.dataset.caption || '', zoomTrigger);
      return;
    }
  }
  if (isOverlayOpen() || isInteractiveInput(event?.target)) return;
  if (!event.metaKey && !event.ctrlKey && !event.altKey) {
    if (event.key === 'm' || event.key === 'M') {
      event.preventDefault();
      switchPill(settings.pillMode === 'red' ? 'blue' : 'red');
      return;
    }
    if (event.key === '/') {
      event.preventDefault();
      if (app.activeTab !== 'index' || app.activeEntryId) {
        app.activeTab = 'index';
        app.activeEntryId = null;
        render(0);
      }
      requestAnimationFrame(() => document.getElementById('index-search')?.focus());
      return;
    }
  }
  if (!app.activeEntryId) return;
  if (event?.key === 'ArrowLeft' || event?.key === 'ArrowRight') {
    if (event.key === 'ArrowRight') {
      if (!navigateEntryRelative(1)) showToast('마지막 항목입니다.');
    } else {
      if (!navigateEntryRelative(-1)) showToast('첫 번째 항목입니다.');
    }
  }
});

// UX Polish: Mobile-friendly tap-to-toggle for .redacted spans
document.addEventListener('click', (event) => {
  const redEl = event.target?.closest?.('.redacted');
  if (!redEl || document.documentElement.dataset.redact === 'off') return;
  redEl.classList.toggle('is-peeked');
});

// Boot
if (typeof window !== 'undefined' && window.history && 'scrollRestoration' in window.history) {
  try { window.history.scrollRestoration = 'manual'; } catch {}
}
const navEntry = window.performance?.getEntriesByType?.('navigation')?.[0];
const isReloadNav = navEntry?.type === 'reload' || window.performance?.navigation?.type === 1;
if (isReloadNav) {
  const hsTab = window.history?.state?.tab;
  let ssTab = null;
  try { ssTab = sessionStorage.getItem(SESSION_TAB_KEY); } catch {}
  const restoredTab = hsTab || ssTab;
  if (restoredTab === 'index' || restoredTab === 'random' || restoredTab === 'settings') {
    app.activeTab = restoredTab;
    app.activeEntryId = null;
  }
} else {
  applyHashLocation(window.location.hash);
}
if (app.activeTab === 'random' && !app.activeEntryId) {
  initRandomLanding();
}
if (window.history?.replaceState) {
  try {
    const initState = app.activeEntryId
      ? { entryId: app.activeEntryId, tab: app.activeTab }
      : { tab: app.activeTab };
    history.replaceState(initState, '', window.location.pathname + window.location.search);
  } catch {}
}
if (settings.pillMode === 'blue') {
  markModeHintSeen();
}
if (settings.theme !== 'dark') { settings = saveSettings({ ...settings, theme: 'dark' }); }
applySettingsToDocument(settings);
document.documentElement.dataset.theme = 'dark';
document.documentElement.dataset.fontsize = settings.fontSize || 'normal';
render(0);