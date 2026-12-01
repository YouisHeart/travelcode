import { onBeforeUnmount, watch } from 'vue'

/** 全局锁计数：允许多个浮层叠加打开时只在最后一个关闭时恢复滚动 */
let lockCount = 0
let savedHtmlOverflow = ''
let savedBodyOverflow = ''

function lockBody() {
  if (lockCount === 0) {
    savedHtmlOverflow = document.documentElement.style.overflow
    savedBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
  }
  lockCount += 1
}

function unlockBody() {
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount > 0) return
  document.documentElement.style.overflow = savedHtmlOverflow
  document.body.style.overflow = savedBodyOverflow
}

/**
 * 浮层打开时锁定页面滚动
 * @param {() => boolean} isActive 是否为打开状态
 */
export function useBodyScrollLock(isActive) {
  watch(
    isActive,
    (active) => {
      if (active) lockBody()
      else unlockBody()
    },
    { immediate: true },
  )

  onBeforeUnmount(() => {
    if (isActive()) unlockBody()
  })
}
