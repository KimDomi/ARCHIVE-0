import { REGIONS, TYPE_TAGS, TRAIT_TAGS, ENTRIES, READY_ENTRIES, ENTRY_MAP, VALID_ENTRY_IDS, filterEntries } from './entries.js?v=1d3cc47c1801';
import { PLATE_DIMS } from './plate-dims.js?v=ff7be84059fe';
import { icon } from './icons.js?v=29eb457ab383';
import { exportNativeBackup, installNativeNavigation, requestScreenLock, screenLockAvailable, storageNotice } from './native.js?v=3197cf683a29';
import { applySettingsToDocument, loadSettings, saveSettings } from './settings.js?v=f235df58d92f';
import { STORAGE_KEY, createBackupPayload, normalizeState, parseBackupPayload } from './backup.js?v=61521df650b5';

// Image preloading + LRU cache
const decodedCache = new Map();
const preloadPromises = new Map();
const MAX_PINNED = 48;

function getThumbSrc(entry, mode) {
  const thumb = `media/thumbs/${entry.id}-${mode}.webp`;
  return PLATE_DIMS[thumb] ? thumb : (mode === 'red' ? entry.red?.image : entry.blue?.image);
}

function preloadImage(src) {
  if (!src || typeof Image === 'undefined') return Promise.resolve(null);
  if (decodedCache.has(src)) return Promise.resolve(decodedCache.get(src));
  if (preloadPromises.has(src)) return preloadPromises.get(src);
  const p = new Promise((resolve) => {
    const img = new Image();
    img.onload = async () => {
      try { if (typeof img.decode === 'function') await img.decode(); } catch {}
      if (decodedCache.has(src)) decodedCache.delete(src);
      decodedCache.set(src, img);
      if (decodedCache.size > MAX_PINNED) {
        const oldest = decodedCache.keys().next().value;
        if (oldest) { decodedCache.delete(oldest); preloadPromises.delete(oldest); }
      }
      resolve(img);
    };
    img.onerror = () => { preloadPromises.delete(src); resolve(null); };
    img.src = src;
  });
  preloadPromises.set(src, p);
  return p;
}

function prefetchEntryImages(entry) {
  if (!entry || !entry.ready) return;
  if (entry.red?.image) preloadImage(entry.red.image);
  if (entry.blue?.image) preloadImage(entry.blue.image);
}

// App State
let settings = loadSettings();
let userState = loadUserState();
let wakeLockHandle = null;

const app = {
  page: 'detail',
  currentId: READY_ENTRIES[0]?.id || 'zeus',
  region: 'all',
  tag: 'all',
  query: '',
  galleryRegion: 'all',   // 'all' | region.id
  ambientOn: false
};

if (location.hash === '#mode=blue') settings = saveSettings({ ...settings, pillMode: 'blue' });
if (location.hash === '#mode=red') settings = saveSettings({ ...settings, pillMode: 'red' });

function loadUserState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return normalizeState(raw ? JSON.parse(raw) : null, VALID_ENTRY_IDS);
  } catch {
    return { bookmarks: [], readIds: [] };
  }
}

function saveUserState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(userState)); } catch {}
}

async function syncWakeLock() {
  if (!screenLockAvailable()) return;
  try {
    if (settings.keepAwake && !wakeLockHandle) {
      wakeLockHandle = await requestScreenLock();
    } else if (!settings.keepAwake && wakeLockHandle) {
      await wakeLockHandle.release();
      wakeLockHandle = null;
    }
  } catch {}
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

function triggerVhsTransition() {
  if (!settings.animations) return;
  const ov = document.getElementById('vhs-overlay');
  const shell = document.getElementById('app-shell');
  ov.classList.remove('active');
  shell.classList.remove('vhs-jitter');
  void ov.offsetWidth;
  ov.classList.add('active');
  shell.classList.add('vhs-jitter');
  setTimeout(() => {
    ov.classList.remove('active');
    shell.classList.remove('vhs-jitter');
  }, 260);
}

// Auto-read observer
let readObserver = null;
function attachReadSentinel() {
  if (readObserver) readObserver.disconnect();
  const sentinel = document.querySelector('.read-sentinel');
  if (!sentinel || !('IntersectionObserver' in window)) return;
  readObserver = new IntersectionObserver((entries) => {
    for (const item of entries) {
      if (item.isIntersecting && app.page === 'detail') {
        markEntryAsRead(app.currentId);
      }
    }
  }, { threshold: 0.4 });
  readObserver.observe(sentinel);
}

function markEntryAsRead(id) {
  if (!VALID_ENTRY_IDS.has(id) || userState.readIds.includes(id)) return;
  userState.readIds.push(id);
  saveUserState();
  syncHeaderAndNav();
}

// Lightbox
function openLightbox(src, caption = '') {
  const box = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption;
  box.classList.remove('hidden');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
}

// Backup Modal (Dictionnaire Infernal style)
function openBackupModal() {
  const existing = document.getElementById('backup-modal');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.id = 'backup-modal';
  el.className = 'backup-modal';
  el.innerHTML = `
    <div class="backup-card" role="dialog" aria-modal="true" aria-label="서재 정보 관리">
      <h3>서재 정보 관리</h3>
      <p>${escapeHtml(storageNotice())}</p>
      <div class="backup-actions">
        <button type="button" id="modal-export" class="primary">JSON 백업 내보내기</button>
        <button type="button" id="modal-import">JSON 백업 가져오기</button>
        <button type="button" id="modal-close">닫기</button>
      </div>
    </div>
  `;
  document.body.appendChild(el);
  el.addEventListener('click', (e) => { if (e.target === el) el.remove(); });
  document.getElementById('modal-close').addEventListener('click', () => el.remove());
  document.getElementById('modal-export').addEventListener('click', async () => {
    const json = JSON.stringify(createBackupPayload(userState, settings), null, 2);
    const filename = `archive-0-backup-${new Date().toISOString().slice(0, 10)}.json`;
    try {
      const nativeRes = await exportNativeBackup(filename, json);
      if (!nativeRes) {
        const blob = new Blob([json], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
        URL.revokeObjectURL(a.href);
      }
      el.remove();
      showToast('백업 파일 저장 완료');
    } catch (err) {
      showToast(err.message || '백업 실패');
    }
  });
  document.getElementById('modal-import').addEventListener('click', () => {
    el.remove();
    document.getElementById('backup-file').click();
  });
}

// Header & Bottom Nav Sync
function syncHeaderAndNav() {
  const brandBtn = document.getElementById('btn-brand');
  brandBtn.innerHTML = `${icon(app.page === 'detail' ? 'chevron-left' : 'book-open')}<span class="brand-wordmark">ARCHIVE 0</span>`;

  const redBtn = document.getElementById('btn-pill-red');
  const blueBtn = document.getElementById('btn-pill-blue');
  redBtn.classList.toggle('active', settings.pillMode === 'red');
  blueBtn.classList.toggle('active', settings.pillMode === 'blue');
  redBtn.setAttribute('aria-pressed', String(settings.pillMode === 'red'));
  blueBtn.setAttribute('aria-pressed', String(settings.pillMode === 'blue'));

  const isDetail = app.page === 'detail';
  const readBtn = document.getElementById('btn-read-icon');
  const bmBtn = document.getElementById('btn-bookmark');
  readBtn.classList.toggle('hidden', !isDetail);
  bmBtn.classList.toggle('hidden', !isDetail);

  const isRead = userState.readIds.includes(app.currentId);
  const isBm = userState.bookmarks.includes(app.currentId);
  readBtn.innerHTML = icon('check-circle');
  readBtn.classList.toggle('is-read', isRead);
  bmBtn.innerHTML = icon('bookmark');
  bmBtn.classList.toggle('is-bookmarked', isBm);

  const tabs = [
    { id: 'index', icon: 'compass', label: '사전 탐색' },
    { id: 'gallery', icon: 'image', label: '삽화 도감' },
    { id: 'random', icon: 'shuffle', label: '무작위 열람' },
    { id: 'library', icon: 'bookmark-check', label: '나의 서재' },
    { id: 'settings', icon: 'settings', label: '설정' }
  ];
  const anySaved = userState.readIds.length > 0 || userState.bookmarks.length > 0;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    const t = tabs.find((x) => x.id === btn.dataset.tab);
    if (!t) return;
    btn.classList.toggle('active', app.page === t.id);
    btn.innerHTML = `${icon(t.icon)}<span>${t.label}</span>${t.id === 'library' && anySaved ? '<span class="nav-dot"></span>' : ''}`;
  });
}

// Views
function renderDetailPagerHtml(entryId) {
  const idx = READY_ENTRIES.findIndex((e) => e.id === entryId);
  if (idx < 0 || READY_ENTRIES.length < 2) return '';
  const prev = idx > 0 ? READY_ENTRIES[idx - 1] : null;
  const next = idx < READY_ENTRIES.length - 1 ? READY_ENTRIES[idx + 1] : null;
  const isRed = settings.pillMode === 'red';
  const fmtNo = (e) => (isRed ? 'TAPE ' : 'NO.') + String(e.no).padStart(2, '0');
  return `
    <div class="detail-footer">
      <nav class="detail-prev-next" aria-label="이전 및 다음 항목 이동">
        ${prev
          ? `<button type="button" class="prev-next-btn prev" data-nav-entry="${escapeHtml(prev.id)}">
              <span class="pn-dir">${isRed ? '← 이전 기록' : `← 이전 항목 (${fmtNo(prev)})`}</span>
              <strong${isRed ? ' class="pn-tape"' : ''}>${escapeHtml(isRed ? fmtNo(prev) : prev.nameKo)}</strong>
            </button>`
          : '<div class="prev-next-spacer"></div>'}
        ${next
          ? `<button type="button" class="prev-next-btn next" data-nav-entry="${escapeHtml(next.id)}">
              <span class="pn-dir">${isRed ? '다음 기록 →' : `다음 항목 (${fmtNo(next)}) →`}</span>
              <strong${isRed ? ' class="pn-tape"' : ''}>${escapeHtml(isRed ? fmtNo(next) : next.nameKo)}</strong>
            </button>`
          : '<div class="prev-next-spacer"></div>'}
      </nav>
    </div>
  `;
}

function renderDetailView(main) {
  const entry = ENTRY_MAP.get(app.currentId) || READY_ENTRIES[0];
  const noStr = String(entry.no).padStart(2, '0');
  document.title = settings.pillMode === 'red' ? `ARCHIVE 0 — TAPE ${noStr}` : `ARCHIVE 0 — ${entry.nameKo}`;
  prefetchEntryImages(entry);

  if (settings.pillMode === 'red') {
    main.innerHTML = `
      <article>
        <div class="red-hero-wrap">
          <button type="button" id="btn-zoom-hero" class="red-hero-btn">
            <img src="${escapeHtml(entry.red.image)}" alt="TAPE ${noStr}" class="red-hero-img" />
            <div class="vhs-scanlines"></div>
            <div class="red-hero-fade"></div>
          </button>
          <div class="red-hero-meta">
            <h1 class="tape-code">TAPE ${noStr} // ${escapeHtml(entry.regionLabel)}</h1>
          </div>
        </div>
        <div class="red-body-wrap">
          <blockquote class="red-epigraph">${escapeHtml(entry.red.epigraph)}</blockquote>
          <div class="prose-stack">
            ${entry.red.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
          </div>
          <div class="read-sentinel" aria-hidden="true"></div>
          ${renderDetailPagerHtml(entry.id)}
        </div>
      </article>
    `;

    document.getElementById('btn-zoom-hero').addEventListener('click', () => {
      openLightbox(entry.red.image, `TAPE ${noStr} // ${entry.regionLabel}`);
    });
  } else {
    const related = (entry.relatedIds || []).map((id) => ENTRY_MAP.get(id)).filter((e) => e && e.ready);
    main.innerHTML = `
      <article class="blue-wrap">
        <div class="blue-header">
          <p class="blue-code">NO.${noStr}</p>
          <h1 class="blue-title">${escapeHtml(entry.nameKo)}<span class="blue-orig">[${escapeHtml(entry.nameOrig)}]</span></h1>
          <p class="blue-tags">${escapeHtml((entry.tags || []).join(' · '))}</p>
        </div>
        ${entry.blue.image ? `
          <figure class="blue-figure">
            <button type="button" id="btn-zoom-plate" class="archival-plate">
              <img src="${escapeHtml(entry.blue.image)}" alt="${escapeHtml(entry.blue.caption || entry.nameKo)}" />
            </button>
            ${entry.blue.caption ? `<figcaption class="blue-caption">${escapeHtml(entry.blue.caption)}</figcaption>` : ''}
          </figure>
        ` : ''}
        <div class="prose-stack">
          ${entry.blue.sections.map((sec) => `
            <section class="blue-section">
              <h2>${escapeHtml(sec.title)}</h2>
              ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
            </section>
          `).join('')}
          ${related.length ? `
            <section class="blue-section">
              <h2>연관 항목</h2>
              <div class="related-row">
                ${related.map((r) => `<button type="button" class="related-chip" data-open-id="${escapeHtml(r.id)}">${escapeHtml(r.nameKo)}</button>`).join('')}
              </div>
            </section>
          ` : ''}
          ${entry.blue.refs?.length ? `
            <section class="blue-section">
              <h2>참고 문헌</h2>
              <ul class="ref-list">
                ${entry.blue.refs.map((r) => `<li><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.label)} ↗</a></li>`).join('')}
              </ul>
            </section>
          ` : ''}
        </div>
        <div class="read-sentinel" aria-hidden="true"></div>
        ${renderDetailPagerHtml(entry.id)}
      </article>
    `;

    document.getElementById('btn-zoom-plate')?.addEventListener('click', () => {
      openLightbox(entry.blue.image, `${entry.nameKo} — ${entry.blue.caption || ''}`);
    });
    main.querySelectorAll('[data-open-id]').forEach((btn) => {
      btn.addEventListener('click', () => openEntry(btn.dataset.openId));
    });
  }

  main.querySelectorAll('[data-nav-entry]').forEach((btn) => {
    btn.addEventListener('click', () => openEntry(btn.dataset.navEntry, settings.pillMode === 'red'));
  });
  attachReadSentinel();
}

function renderIndexView(main) {
  document.title = 'ARCHIVE 0 — 사전 탐색';
  const list = filterEntries({ region: app.region, tag: app.tag, query: app.query });
  const usedTags = [...TYPE_TAGS, ...TRAIT_TAGS].filter((t) => ENTRIES.some((e) => (e.tags || []).includes(t)));

  main.innerHTML = `
    <section class="page-pad">
      <div class="search-box">
        ${icon('search')}
        <input id="index-search" type="search" value="${escapeHtml(app.query)}" placeholder="신화·괴이 검색" />
      </div>
      <div class="filter-bar">
        <div class="filter-chips">
          ${REGIONS.map((r) => `<button type="button" class="chip-btn ${app.region === r.id ? 'active' : ''}" data-region="${r.id}">${r.label}</button>`).join('')}
        </div>
        <span class="count-label">${list.length}편</span>
      </div>
      <div class="pill-row" style="padding-bottom:10px;" role="group" aria-label="유형·성질 태그 필터">
        <button type="button" class="chip-btn ${app.tag === 'all' ? 'active' : ''}" data-tag="all">전체 태그</button>
        ${usedTags.map((t) => `<button type="button" class="chip-btn ${app.tag === t ? 'active' : ''}" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('')}
      </div>
      <div class="hairline-list">
        ${list.map((e) => `
          <button type="button" class="entry-row" data-entry-id="${e.id}">
            <div>
              <div>
                <span class="entry-row-title">${escapeHtml(e.nameKo)}</span>
                <span class="entry-row-orig">${escapeHtml(e.nameOrig)}</span>
                ${userState.readIds.includes(e.id) ? '<span class="entry-row-read">· 열람</span>' : ''}
              </div>
              <p class="entry-row-summary">${escapeHtml(e.summary)}</p>
            </div>
            <span class="entry-row-arrow">${e.ready ? '→' : '예정'}</span>
          </button>
        `).join('')}
      </div>
    </section>
  `;

  const input = document.getElementById('index-search');
  input.addEventListener('input', (e) => {
    app.query = e.target.value;
    const pos = input.selectionStart;
    renderIndexView(main);
    const next = document.getElementById('index-search');
    next.focus();
    try { next.setSelectionRange(pos, pos); } catch {}
  });
  main.querySelectorAll('[data-region]').forEach((btn) => {
    btn.addEventListener('click', () => { app.region = btn.dataset.region; renderIndexView(main); });
  });
  main.querySelectorAll('[data-tag]').forEach((btn) => {
    btn.addEventListener('click', () => { app.tag = btn.dataset.tag; renderIndexView(main); });
  });
  main.querySelectorAll('[data-entry-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = ENTRY_MAP.get(btn.dataset.entryId);
      if (target?.ready) openEntry(target.id);
      else showToast(`${target?.nameKo || '해당'} 항목은 수록 예정입니다.`);
    });
  });
}

// Gallery synced with top Red/Blue pill switcher (shows active perspective only)
function renderGalleryView(main) {
  document.title = 'ARCHIVE 0 — 삽화 도감';
  const mode = settings.pillMode;
  const regionFilters = REGIONS.filter((r) => r.id === 'all' || READY_ENTRIES.some((e) => e.region === r.id));

  const cards = [];
  for (const e of READY_ENTRIES) {
    if (app.galleryRegion !== 'all' && e.region !== app.galleryRegion) continue;
    const noStr = String(e.no).padStart(2, '0');
    if (mode === 'red' && e.red?.image) {
      cards.push({ id: e.id, mode: 'red', name: e.nameKo, tag: `TAPE ${noStr}`, src: getThumbSrc(e, 'red'), full: e.red.image, caption: `${e.nameKo} — TAPE ${noStr}` });
    } else if (mode === 'blue' && e.blue?.image) {
      cards.push({ id: e.id, mode: 'blue', name: e.nameKo, tag: `NO.${noStr}`, src: getThumbSrc(e, 'blue'), full: e.blue.image, caption: `${e.nameKo} — ${e.blue.caption || ''}` });
    }
  }

  main.innerHTML = `
    <section class="page-pad">
      <div class="gallery-toolbar">
        <div class="pill-row" role="group" aria-label="지역 필터">
          ${regionFilters.map((r) => `<button type="button" class="g-pill ${app.galleryRegion === r.id ? 'active' : ''}" data-gregion="${r.id}">${r.label}</button>`).join('')}
        </div>
      </div>

      ${cards.length ? `
        <div class="gallery-grid">
          ${cards.map((c, i) => `
            <div class="plate-tile">
              <button type="button" class="plate-tile-img-btn" data-gal-zoom="${i}">
                <img src="${escapeHtml(c.src)}" alt="${escapeHtml(c.name)}" class="${c.mode === 'red' ? 'is-red' : ''}" loading="lazy" />
              </button>
              <button type="button" class="plate-tile-foot" data-gal-id="${c.id}">
                <div>
                  <p class="plate-tile-name">${escapeHtml(c.name)}</p>
                  <p class="plate-tile-tag">${escapeHtml(c.tag)}</p>
                </div>
                <span class="entry-row-arrow">→</span>
              </button>
            </div>
          `).join('')}
        </div>
      ` : '<p class="empty-msg">조건에 맞는 삽화가 없습니다.</p>'}
    </section>
  `;

  main.querySelectorAll('[data-gregion]').forEach((btn) => {
    btn.addEventListener('click', () => { app.galleryRegion = btn.dataset.gregion; renderGalleryView(main); });
  });
  main.querySelectorAll('[data-gal-id]').forEach((btn) => {
    btn.addEventListener('click', () => openEntry(btn.dataset.galId, false));
  });
  main.querySelectorAll('[data-gal-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = cards[Number(btn.dataset.galZoom)];
      if (c) openLightbox(c.full, c.caption);
    });
  });
}

// Dictionnaire Infernal-style Library (서재 열람 현황 패널 + 즐겨찾기 목록)
function renderLibraryView(main) {
  document.title = 'ARCHIVE 0 — 나의 서재';
  const bookmarkedEntries = userState.bookmarks.map((id) => ENTRY_MAP.get(id)).filter((e) => e && e.ready);
  const readCount = userState.readIds.filter((id) => VALID_ENTRY_IDS.has(id)).length;

  main.innerHTML = `
    <section class="page-pad">
      <div class="di-panel">
        <h2 class="library-status-title">서재 열람 현황</h2>
        <div class="library-status-stats">
          <span>열람 <strong>${readCount}</strong>/${READY_ENTRIES.length}편</span>
          <span aria-hidden="true">·</span>
          <span>즐겨찾기 <strong>${bookmarkedEntries.length}</strong>편</span>
        </div>
      </div>

      ${bookmarkedEntries.length ? `
        <div class="hairline-list">
          ${bookmarkedEntries.map((e) => `
            <button type="button" class="entry-row" data-lib-id="${e.id}">
              <div>
                <div>
                  <span class="entry-row-title">${escapeHtml(e.nameKo)}</span>
                  <span class="entry-row-orig">${escapeHtml(e.nameOrig)}</span>
                  ${userState.readIds.includes(e.id) ? '<span class="entry-row-read">· 열람</span>' : ''}
                </div>
                <p class="entry-row-summary">${escapeHtml(e.summary)}</p>
              </div>
              <span class="entry-row-arrow">→</span>
            </button>
          `).join('')}
        </div>
      ` : '<p class="empty-msg">아직 즐겨찾기한 항목이 없습니다. 상세 화면 상단의 책갈피 아이콘을 눌러 추가해 보세요.</p>'}
    </section>
  `;

  main.querySelectorAll('[data-lib-id]').forEach((btn) => {
    btn.addEventListener('click', () => openEntry(btn.dataset.libId));
  });
}

// Dictionnaire Infernal-style segmented FLIP slide + smooth theme transition
let themeSwitchTimer = null;

function captureSegmentedSnapshot(main, segKey) {
  if (!settings.animations || !main || !segKey) return null;
  try {
    const group = main.querySelector(`.di-segmented[data-segmented="${segKey}"]`);
    const activeBtn = group?.querySelector('button.active');
    if (!group || !activeBtn) return null;
    const gRect = group.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    if (!bRect.width) return null;
    return { segKey, relLeft: bRect.left - gRect.left, width: bRect.width };
  } catch { return null; }
}

function syncSegmentedActiveButton(main, segKey, attrName, nextVal) {
  const group = main?.querySelector(`.di-segmented[data-segmented="${segKey}"]`);
  if (!group) return;
  group.querySelectorAll('button').forEach((btn) => {
    btn.classList.remove('is-sliding');
    btn.classList.toggle('active', btn.dataset[attrName] === nextVal);
  });
}

function runSegmentedSlideAnimation(main, segSnap) {
  if (!settings.animations || !segSnap || !main) return;
  try {
    const group = main.querySelector(`.di-segmented[data-segmented="${segSnap.segKey}"]`);
    const activeBtn = group?.querySelector('button.active');
    if (!group || !activeBtn) return;
    const gRect = group.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    if (!bRect.width) return;
    const dx = segSnap.relLeft - (bRect.left - gRect.left);
    if (Math.abs(dx) < 0.5) return;
    const sx = Math.max(0.2, segSnap.width / bRect.width);
    activeBtn.style.setProperty('--seg-dx', `${dx}px`);
    activeBtn.style.setProperty('--seg-sx', `${sx}`);
    void activeBtn.offsetWidth;
    activeBtn.classList.add('is-sliding');
  } catch {}
}

function beginThemeTransition() {
  if (!settings.animations) return () => {};
  const root = document.documentElement;
  if (themeSwitchTimer) { clearTimeout(themeSwitchTimer); themeSwitchTimer = null; }
  root.classList.add('is-theme-switching');
  void root.offsetHeight;
  return () => {
    themeSwitchTimer = setTimeout(() => {
      themeSwitchTimer = null;
      root.classList.remove('is-theme-switching');
    }, 260);
  };
}

// Dictionnaire Infernal-style Settings (3 panels + FLIP segmented + gliding switches + colophon)
function renderSettingsView(main) {
  document.title = 'ARCHIVE 0 — 설정';
  const hasReads = userState.readIds.length > 0;

  main.innerHTML = `
    <section class="page-pad">
      <div class="di-panel">
        <div class="di-setting-row">
          <span class="di-setting-label">파란 약 테마</span>
          <div class="di-segmented" data-segmented="theme" role="group" aria-label="파란 약 테마">
            <button type="button" class="${settings.theme === 'dark' ? 'active' : ''}" data-theme-opt="dark" aria-label="다크" title="다크">${icon('theme-dark')}</button>
            <button type="button" class="${settings.theme === 'light' ? 'active' : ''}" data-theme-opt="light" aria-label="페이퍼" title="페이퍼">${icon('theme-light')}</button>
            <button type="button" class="${settings.theme === 'system' ? 'active' : ''}" data-theme-opt="system" aria-label="시스템" title="시스템">${icon('theme-system')}</button>
          </div>
        </div>

        <div class="di-setting-row">
          <span class="di-setting-label">글자 크기</span>
          <div class="di-segmented" data-segmented="fontsize" role="group" aria-label="글자 크기">
            <button type="button" class="${settings.fontSize === 'normal' ? 'active' : ''}" data-fs-opt="normal">기본</button>
            <button type="button" class="${settings.fontSize === 'large' ? 'active' : ''}" data-fs-opt="large">크게</button>
          </div>
        </div>

        <div class="di-setting-row">
          <span class="di-setting-label">열람 중 화면 켜짐 유지</span>
          <button type="button" role="switch" id="btn-toggle-awake" class="setting-switch ${settings.keepAwake ? 'is-on' : ''}" aria-checked="${settings.keepAwake ? 'true' : 'false'}">
            <span class="setting-switch-track" aria-hidden="true"><span class="setting-switch-thumb"></span></span>
          </button>
        </div>

        <div class="di-setting-row">
          <span class="di-setting-label">VHS 시점 전환 애니메이션</span>
          <button type="button" role="switch" id="btn-toggle-anim" class="setting-switch ${settings.animations ? 'is-on' : ''}" aria-checked="${settings.animations ? 'true' : 'false'}">
            <span class="setting-switch-track" aria-hidden="true"><span class="setting-switch-thumb"></span></span>
          </button>
        </div>
      </div>

      <div class="di-panel">
        <div class="di-setting-row">
          <span class="di-setting-label">서재 정보 관리</span>
          <button type="button" id="btn-open-backup" class="di-action-btn">내보내기 / 가져오기</button>
        </div>
        <div class="di-setting-row">
          <span class="di-setting-label">열람 정보 초기화</span>
          <button type="button" id="btn-reset-read" class="di-action-btn" ${hasReads ? '' : 'disabled'}>초기화</button>
        </div>
      </div>

      <div class="di-panel">
        <h2>아카이브 및 출처 표기</h2>
        <p class="di-colophon">
          • 수록 현황: 정식 ${READY_ENTRIES.length}편 (전체 목차 ${ENTRIES.length}편)<br />
          • 빨간 약(TAPE): 현대 목격 콘셉트의 AI 생성 이미지와 구전·원전 전승 서사<br />
          • 파란 약(도감): 퍼블릭 도메인 고서 삽화 양식 및 객관적 민속·미디어 해설<br />
          • 저장 안내: 열람 기록과 즐겨찾기는 이 기기 브라우저에 로컬 저장됩니다.
        </p>
      </div>
    </section>
  `;

  main.querySelectorAll('[data-theme-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTheme = btn.dataset.themeOpt;
      if (settings.theme === nextTheme) return;
      const snap = captureSegmentedSnapshot(main, 'theme');
      const finishTheme = beginThemeTransition();
      settings = saveSettings({ ...settings, theme: nextTheme });
      applySettingsToDocument(settings);
      syncSegmentedActiveButton(main, 'theme', 'themeOpt', nextTheme);
      runSegmentedSlideAnimation(main, snap);
      finishTheme();
    });
  });

  main.querySelectorAll('[data-fs-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextFs = btn.dataset.fsOpt;
      if (settings.fontSize === nextFs) return;
      const snap = captureSegmentedSnapshot(main, 'fontsize');
      settings = saveSettings({ ...settings, fontSize: nextFs });
      applySettingsToDocument(settings);
      syncSegmentedActiveButton(main, 'fontsize', 'fsOpt', nextFs);
      runSegmentedSlideAnimation(main, snap);
    });
  });

  const awakeBtn = document.getElementById('btn-toggle-awake');
  awakeBtn.addEventListener('click', () => {
    settings = saveSettings({ ...settings, keepAwake: !settings.keepAwake });
    awakeBtn.classList.toggle('is-on', settings.keepAwake);
    awakeBtn.setAttribute('aria-checked', settings.keepAwake ? 'true' : 'false');
    syncWakeLock();
  });

  const animBtn = document.getElementById('btn-toggle-anim');
  animBtn.addEventListener('click', () => {
    settings = saveSettings({ ...settings, animations: !settings.animations });
    animBtn.classList.toggle('is-on', settings.animations);
    animBtn.setAttribute('aria-checked', settings.animations ? 'true' : 'false');
    applySettingsToDocument(settings);
  });

  document.getElementById('btn-open-backup').addEventListener('click', openBackupModal);
  const resetBtn = document.getElementById('btn-reset-read');
  resetBtn.addEventListener('click', () => {
    userState.readIds = [];
    saveUserState();
    syncHeaderAndNav();
    resetBtn.disabled = true;
    showToast('열람 기록을 초기화했습니다.');
  });
}

function openEntry(id, withTransition = false) {
  app.currentId = id;
  app.page = 'detail';
  if (withTransition) triggerVhsTransition();
  render();
}

function switchPill(mode) {
  if (settings.pillMode === mode) return;
  settings = saveSettings({ ...settings, pillMode: mode });
  applySettingsToDocument(settings);
  try { history.replaceState(null, '', '#mode=' + mode); } catch {}
  triggerVhsTransition();
  render();
}

function render() {
  const main = document.getElementById('main');
  if (app.page === 'detail') renderDetailView(main);
  else if (app.page === 'index') renderIndexView(main);
  else if (app.page === 'gallery') renderGalleryView(main);
  else if (app.page === 'library') renderLibraryView(main);
  else if (app.page === 'settings') renderSettingsView(main);
  syncHeaderAndNav();
  suppressDetailFabReveal(180);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

// Global Wire-up
document.getElementById('btn-brand').addEventListener('click', () => {
  app.page = app.page === 'index' ? 'detail' : 'index';
  render();
});
document.getElementById('btn-pill-red').addEventListener('click', () => switchPill('red'));
document.getElementById('btn-pill-blue').addEventListener('click', () => switchPill('blue'));

document.getElementById('btn-read-icon').addEventListener('click', () => {
  const idx = userState.readIds.indexOf(app.currentId);
  if (idx >= 0) userState.readIds.splice(idx, 1);
  else userState.readIds.push(app.currentId);
  saveUserState();
  syncHeaderAndNav();
  showToast(idx >= 0 ? '열람 해제' : '열람 완료');
});

document.getElementById('btn-bookmark').addEventListener('click', () => {
  const idx = userState.bookmarks.indexOf(app.currentId);
  if (idx >= 0) userState.bookmarks.splice(idx, 1);
  else userState.bookmarks.push(app.currentId);
  saveUserState();
  syncHeaderAndNav();
  showToast(idx >= 0 ? '즐겨찾기 해제' : '나의 서재에 저장');
});

document.querySelectorAll('.nav-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    if (tab === 'random') {
      const others = READY_ENTRIES.filter((e) => e.id !== app.currentId);
      const next = others.length ? others[Math.floor(Math.random() * others.length)] : READY_ENTRIES[0];
      openEntry(next.id, true);
    } else {
      app.page = tab;
      render();
    }
  });
});

document.getElementById('btn-close-lightbox').innerHTML = icon('x');
document.getElementById('btn-close-lightbox').addEventListener('click', closeLightbox);
document.getElementById('lightbox').addEventListener('click', (e) => {
  if (e.target.id === 'lightbox') closeLightbox();
});

document.getElementById('backup-file').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  e.target.value = '';
  if (!file) return;
  try {
    const text = await file.text();
    const { state: nextState, settings: nextSettings } = parseBackupPayload(text, VALID_ENTRY_IDS);
    userState = nextState;
    saveUserState();
    if (nextSettings) {
      settings = saveSettings(nextSettings);
      applySettingsToDocument(settings);
    }
    render();
    showToast('백업 복원 완료');
  } catch (err) {
    showToast(err.message || '복원 실패');
  }
});

installNativeNavigation(
  () => {
    if (!document.getElementById('lightbox').classList.contains('hidden')) { closeLightbox(); return true; }
    const bm = document.getElementById('backup-modal');
    if (bm) { bm.remove(); return true; }
    if (app.page !== 'index') { app.page = 'index'; render(); return true; }
    return false;
  },
  () => { applySettingsToDocument(settings); syncWakeLock(); }
);

// Dictionnaire Infernal-faithful Detail FAB Stack (list + scroll-top + scroll-bottom)
let detailFabHideTimer = 0;
let suppressFabRevealUntil = 0;
const fabStackEl = document.getElementById('detail-fab-stack');
const btnFabList = document.getElementById('btn-fab-list');
const btnScrollTop = document.getElementById('btn-scroll-top');
const btnScrollBottom = document.getElementById('btn-scroll-bottom');
if (btnFabList) btnFabList.innerHTML = icon('list');
if (btnScrollTop) btnScrollTop.innerHTML = icon('scroll-top');
if (btnScrollBottom) btnScrollBottom.innerHTML = icon('scroll-bottom');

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
  if (!fabStackEl || !btnScrollTop || !btnScrollBottom) return false;
  if (app.page !== 'detail') {
    setDetailFabVisible(false);
    return false;
  }
  const docHeight = Math.max(document.documentElement.scrollHeight || 0, document.body.scrollHeight || 0);
  const winH = window.innerHeight || 0;
  const sy = window.scrollY ?? window.pageYOffset ?? 0;
  const atTop = sy <= 16;
  const atBottom = docHeight <= winH + 16 || sy + winH >= docHeight - 24;
  btnScrollTop.classList.toggle('is-edge', atTop);
  btnScrollBottom.classList.toggle('is-edge', atBottom);
  return docHeight > winH + 40;
}

function revealDetailFabsOnScroll() {
  if (app.page !== 'detail') return;
  if (Date.now() < suppressFabRevealUntil) return;
  if (!syncDetailScrollButtons()) return;
  setDetailFabVisible(true);
  clearDetailFabTimer();
  detailFabHideTimer = setTimeout(() => {
    detailFabHideTimer = 0;
    setDetailFabVisible(false);
  }, 1200);
}

window.addEventListener('scroll', () => {
  syncDetailScrollButtons();
  revealDetailFabsOnScroll();
}, { passive: true });

btnFabList?.addEventListener('click', () => {
  suppressDetailFabReveal(180);
  app.page = 'index';
  render();
});
btnScrollTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: settings.animations ? 'smooth' : 'auto' });
  revealDetailFabsOnScroll();
});
btnScrollBottom?.addEventListener('click', () => {
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: settings.animations ? 'smooth' : 'auto' });
  revealDetailFabsOnScroll();
});

applySettingsToDocument(settings);
syncWakeLock();
render();
