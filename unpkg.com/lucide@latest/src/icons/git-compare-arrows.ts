import type { IconNode } from '../types';

/**
 * @name git-compare-arrows
 * @description Lucide SVG icon node.
 *
 * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiAgd2lkdGg9IjI0IiAgaGVpZ2h0PSIyNCIgIHZpZXdCb3g9IjAgMCAyNCAyNCIgIGZpbGw9Im5vbmUiICBzdHJva2U9IiMwMDAiIHN0eWxlPSJiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmOyBib3JkZXItcmFkaXVzOiAycHgiICBzdHJva2Utd2lkdGg9IjIiICBzdHJva2UtbGluZWNhcD0icm91bmQiICBzdHJva2UtbGluZWpvaW49InJvdW5kIj4gIDxjaXJjbGUgY3g9IjUiIGN5PSI2IiByPSIzIiAvPiAgPHBhdGggZD0iTTEyIDZoNWEyIDIgMCAwIDEgMiAydjciIC8+ICA8cGF0aCBkPSJtMTUgOS0zLTMgMy0zIiAvPiAgPGNpcmNsZSBjeD0iMTkiIGN5PSIxOCIgcj0iMyIgLz4gIDxwYXRoIGQ9Ik0xMiAxOEg3YTIgMiAwIDAgMS0yLTJWOSIgLz4gIDxwYXRoIGQ9Im05IDE1IDMgMy0zIDMiIC8+PC9zdmc+) - https://lucide.dev/icons/git-compare-arrows
 * @see https://lucide.dev/guide/packages/lucide - Documentation
 *
 * @returns {Array}
 *
 */
const GitCompareArrows: IconNode = [
  ['circle', { cx: '5', cy: '6', r: '3' }],
  ['path', { d: 'M12 6h5a2 2 0 0 1 2 2v7' }],
  ['path', { d: 'm15 9-3-3 3-3' }],
  ['circle', { cx: '19', cy: '18', r: '3' }],
  ['path', { d: 'M12 18H7a2 2 0 0 1-2-2V9' }],
  ['path', { d: 'm9 15 3 3-3 3' }],
];

export default GitCompareArrows;
