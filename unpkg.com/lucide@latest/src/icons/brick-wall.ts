import type { IconNode } from '../types';

/**
 * @name brick-wall
 * @description Lucide SVG icon node.
 *
 * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiAgd2lkdGg9IjI0IiAgaGVpZ2h0PSIyNCIgIHZpZXdCb3g9IjAgMCAyNCAyNCIgIGZpbGw9Im5vbmUiICBzdHJva2U9IiMwMDAiIHN0eWxlPSJiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmOyBib3JkZXItcmFkaXVzOiAycHgiICBzdHJva2Utd2lkdGg9IjIiICBzdHJva2UtbGluZWNhcD0icm91bmQiICBzdHJva2UtbGluZWpvaW49InJvdW5kIj4gIDxyZWN0IHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgeD0iMyIgeT0iMyIgcng9IjIiIC8+ICA8cGF0aCBkPSJNMTIgOXY2IiAvPiAgPHBhdGggZD0iTTE2IDE1djYiIC8+ICA8cGF0aCBkPSJNMTYgM3Y2IiAvPiAgPHBhdGggZD0iTTMgMTVoMTgiIC8+ICA8cGF0aCBkPSJNMyA5aDE4IiAvPiAgPHBhdGggZD0iTTggMTV2NiIgLz4gIDxwYXRoIGQ9Ik04IDN2NiIgLz48L3N2Zz4=) - https://lucide.dev/icons/brick-wall
 * @see https://lucide.dev/guide/packages/lucide - Documentation
 *
 * @returns {Array}
 *
 */
const BrickWall: IconNode = [
  ['rect', { width: '18', height: '18', x: '3', y: '3', rx: '2' }],
  ['path', { d: 'M12 9v6' }],
  ['path', { d: 'M16 15v6' }],
  ['path', { d: 'M16 3v6' }],
  ['path', { d: 'M3 15h18' }],
  ['path', { d: 'M3 9h18' }],
  ['path', { d: 'M8 15v6' }],
  ['path', { d: 'M8 3v6' }],
];

export default BrickWall;
