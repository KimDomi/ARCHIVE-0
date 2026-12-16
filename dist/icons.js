const paths = {
  'chevron-left': '<path d="M15 18l-6-6 6-6"/>',
  'chevron-right': '<path d="M9 18l6-6-6-6"/>',
  'arrow-left': '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>',
  'chevron-down': '<path d="M6 9l6 6 6-6"/>',
  'book-open': '<path d="M2 4h7l3 2.5V20l-3-2H2Z"/><path d="M22 4h-7l-3 2.5V20l3-2h7Z"/>',
  'check-circle': '<rect x="3.5" y="3.5" width="17" height="17"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  'bookmark': '<path d="M5 3h14v18l-7-4-7 4Z"/>',
  'compass': '<polygon points="7.5,3 16.5,3 21,7.5 21,16.5 16.5,21 7.5,21 3,16.5 3,7.5"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/>',
  'image': '<rect width="18" height="18" x="3" y="3"/><polygon points="9,7.2 10.8,9 9,10.8 7.2,9"/><path d="M21 15l-4.5-4.5L6 21"/>',
  'shuffle': '<path d="M3 17h4.5l9-10H21"/><path d="M18 4l3 3-3 3"/><path d="M3 7h4.5l2.8 3.1"/><path d="M13.7 13.9L16.5 17H21"/><path d="M18 14l3 3-3 3"/>',
  'bookmark-check': '<path d="M5 3h14v18l-7-4-7 4Z"/><path d="M9 10l2 2 4-4"/>',
  'settings': '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  'search': '<polygon points="7.5,3 14.5,3 19,7.5 19,14.5 14.5,19 7.5,19 3,14.5 3,7.5"/><path d="M16.5 16.5L21 21"/>',
  'x': '<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',
  'theme-dark': '<polygon points="15,4 9,4 5,8 5,16 9,20 15,20 19,16 14,16 11,13 11,11 14,8 19,8"/>',
  'theme-light': '<rect x="8.5" y="8.5" width="7" height="7"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',
  'theme-system': '<rect x="5" y="5" width="14" height="14"/><polygon points="5,5 12,5 12,19 5,19" fill="currentColor" stroke="none"/><path d="M12 2v1.5M12 20.5V22" opacity="0.65"/>',
  'list': '<path d="M5.5 5.8 6.8 7.1 5.5 8.4 4.2 7.1Z" fill="currentColor"/><path d="M9.5 7.1h9.5"/><path d="M5.5 10.7 6.8 12 5.5 13.3 4.2 12Z" fill="currentColor"/><path d="M9.5 12h9.5"/><path d="M5.5 15.6 6.8 16.9 5.5 18.2 4.2 16.9Z" fill="currentColor"/><path d="M9.5 16.9h9.5"/>',
  'grid': '<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',
  'sort': '<path d="M4 16l3 4 3-4"/><path d="M7 4v16"/><path d="M5.5 6.5 7 4l1.5 2.5" opacity="0.65"/><path d="M12 5h8M12 9.5h6M12 14h4"/>',
  'check': '<path d="M5 12l4.5 4.5L19 7"/>',
  'back': '<path d="M8.5 7.5 4 12l4.5 4.5"/><line x1="12" y1="7.5" x2="20" y2="7.5"/><line x1="12" y1="12" x2="20" y2="12"/><line x1="12" y1="16.5" x2="20" y2="16.5"/>',
  'scroll-top': '<path d="M5 5h14"/><path d="M12 19V9"/><path d="M7 14l5-5 5 5"/>',
  'scroll-bottom': '<path d="M5 19h14"/><path d="M12 5v10"/><path d="M7 10l5 5 5-5"/>',
  'filter': '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>'
};

export function icon(name, className = 'ui-icon') {
  const body = paths[name] || paths['book-open'];
  return `<svg class="${className}" data-icon="${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${body}</svg>`;
}
