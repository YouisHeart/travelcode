/**
 * 内置图标集（24 × 24 画布，线性风格，stroke 跟随 currentColor）
 * 说明：全部为本项目自绘图标，仅作为静态字符串注入 SVG；
 * 不接受任何外部输入，因此使用 v-html 渲染是安全边界内的做法。
 */
export const ICONS = {
  /* 导航 */
  back: '<path d="M15.2 5 8.2 12l7 7"/>',
  dots: '<circle cx="5.2" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="18.8" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
  target:
    '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/>',

  /* 通用 */
  close: '<path d="M6.6 6.6 17.4 17.4M17.4 6.6 6.6 17.4"/>',
  clear:
    '<circle cx="12" cy="12" r="9.2" fill="currentColor" stroke="none"/><path d="M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6" stroke="#ffffff" stroke-width="1.9"/>',
  check: '<path d="m5 12.6 4.4 4.3L19 6.6"/>',
  plus: '<path d="M12 5.4v13.2M5.4 12h13.2"/>',
  'chevron-right': '<path d="m9.6 5.4 6.4 6.6-6.4 6.6"/>',

  /* 业务 */
  phone:
    '<path d="M6.2 3.6h2.9a1 1 0 0 1 1 .8l.5 2.6a1 1 0 0 1-.5 1.1l-1.5.9a12.4 12.4 0 0 0 5.9 5.9l.9-1.5a1 1 0 0 1 1.1-.5l2.6.5a1 1 0 0 1 .8 1v2.9a1.6 1.6 0 0 1-1.8 1.6A17 17 0 0 1 4.6 5.4a1.6 1.6 0 0 1 1.6-1.8Z"/>',
  location:
    '<path d="M12 20.6s6.6-5.8 6.6-10.4A6.6 6.6 0 1 0 5.4 10.2c0 4.6 6.6 10.4 6.6 10.4Z"/><circle cx="12" cy="10.2" r="2.4"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.4"/><path d="m15.6 15.6 4.4 4.4"/>',
  edit: '<path d="M4.4 19.6h3.9L19.1 8.8a2.1 2.1 0 0 0 0-3l-.9-.9a2.1 2.1 0 0 0-2.9 0L4.4 15.7v3.9Z"/><path d="m14.4 6.7 2.9 2.9"/>',
  refresh: '<path d="M19.6 12a7.6 7.6 0 1 1-2.4-5.5"/><path d="M20 4.6v4.4h-4.4"/>',
  info: '<circle cx="12" cy="12" r="8.4"/><path d="M12 11.2v5.2"/><circle cx="12" cy="8" r="1.05" fill="currentColor" stroke="none"/>',
  shield:
    '<path d="M12 3.5 19 6v6.1c0 4.4-2.9 7.4-7 8.4-4.1-1-7-4-7-8.4V6l7-2.5Z"/><path d="m9.2 12 2 2 3.6-3.8"/>',
  trash:
    '<path d="M4.6 6.8h14.8"/><path d="M9.6 6.8V4.9h4.8v1.9"/><path d="M6.6 6.8l.8 12.3h9.2l.8-12.3"/><path d="M10.4 10.6v5.4M13.6 10.6v5.4"/>',
}

/** 判断是否内置图标，供组件 props 校验使用 */
export const ICON_NAMES = Object.freeze(Object.keys(ICONS))
