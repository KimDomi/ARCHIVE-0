import { normalizeSettings } from './settings.js?v=f235df58d92f';

export const STORAGE_KEY = 'archive-0-v1';

export function normalizeState(raw, validIds = null) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const valid = validIds instanceof Set ? validIds : null;
  const isValid = (id) => typeof id === 'string' && Boolean(id.trim()) && (!valid || valid.has(id));
  return {
    bookmarks: Array.isArray(src.bookmarks) ? [...new Set(src.bookmarks.filter(isValid))] : [],
    readIds: Array.isArray(src.readIds) ? [...new Set(src.readIds.filter(isValid))] : []
  };
}

export function createBackupPayload(state, settings, exportedAt = new Date().toISOString()) {
  return {
    app: 'archive-0',
    version: 1,
    exportedAt,
    state: normalizeState(state),
    settings: normalizeSettings(settings)
  };
}

export function parseBackupPayload(jsonText, validIds = null) {
  let parsed;
  try {
    parsed = typeof jsonText === 'string' ? JSON.parse(jsonText) : jsonText;
  } catch {
    throw Error('유효한 JSON 백업 파일이 아닙니다.');
  }
  if (!parsed || typeof parsed !== 'object') throw Error('백업 파일을 읽을 수 없습니다.');
  if (parsed.app && parsed.app !== 'archive-0') throw Error('ARCHIVE 0 백업 파일이 아닙니다.');
  const stateSource = parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;
  return {
    state: normalizeState(stateSource, validIds),
    settings: parsed.settings ? normalizeSettings(parsed.settings) : null
  };
}
