import type { IconNode } from '../types';

/**
 * @name git-graph
 * @description Lucide SVG icon node.
 *
 * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiAgd2lkdGg9IjI0IiAgaGVpZ2h0PSIyNCIgIHZpZXdCb3g9IjAgMCAyNCAyNCIgIGZpbGw9Im5vbmUiICBzdHJva2U9IiMwMDAiIHN0eWxlPSJiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmOyBib3JkZXItcmFkaXVzOiAycHgiICBzdHJva2Utd2lkdGg9IjIiICBzdHJva2UtbGluZWNhcD0icm91bmQiICBzdHJva2UtbGluZWpvaW49InJvdW5kIj4gIDxjaXJjbGUgY3g9IjUiIGN5PSI2IiByPSIzIiAvPiAgPHBhdGggZD0iTTUgOXY2IiAvPiAgPGNpcmNsZSBjeD0iNSIgY3k9IjE4IiByPSIzIiAvPiAgPHBhdGggZD0iTTEyIDN2MTgiIC8+ICA8Y2lyY2xlIGN4PSIxOSIgY3k9IjYiIHI9IjMiIC8+ICA8cGF0aCBkPSJNMTYgMTUuN0E5IDkgMCAwIDAgMTkgOSIgLz48L3N2Zz4=) - https://lucide.dev/icons/git-graph
 * @see https://lucide.dev/guide/packages/lucide - Documentation
 *
 * @returns {Array}
 *
 */
const GitGraph: IconNode = [
  ['circle', { cx: '5', cy: '6', r: '3' }],
  ['path', { d: 'M5 9v6' }],
  ['circle', { cx: '5', cy: '18', r: '3' }],
  ['path', { d: 'M12 3v18' }],
  ['circle', { cx: '19', cy: '6', r: '3' }],
  ['path', { d: 'M16 15.7A9 9 0 0 0 19 9' }],
];

export default GitGraph;
