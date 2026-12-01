import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * 软键盘出现时，把底部浮层抬到可视区域上方。
 *
 * 两种运行时表现：
 * - Android（adjustResize）：layout viewport 同步缩小，窗口高度已经变化，偏移为 0；
 * - iOS / 部分 WebView：只有 visualViewport 缩小，需要用高度差把浮层上移。
 *
 * @returns {import('vue').Ref<number>} 需要额外抬升的像素值
 */
export function useViewportOffset() {
  const offset = ref(0)
  let viewport = null

  const sync = () => {
    if (!viewport) return
    const hidden = window.innerHeight - viewport.height - viewport.offsetTop
    // 小于 80px 的差值多为浏览器地址栏收起等噪声，忽略
    offset.value = hidden > 80 ? Math.round(hidden) : 0
  }

  onMounted(() => {
    viewport = window.visualViewport ?? null
    if (!viewport) return
    viewport.addEventListener('resize', sync)
    viewport.addEventListener('scroll', sync)
    sync()
  })

  onBeforeUnmount(() => {
    if (!viewport) return
    viewport.removeEventListener('resize', sync)
    viewport.removeEventListener('scroll', sync)
  })

  return offset
}
