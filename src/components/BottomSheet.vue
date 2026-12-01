<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import BaseIcon from '@/components/BaseIcon.vue'
import { useBodyScrollLock } from '@/composables/useBodyScrollLock'
import { useViewportOffset } from '@/composables/useViewportOffset'

/**
 * 移动端底部浮层
 * - 打开时锁定页面滚动、接管焦点，关闭后还原；
 * - 软键盘弹出时自动上移（兼容只缩小 visualViewport 的 WebView）；
 * - 支持 Esc 关闭，背景点击可配置。
 */
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  /** 无障碍名称 */
  label: { type: String, default: '操作面板' },
  closable: { type: Boolean, default: true },
  closeOnBackdrop: { type: Boolean, default: true },
  showGrabber: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue'])

const panelRef = ref(null)
const offset = useViewportOffset()
const panelStyle = computed(() => ({ '--sheet-offset': `${offset.value}px` }))

let lastActiveElement = null

useBodyScrollLock(() => props.modelValue)

function close() {
  emit('update:modelValue', false)
}

function handleBackdrop() {
  if (props.closeOnBackdrop) close()
}

function handleKeydown(event) {
  if (event.key !== 'Escape' || !props.closable) return
  event.stopPropagation()
  close()
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      lastActiveElement = document.activeElement
      await nextTick()
      panelRef.value?.focus({ preventScroll: true })
      document.addEventListener('keydown', handleKeydown)
      return
    }

    document.removeEventListener('keydown', handleKeydown)
    lastActiveElement?.focus?.({ preventScroll: true })
    lastActiveElement = null
  },
)

onBeforeUnmount(() => document.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="tc-fade">
      <div v-if="modelValue" class="sheet-mask" @click.self="handleBackdrop"></div>
    </Transition>

    <Transition name="tc-slide">
      <section
        v-if="modelValue"
        ref="panelRef"
        class="sheet"
        role="dialog"
        aria-modal="true"
        :aria-label="label"
        tabindex="-1"
        :style="panelStyle"
      >
        <span v-if="showGrabber" class="sheet__grabber" aria-hidden="true"></span>

        <button v-if="closable" type="button" class="sheet__close" aria-label="关闭" @click="close">
          <BaseIcon name="close" :size="17" />
        </button>

        <slot />
      </section>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sheet-mask {
  position: fixed;
  inset: 0;
  z-index: var(--tc-z-sheet);
  background: var(--tc-backdrop);
}

.sheet {
  position: fixed;
  right: 0;
  bottom: var(--sheet-offset, 0px);
  left: 0;
  z-index: calc(var(--tc-z-sheet) + 1);
  display: flex;
  flex-direction: column;
  max-width: 520px;
  max-height: calc(100dvh - 44px - var(--sheet-offset, 0px));
  margin-right: auto;
  margin-left: auto;
  padding: 10px 20px calc(16px + env(safe-area-inset-bottom));
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--tc-white);
  border-radius: var(--tc-radius-sheet) var(--tc-radius-sheet) 0 0;
  box-shadow: var(--tc-shadow-sheet);
  transition: bottom var(--tc-dur) var(--tc-ease-out);
  -webkit-overflow-scrolling: touch;
}

.sheet:focus {
  outline: none;
}

.sheet__grabber {
  width: 36px;
  height: 4px;
  margin: 0 auto 6px;
  border-radius: var(--tc-radius-pill);
  background: #e4e6eb;
}

.sheet__close {
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--tc-line-soft);
  color: var(--tc-ink-4);
  transition: background-color var(--tc-dur-fast) var(--tc-ease-out);
}

.sheet__close:active {
  background: #e8eaee;
}

/* 遮罩淡入淡出 */
.tc-fade-enter-active,
.tc-fade-leave-active {
  transition: opacity var(--tc-dur) var(--tc-ease-out);
}

.tc-fade-enter-from,
.tc-fade-leave-to {
  opacity: 0;
}

/* 面板上滑 */
.tc-slide-enter-active {
  transition: transform var(--tc-dur-slow) var(--tc-ease-out);
}

.tc-slide-leave-active {
  transition: transform var(--tc-dur) var(--tc-ease-in);
}

.tc-slide-enter-from,
.tc-slide-leave-to {
  transform: translate3d(0, 100%, 0);
}
</style>
