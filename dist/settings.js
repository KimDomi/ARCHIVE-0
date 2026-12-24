import { syncSystemBars } from './native.js?v=882d3bd80c3a';

export const SETTINGS_KEY = 'archive-0-settings-v1';

export const DEFAULT_SETTINGS = Object.freeze({
  pillMode: 'red',
  theme: 'dark',
  fontSize: 'normal',
  keepAwake: false,
  animations: true
});

export function normalizeSettings(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const rawSize = src.fontSize === 'lg' ? 'large' : (src.fontSize === 'md' || src.fontSize === 'sm' ? 'normal' : src.fontSize);
  return {
    pillMode: ['red', 'blue'].includes(src.pillMode) ? src.pillMode : 'red',
    theme: 'dark',
    fontSize: ['normal', 'large'].includes(rawSize) ? rawSize : 'normal',
    keepAwake: typeof src.keepAwake === 'boolean' ? src.keepAwake : false,
    animations: typeof src.animations === 'boolean' ? src.animations : true
  };
}

export function loadSettings(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(SETTINGS_KEY);
    return normalizeSettings(raw ? JSON.parse(raw) : null);
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings, storage = globalThis.localStorage) {
  const normalized = normalizeSettings(settings);
  try {
    storage?.setItem(SETTINGS_KEY, JSON.stringify(normalized));
  } catch {}
  return normalized;
}

export function resolveEffectiveTheme() {
  return 'dark';
}

export function applySettingsToDocument(settings, doc = globalThis.document) {
  const effective = 'dark';
  const barTheme = 'dark';

  if (doc?.documentElement?.dataset) {
    doc.documentElement.dataset.pill = settings.pillMode;
    doc.documentElement.dataset.theme = effective;
    doc.documentElement.dataset.fontsize = settings.fontSize;
    doc.documentElement.dataset.animations = settings.animations ? 'on' : 'off';
  }

  const themeColor = settings.pillMode === 'red' ? '#050607' : '#1b212b';

  doc?.querySelector?.('meta[name="theme-color"]')?.setAttribute?.('content', themeColor);
  syncSystemBars(barTheme);
  return effective;
}
