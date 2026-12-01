<script setup>
import { ElMessage } from 'element-plus'
import BaseIcon from '@/components/BaseIcon.vue'

/** 底部「一证通查」推广位：演示入口，不请求真实服务 */
function handleEntry() {
  ElMessage({ message: '“一证通查”为演示入口，暂未接入真实服务', type: 'info', duration: 1800 })
}
</script>

<template>
  <footer class="adbar">
    <button type="button" class="adbar__entry" @click="handleEntry">
      <span class="adbar__title">一证通查来了！</span>
      <span class="adbar__link">
        立即点击进入
        <BaseIcon name="chevron-right" :size="11" :stroke-width="2.6" />
      </span>
    </button>

    <button type="button" class="adbar__promo" @click="handleEntry">
      <span class="adbar__promo-line">全国移动电话卡“一证通查”</span>
      <span class="adbar__promo-line">防范诈骗，保护你我</span>
    </button>
  </footer>
</template>

<style scoped>
.adbar {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: var(--tc-z-bar);
  display: flex;
  align-items: center;
  gap: 10px;
  height: calc(var(--tc-bar-h) + env(safe-area-inset-bottom));
  padding: 6px 14px calc(6px + env(safe-area-inset-bottom));
  background: var(--tc-bar);
}

.adbar__entry {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  min-width: 0;
  text-align: left;
}

.adbar__title {
  max-width: 100%;
  overflow: hidden;
  font-size: clamp(13px, 3.85vw, 15px);
  font-weight: 600;
  color: var(--tc-ink);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.adbar__link {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  font-size: clamp(11px, 3.2vw, 12.5px);
  color: var(--tc-ink-3);
  white-space: nowrap;
}

.adbar__promo {
  display: flex;
  flex: 0 0 58%;
  flex-direction: column;
  gap: 1px;
  max-width: 250px;
  padding: 5px 10px;
  border-radius: var(--tc-radius-sm);
  background: #000;
  color: var(--tc-white);
  text-align: center;
  line-height: 1.42;
  transition: transform var(--tc-dur-fast) var(--tc-ease-out);
}

.adbar__promo:active {
  transform: scale(0.985);
}

.adbar__promo-line {
  overflow: hidden;
  font-size: clamp(10.5px, 3.1vw, 12.5px);
  font-weight: 600;
  letter-spacing: 0.2px;
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* 大屏预览时与 520px 版心对齐 */
@media (min-width: 600px) {
  .adbar {
    right: auto;
    left: 50%;
    width: 520px;
    transform: translateX(-50%);
  }
}
</style>
