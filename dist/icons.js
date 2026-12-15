const paths = {
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'arrow-left': '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
  'bookmark': '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  'compass': '<circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  'image': '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  'shuffle': '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
  'bookmark-check': '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/><path d="m9 10 2 2 4-4"/>',
  'settings': '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'theme-dark': '<path d="M17.7 15.9A9.6 9.6 0 0 1 8.1 6.3a6.8 6.8 0 1 0 9.6 9.6Z"/>',
  'theme-light': '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
  'theme-system': '<circle cx="12" cy="12" r="6.8"/><path d="M12 5.2A6.8 6.8 0 0 0 12 18.8Z" fill="currentColor" stroke="none"/><path d="M12 2.5v1.4M12 20.1v1.4" opacity="0.65"/>',
  'list': '<path d="M5.5 5.8 6.8 7.1 5.5 8.4 4.2 7.1Z" fill="currentColor"/><path d="M9.5 7.1h9.5"/><path d="M5.5 10.7 6.8 12 5.5 13.3 4.2 12Z" fill="currentColor"/><path d="M9.5 12h9.5"/><path d="M5.5 15.6 6.8 16.9 5.5 18.2 4.2 16.9Z" fill="currentColor"/><path d="M9.5 16.9h9.5"/>',
  'grid': '<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',
  'sort': '<path d="M4 16l3 4 3-4"/><path d="M7 4v16"/><path d="M5.5 6.5 7 4l1.5 2.5" opacity="0.65"/><path d="M12 5h8M12 9.5h6M12 14h4"/>',
  'check': '<path d="m5 12 4.5 4.5L19 7"/>',
  'back': '<path d="M9 15 4 10l5-5" stroke-linecap="square" stroke-linejoin="miter"/><path d="M4 10h15v9h-8" stroke-linecap="square" stroke-linejoin="miter"/>',
  'scroll-top': '<path d="M5 5h14" stroke-linecap="square"/><path d="M12 19V9" stroke-linecap="square"/><path d="M7 14l5-5 5 5" stroke-linecap="square" stroke-linejoin="miter"/>',
  'scroll-bottom': '<path d="M5 19h14" stroke-linecap="square"/><path d="M12 5v10" stroke-linecap="square"/><path d="M7 10l5 5 5-5" stroke-linecap="square" stroke-linejoin="miter"/>',
  'filter': '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>'
};

export function icon(name, className = 'ui-icon') {
  const body = paths[name] || paths['book-open'];
  return `<svg class="${className}" data-icon="${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}
