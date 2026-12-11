import type { IconNode } from '../types';

/**
 * @name flower
 * @description Lucide SVG icon node.
 *
 * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiAgd2lkdGg9IjI0IiAgaGVpZ2h0PSIyNCIgIHZpZXdCb3g9IjAgMCAyNCAyNCIgIGZpbGw9Im5vbmUiICBzdHJva2U9IiMwMDAiIHN0eWxlPSJiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmOyBib3JkZXItcmFkaXVzOiAycHgiICBzdHJva2Utd2lkdGg9IjIiICBzdHJva2UtbGluZWNhcD0icm91bmQiICBzdHJva2UtbGluZWpvaW49InJvdW5kIj4gIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjMiIC8+ICA8cGF0aCBkPSJNMTIgMTYuNUE0LjUgNC41IDAgMSAxIDcuNSAxMiA0LjUgNC41IDAgMSAxIDEyIDcuNWE0LjUgNC41IDAgMSAxIDQuNSA0LjUgNC41IDQuNSAwIDEgMS00LjUgNC41IiAvPiAgPHBhdGggZD0iTTEyIDcuNVY5IiAvPiAgPHBhdGggZD0iTTcuNSAxMkg5IiAvPiAgPHBhdGggZD0iTTE2LjUgMTJIMTUiIC8+ICA8cGF0aCBkPSJNMTIgMTYuNVYxNSIgLz4gIDxwYXRoIGQ9Im04IDggMS44OCAxLjg4IiAvPiAgPHBhdGggZD0iTTE0LjEyIDkuODggMTYgOCIgLz4gIDxwYXRoIGQ9Im04IDE2IDEuODgtMS44OCIgLz4gIDxwYXRoIGQ9Ik0xNC4xMiAxNC4xMiAxNiAxNiIgLz48L3N2Zz4=) - https://lucide.dev/icons/flower
 * @see https://lucide.dev/guide/packages/lucide - Documentation
 *
 * @returns {Array}
 *
 */
const Flower: IconNode = [
  ['circle', { cx: '12', cy: '12', r: '3' }],
  [
    'path',
    {
      d: 'M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5',
    },
  ],
  ['path', { d: 'M12 7.5V9' }],
  ['path', { d: 'M7.5 12H9' }],
  ['path', { d: 'M16.5 12H15' }],
  ['path', { d: 'M12 16.5V15' }],
  ['path', { d: 'm8 8 1.88 1.88' }],
  ['path', { d: 'M14.12 9.88 16 8' }],
  ['path', { d: 'm8 16 1.88-1.88' }],
  ['path', { d: 'M14.12 14.12 16 16' }],
];

export default Flower;
