<script setup>
import { computed } from 'vue'
import { ICONS } from '@/utils/icons'

/**
 * 统一图标出口
 * 图标内容来自 utils/icons.js 中的静态字符串，不接受外部输入。
 */
const props = defineProps({
  name: { type: String, required: true, validator: (value) => value in ICONS },
  size: { type: [Number, String], default: 20 },
  strokeWidth: { type: [Number, String], default: 2 },
  /** 传入后会作为可访问名称，否则视为装饰性图标 */
  label: { type: String, default: '' },
})

const markup = computed(() => ICONS[props.name] ?? '')
const dimension = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
</script>

<template>
  <svg
    class="base-icon"
    :width="dimension"
    :height="dimension"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
    focusable="false"
    v-html="markup"
  />
</template>

<style scoped>
.base-icon {
  flex: none;
  overflow: visible;
}
</style>
