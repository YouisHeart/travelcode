<script setup>
import { computed, onMounted, ref } from 'vue'
import { ElConfigProvider, ElMessage, ElMessageBox } from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import AppNavBar from '@/components/AppNavBar.vue'
import TravelCard from '@/components/TravelCard.vue'
import PartnerLogos from '@/components/PartnerLogos.vue'
import AdBanner from '@/components/AdBanner.vue'
import InfoSheet from '@/components/info/InfoSheet.vue'
import ActionSheet from '@/components/ActionSheet.vue'
import { PRIVACY_TEXT } from '@/constants/app'
import { useTravelCode } from '@/composables/useTravelCode'

const { hasData, maskedPhone, updatedText, cityText, refreshRecord, clearRecord } = useTravelCode()

const infoVisible = ref(false)
const menuVisible = ref(false)

const menuActions = [
  { key: 'edit', label: '重新填写行程信息', icon: 'edit', hint: '修改手机号或到访城市' },
  { key: 'refresh', label: '刷新行程卡', icon: 'refresh', hint: '更新时间为当前系统时间' },
  { key: 'clear', label: '清除本地记录', icon: 'trash', hint: '删除后需要重新填写' },
  { key: 'about', label: '关于本页面', icon: 'info', hint: '演示说明与隐私政策' },
]

const cardCities = computed(() => cityText.value.split('、').filter(Boolean))

onMounted(() => {
  // 首次进入且没有记录时，自动弹出填写引导
  if (hasData.value) return
  window.setTimeout(() => {
    infoVisible.value = true
  }, 260)
})

function openInfo() {
  infoVisible.value = true
}

function handleBack() {
  ElMessage({ message: '已经是首页了', type: 'info', duration: 1500 })
}

function handleMenuSelect(key) {
  if (key === 'edit') {
    openInfo()
    return
  }

  if (key === 'refresh') {
    if (refreshRecord()) ElMessage.success({ message: '行程卡已刷新', duration: 1500 })
    return
  }

  if (key === 'clear') {
    confirmClear()
    return
  }

  if (key === 'about') openPrivacy()
}

function confirmClear() {
  ElMessageBox.confirm('清除后需要重新填写手机号与到访城市，确定继续吗？', '清除本地记录', {
    confirmButtonText: '确定清除',
    cancelButtonText: '取消',
    customClass: 'tc-dialog',
  })
    .then(() => {
      clearRecord()
      ElMessage.success({ message: '本地记录已清除', duration: 1500 })
    })
    .catch(() => {
      /* 用户取消，无需处理 */
    })
}

function openPrivacy() {
  ElMessageBox.alert(PRIVACY_TEXT, '关于本页面', {
    confirmButtonText: '我知道了',
    customClass: 'tc-dialog',
  })
}
</script>

<template>
  <ElConfigProvider :locale="zhCn">
    <div class="app">
      <AppNavBar @back="handleBack" @menu="menuVisible = true" />

      <main class="app__main">
        <section class="hero">
          <header class="hero__head">
            <h1 class="hero__title">通信大数据行程卡</h1>
            <p class="hero__subtitle">疫情防控，人人有责</p>
          </header>

          <TravelCard
            :phone="maskedPhone"
            :updated-at="updatedText"
            :cities="cardCities"
            :has-data="hasData"
            @edit="openInfo"
          />

          <div class="hero__notes">
            <p>结果包含您在前14天内到访的国家（地区）与停留4小时以上的国内城市</p>
            <p>色卡仅对到访地作提醒，不关联健康状况</p>
          </div>

          <section class="providers" aria-label="本服务联合提供">
            <div class="providers__divider">
              <span class="providers__divider-text">本服务联合提供</span>
            </div>

            <PartnerLogos />

            <p class="providers__hotline">客服热线：10000 / 10086 / 10010</p>
          </section>
        </section>
      </main>

      <AdBanner />

      <InfoSheet v-model="infoVisible" />
      <ActionSheet v-model="menuVisible" :actions="menuActions" @select="handleMenuSelect" />
    </div>
  </ElConfigProvider>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  padding-bottom: calc(var(--tc-bar-h) + env(safe-area-inset-bottom));
  background: var(--tc-white);
}

.app__main {
  display: flex;
  flex: 1;
  flex-direction: column;
}

/* ---------- 绿色主体 ---------- */
.hero {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 0 var(--tc-page-x);
  background: var(--tc-green);
}

.hero__head {
  padding-top: clamp(22px, 7.5vw, 32px);
  text-align: center;
}

.hero__title {
  font-size: clamp(26px, 8.4vw, 34px);
  font-weight: 700;
  line-height: 1.28;
  letter-spacing: 0.6px;
  color: var(--tc-white);
}

.hero__subtitle {
  margin-top: 6px;
  font-size: clamp(14px, 4vw, 16px);
  letter-spacing: 1px;
  color: rgba(255, 255, 255, 0.94);
}

.hero__notes {
  margin-top: 12px;
  font-size: clamp(8.5px, 2.34vw, 9.6px);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.88);
  text-align: center;
}

.hero__notes p + p {
  margin-top: 5px;
}

/* ---------- 服务方 ---------- */
.providers {
  margin-top: auto;
  padding: 16px 0 14px;
}

.providers__divider {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 0 16px;
}

.providers__divider::before,
.providers__divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: rgba(255, 255, 255, 0.5);
}

.providers__divider-text {
  font-size: clamp(12px, 3.3vw, 13.5px);
  color: rgba(255, 255, 255, 0.95);
  white-space: nowrap;
}

.providers__hotline {
  margin-top: 16px;
  font-size: clamp(11.5px, 3.3vw, 13px);
  letter-spacing: 0.3px;
  color: rgba(255, 255, 255, 0.9);
  text-align: center;
}

/* 大屏预览时保持手机版心，避免内容被拉宽 */
@media (min-width: 600px) {
  .app {
    width: 520px;
    margin: 0 auto;
    box-shadow: 0 0 32px rgba(0, 0, 0, 0.08);
  }
}
</style>
