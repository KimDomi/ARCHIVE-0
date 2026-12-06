import { normalizeSettings } from './settings.js?v=e15bb7594c7b';

export const STORAGE_KEY = 'archive-0-v1';

export function normalizeState(raw, validIds = null, legacyMap = null) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const valid = validIds instanceof Set ? validIds : null;
  const resolveId = (id) => {
    const trimmed = typeof id === 'string' ? id.trim() : '';
    if (!trimmed) return '';
    return legacyMap && typeof legacyMap[trimmed] === 'string' ? legacyMap[trimmed] : trimmed;
  };
  const isValid = (id) => Boolean(id && (!valid || valid.has(id)));
  const bookmarks = Array.isArray(src.bookmarks)
    ? [...new Set(src.bookmarks.map(resolveId).filter(isValid))]
    : [];
  const readIds = Array.isArray(src.readIds)
    ? [...new Set(src.readIds.map(resolveId).filter(isValid))]
    : [];
  return { bookmarks, readIds };
}

export function createBackupPayload(state, settings, exportedAt = new Date().toISOString()) {
  const cleanState = normalizeState(state);
  const cleanSettings = normalizeSettings(settings);
  return {
    app: 'archive-0',
    version: 1,
    exportedAt,
    state: cleanState,
    settings: cleanSettings
  };
}

export function parseBackupPayload(jsonText, validIds = null, legacyMap = null) {
  let parsed;
  try {
    parsed = typeof jsonText === 'string' ? JSON.parse(jsonText) : jsonText;
  } catch {
    throw Error('유효한 JSON 백업 파일이 아니에요.');
  }
  if (!parsed || typeof parsed !== 'object') throw Error('백업 파일 형식을 읽을 수 없어요.');
  if (parsed.app && parsed.app !== 'archive-0') throw Error('ARCHIVE 0 백업 파일이 아니에요.');
  const stateSource = parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;
  if (!Array.isArray(stateSource.bookmarks) && !Array.isArray(stateSource.readIds)) {
    throw Error('백업 데이터에 서재 기록(즐겨찾기·열람)이 없어요.');
  }
  return {
    state: normalizeState(stateSource, validIds, legacyMap),
    settings: parsed.settings ? normalizeSettings(parsed.settings) : null
  };
}
