<script setup>
import BaseIcon from '@/components/BaseIcon.vue'

defineEmits(['back', 'menu'])
</script>

<template>
  <header class="nav">
    <button type="button" class="nav__back" aria-label="返回" @click="$emit('back')">
      <BaseIcon name="back" :size="22" :stroke-width="2.2" />
    </button>

    <span class="nav__title">通信行程卡</span>

    <button
      type="button"
      class="nav__capsule"
      aria-label="更多操作"
      aria-haspopup="dialog"
      @click="$emit('menu')"
    >
      <BaseIcon name="dots" :size="17" />
      <span class="nav__capsule-divider" aria-hidden="true"></span>
      <BaseIcon name="target" :size="16" :stroke-width="1.9" />
    </button>
  </header>
</template>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: var(--tc-z-nav);
  display: flex;
  align-items: center;
  height: calc(var(--tc-nav-h) + env(safe-area-inset-top));
  padding: env(safe-area-inset-top) 12px 0;
  background: var(--tc-nav);
}

.nav__back {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  margin-left: -6px;
  border-radius: var(--tc-radius-pill);
  color: var(--tc-ink);
  transition: background-color var(--tc-dur-fast) var(--tc-ease-out);
}

.nav__back:active {
  background: rgba(0, 0, 0, 0.06);
}

.nav__title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: clamp(16px, 4.6vw, 18px);
  font-weight: 500;
  letter-spacing: 0.2px;
  color: var(--tc-ink);
  white-space: nowrap;
}

/* 右侧胶囊按钮：还原小程序右上角的「更多」形态 */
.nav__capsule {
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: 76px;
  height: 28px;
  margin-left: auto;
  padding: 0 8px;
  border-radius: var(--tc-radius-pill);
  background: rgba(255, 255, 255, 0.96);
  box-shadow: var(--tc-shadow-capsule);
  color: var(--tc-ink);
  transition: background-color var(--tc-dur-fast) var(--tc-ease-out);
}

.nav__capsule:active {
  background: #f0f0f0;
}

.nav__capsule-divider {
  width: 1px;
  height: 14px;
  background: rgba(0, 0, 0, 0.12);
}
</style>
