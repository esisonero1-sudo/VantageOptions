import type { IconNode } from '../types';

/**
 * @name tic-tac-toe
 * @description Lucide SVG icon node.
 *
 * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiAgd2lkdGg9IjI0IiAgaGVpZ2h0PSIyNCIgIHZpZXdCb3g9IjAgMCAyNCAyNCIgIGZpbGw9Im5vbmUiICBzdHJva2U9IiMwMDAiIHN0eWxlPSJiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmOyBib3JkZXItcmFkaXVzOiAycHgiICBzdHJva2Utd2lkdGg9IjIiICBzdHJva2UtbGluZWNhcD0icm91bmQiICBzdHJva2UtbGluZWpvaW49InJvdW5kIj4gIDxwYXRoIGQ9Ik0xMiAydjIwIiAvPiAgPHBhdGggZD0ibTIxIDE2LTUgNSIgLz4gIDxwYXRoIGQ9Im0yMSAyMS01LTUiIC8+ICA8cGF0aCBkPSJNMjIgMTJIMiIgLz4gIDxwYXRoIGQ9Ik04IDMgMyA4IiAvPiAgPHBhdGggZD0iTTggOCAzIDMiIC8+ICA8Y2lyY2xlIGN4PSIxOC41IiBjeT0iNS41IiByPSIyLjUiIC8+ICA8Y2lyY2xlIGN4PSI1LjUiIGN5PSIxOC41IiByPSIyLjUiIC8+PC9zdmc+) - https://lucide.dev/icons/tic-tac-toe
 * @see https://lucide.dev/guide/packages/lucide - Documentation
 *
 * @returns {Array}
 *
 */
const TicTacToe: IconNode = [
  ['path', { d: 'M12 2v20' }],
  ['path', { d: 'm21 16-5 5' }],
  ['path', { d: 'm21 21-5-5' }],
  ['path', { d: 'M22 12H2' }],
  ['path', { d: 'M8 3 3 8' }],
  ['path', { d: 'M8 8 3 3' }],
  ['circle', { cx: '18.5', cy: '5.5', r: '2.5' }],
  ['circle', { cx: '5.5', cy: '18.5', r: '2.5' }],
];

export default TicTacToe;
