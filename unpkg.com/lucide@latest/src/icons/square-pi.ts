import type { IconNode } from '../types';

/**
 * @name square-pi
 * @description Lucide SVG icon node.
 *
 * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiAgd2lkdGg9IjI0IiAgaGVpZ2h0PSIyNCIgIHZpZXdCb3g9IjAgMCAyNCAyNCIgIGZpbGw9Im5vbmUiICBzdHJva2U9IiMwMDAiIHN0eWxlPSJiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmOyBib3JkZXItcmFkaXVzOiAycHgiICBzdHJva2Utd2lkdGg9IjIiICBzdHJva2UtbGluZWNhcD0icm91bmQiICBzdHJva2UtbGluZWpvaW49InJvdW5kIj4gIDxyZWN0IHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgeD0iMyIgeT0iMyIgcng9IjIiIC8+ICA8cGF0aCBkPSJNNyA3aDEwIiAvPiAgPHBhdGggZD0iTTEwIDd2MTAiIC8+ICA8cGF0aCBkPSJNMTYgMTdhMiAyIDAgMCAxLTItMlY3IiAvPjwvc3ZnPg==) - https://lucide.dev/icons/square-pi
 * @see https://lucide.dev/guide/packages/lucide - Documentation
 *
 * @returns {Array}
 *
 */
const SquarePi: IconNode = [
  ['rect', { width: '18', height: '18', x: '3', y: '3', rx: '2' }],
  ['path', { d: 'M7 7h10' }],
  ['path', { d: 'M10 7v10' }],
  ['path', { d: 'M16 17a2 2 0 0 1-2-2V7' }],
];

export default SquarePi;
