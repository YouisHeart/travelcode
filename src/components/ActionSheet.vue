<script setup>
import BottomSheet from '@/components/BottomSheet.vue'
import BaseIcon from '@/components/BaseIcon.vue'

/**
 * 底部操作菜单（移动端 ActionSheet）
 */
defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '更多操作' },
  /** [{ key, label, icon, hint?, disabled? }] */
  actions: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue', 'select'])

function close() {
  emit('update:modelValue', false)
}

function handleModel(value) {
  emit('update:modelValue', value)
}

function handleSelect(action) {
  if (action.disabled) return
  emit('select', action.key)
  close()
}
</script>

<template>
  <BottomSheet
    :model-value="modelValue"
    :label="title"
    :closable="false"
    @update:model-value="handleModel"
  >
    <h2 class="actions__title">{{ title }}</h2>

    <ul class="actions">
      <li v-for="action in actions" :key="action.key">
        <button
          type="button"
          class="actions__item"
          :disabled="action.disabled"
          @click="handleSelect(action)"
        >
          <span class="actions__icon">
            <BaseIcon :name="action.icon" :size="18" />
          </span>
          <span class="actions__text">
            <span class="actions__label">{{ action.label }}</span>
            <span v-if="action.hint" class="actions__hint">{{ action.hint }}</span>
          </span>
          <BaseIcon name="chevron-right" :size="14" class="actions__arrow" />
        </button>
      </li>
    </ul>

    <button type="button" class="actions__cancel" @click="close">取消</button>
  </BottomSheet>
</template>

<style scoped>
.actions__title {
  padding: 6px 0 14px;
  font-size: 15px;
  font-weight: 600;
  text-align: center;
  color: var(--tc-ink);
}

.actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.actions__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 52px;
  padding: 10px 12px;
  border-radius: 14px;
  background: var(--tc-line-soft);
  text-align: left;
  transition: background-color var(--tc-dur-fast) var(--tc-ease-out);
}

.actions__item:active {
  background: #e9ebef;
}

.actions__icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  flex: none;
  border-radius: 10px;
  background: var(--tc-white);
  color: var(--tc-green);
}

.actions__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.actions__label {
  font-size: 14.5px;
  font-weight: 500;
  color: var(--tc-ink);
}

.actions__hint {
  margin-top: 2px;
  font-size: 11.5px;
  color: var(--tc-ink-4);
}

.actions__arrow {
  color: var(--tc-ink-4);
}

.actions__cancel {
  width: 100%;
  height: 48px;
  margin-top: 10px;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 500;
  color: var(--tc-ink-3);
  transition: background-color var(--tc-dur-fast) var(--tc-ease-out);
}

.actions__cancel:active {
  background: var(--tc-line-soft);
}
</style>
