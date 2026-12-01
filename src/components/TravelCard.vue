<script setup>
import { computed } from 'vue'
import TravelMark from '@/components/TravelMark.vue'
import { TRAVEL_NOTE } from '@/constants/app'

/**
 * 行程卡卡面（纯展示组件，数据由父级注入）
 */
const props = defineProps({
  /** 已脱敏手机号 */
  phone: { type: String, default: '' },
  /** 已格式化的更新时间 */
  updatedAt: { type: String, default: '' },
  /** 到访城市展示名数组 */
  cities: { type: Array, default: () => [] },
  /** 是否已有可展示的记录 */
  hasData: { type: Boolean, default: false },
})

const emit = defineEmits(['edit'])

const headline = computed(() =>
  props.hasData ? `${props.phone}的动态行程卡` : '待生成的动态行程卡',
)

const updatedLabel = computed(() => (props.hasData ? props.updatedAt : '--'))

const cityLabel = computed(() => (props.cities.length ? props.cities.join('、') : '暂无记录'))
</script>

<template>
  <article class="card" :class="{ 'card--empty': !hasData }" aria-label="动态行程卡">
    <!-- 顶部浅绿标签：底部为波浪形，与原型一致 -->
    <div class="card__tab">
      <svg class="card__tab-bg" viewBox="0 0 340 38" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="tc-tab-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#eefaf3" />
            <stop offset="100%" stop-color="#dcefe4" />
          </linearGradient>
        </defs>
        <path
          d="M0 0h340v16h-47c-17 0-25 22-41 22H80c-16 0-24-22-40-22H0Z"
          fill="url(#tc-tab-fill)"
        />
      </svg>
      <span class="card__tab-text">请收下绿色行程卡</span>
    </div>

    <div class="card__body">
      <p class="card__headline">{{ headline }}</p>
      <p class="card__updated">更新于：{{ updatedLabel }}</p>

      <TravelMark class="card__mark" />

      <div class="card__divider" role="presentation"></div>

      <p class="card__travel">
        您于前14天内到达或途经：<strong class="card__cities"
          >{{ cityLabel }}<template v-if="hasData">*</template></strong
        ><span class="card__note">{{ TRAVEL_NOTE }}</span>
      </p>

      <button v-if="!hasData" type="button" class="card__cta" @click="emit('edit')">
        填写信息，生成行程卡
      </button>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  margin-top: 22px;
  overflow: hidden;
  border-radius: var(--tc-radius-md);
  background: var(--tc-white);
  box-shadow: var(--tc-shadow-card);
}

/* ---------- 顶部标签 ---------- */
.card__tab {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 38px;
}

.card__tab-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.card__tab-text {
  position: relative;
  padding-bottom: 4px;
  font-size: clamp(11.5px, 3.1vw, 12.5px);
  letter-spacing: 0.6px;
  color: var(--tc-green-text);
}

/* ---------- 卡面主体 ---------- */
.card__body {
  padding: 10px 15px 15px;
}

.card__headline {
  text-align: center;
  font-size: clamp(14px, 4vw, 15.5px);
  font-weight: 600;
  letter-spacing: 0.2px;
  color: var(--tc-ink);
}

.card__updated {
  margin-top: 8px;
  text-align: center;
  font-size: clamp(13.5px, 3.9vw, 15px);
  color: var(--tc-ink-3);
  font-variant-numeric: tabular-nums;
}

.card__mark {
  /* 同时受宽度与高度约束，矮屏上自动缩小，保证首屏完整 */
  width: clamp(120px, min(40vw, 20vh), 158px);
  height: clamp(120px, min(40vw, 20vh), 158px);
  margin: 24px auto 0;
}

.card__divider {
  height: 1px;
  margin-top: 30px;
  background: var(--tc-line);
}

.card__travel {
  margin-top: 12px;
  font-size: clamp(13.5px, 4vw, 15.5px);
  line-height: 1.55;
  color: var(--tc-ink);
  word-break: break-word;
}

.card__cities {
  font-weight: 600;
}

.card__note {
  color: var(--tc-ink-2);
}

/* ---------- 空态引导 ---------- */
.card__cta {
  display: block;
  width: 100%;
  height: 42px;
  margin-top: 14px;
  border-radius: var(--tc-radius-md);
  background: var(--tc-green);
  color: var(--tc-white);
  font-size: 15px;
  font-weight: 600;
  transition:
    transform var(--tc-dur-fast) var(--tc-ease-out),
    background-color var(--tc-dur-fast) var(--tc-ease-out);
}

.card__cta:active {
  transform: scale(0.985);
  background: var(--tc-green-active);
}

.card--empty .card__mark {
  opacity: 0.92;
}
</style>
