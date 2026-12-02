import { syncSystemBars } from './native.js?v=3197cf683a29';

export const SETTINGS_KEY = 'archive-0-settings-v1';

export const DEFAULT_SETTINGS = Object.freeze({
  pillMode: 'red',
  theme: 'light',
  fontSize: 'normal',
  keepAwake: false,
  animations: true
});

export function normalizeSettings(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  return {
    pillMode: ['red', 'blue'].includes(src.pillMode) ? src.pillMode : 'red',
    theme: ['dark', 'light', 'system'].includes(src.theme) ? src.theme : 'light',
    fontSize: ['normal', 'large'].includes(src.fontSize) ? src.fontSize : 'normal',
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

export function resolveEffectiveTheme(theme) {
  if (theme === 'light') return 'light';
  if (theme === 'dark') return 'dark';
  const prefersDark = typeof globalThis.matchMedia === 'function'
    && globalThis.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

export function applySettingsToDocument(settings, doc = globalThis.document) {
  const effectiveBlueTheme = resolveEffectiveTheme(settings.theme);
  const effectiveBarTheme = settings.pillMode === 'red' ? 'dark' : effectiveBlueTheme;

  if (doc?.documentElement?.dataset) {
    doc.documentElement.dataset.pill = settings.pillMode;
    doc.documentElement.dataset.theme = effectiveBlueTheme;
    doc.documentElement.dataset.fontsize = settings.fontSize;
    doc.documentElement.dataset.animations = settings.animations ? 'on' : 'off';
  }

  const themeColor = settings.pillMode === 'red'
    ? '#050607'
    : (effectiveBlueTheme === 'dark' ? '#0d1321' : '#f6f2e9');

  doc?.querySelector?.('meta[name="theme-color"]')?.setAttribute?.('content', themeColor);
  syncSystemBars(effectiveBarTheme);
  return { pillMode: settings.pillMode, theme: effectiveBlueTheme };
}
