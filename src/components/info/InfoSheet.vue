<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { ElButton, ElMessage } from 'element-plus'
import BottomSheet from '@/components/BottomSheet.vue'
import BaseIcon from '@/components/BaseIcon.vue'
import PhoneStep from '@/components/info/PhoneStep.vue'
import CityStep from '@/components/info/CityStep.vue'
import { MAX_CITY_COUNT, PHONE_PATTERN } from '@/constants/app'
import { useTravelCode } from '@/composables/useTravelCode'
import { haptic } from '@/utils/format'

/**
 * 信息填写浮层：手机号 → 到访城市 两步式流程
 * 表单状态集中在这里，两个步骤组件保持无状态、可复用。
 */
const STEP_PHONE = 1
const STEP_CITY = 2

const props = defineProps({
  modelValue: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const { record, saveRecord } = useTravelCode()

const step = ref(STEP_PHONE)
const phone = ref('')
const cities = ref([])
const agreed = ref(false)
const phoneError = ref('')
const cityError = ref('')
const submitting = ref(false)

let submitTimer = 0

const isPhoneStep = computed(() => step.value === STEP_PHONE)
const title = computed(() => (isPhoneStep.value ? '获取我的行程卡' : '填写到访城市'))
const description = computed(() =>
  isPhoneStep.value
    ? '填写本人手机号，生成专属动态行程卡'
    : `您于前 14 天内到达或途经的城市，最多 ${MAX_CITY_COUNT} 个`,
)
const primaryText = computed(() => (isPhoneStep.value ? '下一步' : '生成行程卡'))

/** 每次打开都从已有记录回填，避免用户重复输入 */
watch(
  () => props.modelValue,
  (open) => {
    if (!open) return
    step.value = STEP_PHONE
    phone.value = record.phone
    cities.value = record.cities.map((city) => ({ ...city }))
    agreed.value = Boolean(record.phone)
    phoneError.value = ''
    cityError.value = ''
  },
)

watch(phone, () => {
  if (phoneError.value) phoneError.value = ''
})

watch(
  cities,
  () => {
    if (cityError.value) cityError.value = ''
  },
  { deep: true },
)

onBeforeUnmount(() => window.clearTimeout(submitTimer))

function handleModel(value) {
  // 生成过程中不允许关闭，避免状态中断
  if (!value && submitting.value) return
  emit('update:modelValue', value)
}

function handleNext() {
  if (isPhoneStep.value) {
    if (!PHONE_PATTERN.test(phone.value)) {
      phoneError.value = phone.value ? '手机号格式不正确，请检查后重试' : '请输入 11 位手机号'
      return
    }
    if (!agreed.value) {
      ElMessage.warning('请先阅读并同意《服务协议》和《隐私政策》')
      return
    }
    phoneError.value = ''
    step.value = STEP_CITY
    return
  }

  if (!cities.value.length) {
    cityError.value = '请至少选择一个到访城市'
    return
  }

  submit()
}

function handleBack() {
  if (submitting.value) return
  cityError.value = ''
  step.value = STEP_PHONE
}

function submit() {
  submitting.value = true
  haptic(10)
  // 模拟一次生成耗时，让「生成中」状态可被感知
  submitTimer = window.setTimeout(() => {
    saveRecord({ phone: phone.value, cities: cities.value })
    submitting.value = false
    emit('update:modelValue', false)
    ElMessage.success({ message: '行程卡已生成', duration: 1600 })
  }, 720)
}
</script>

<template>
  <BottomSheet
    :model-value="modelValue"
    :label="title"
    :closable="!submitting"
    @update:model-value="handleModel"
  >
    <header class="info__head">
      <span class="info__badge">
        <BaseIcon :name="isPhoneStep ? 'phone' : 'location'" :size="20" />
      </span>
      <div class="info__head-text">
        <h2 class="info__title">{{ title }}</h2>
        <p class="info__desc">{{ description }}</p>
      </div>
    </header>

    <div
      class="info__progress"
      role="progressbar"
      :aria-valuenow="step"
      aria-valuemin="1"
      aria-valuemax="2"
      :aria-label="`第 ${step} 步，共 2 步`"
    >
      <span class="info__progress-bar" :style="{ width: isPhoneStep ? '50%' : '100%' }"></span>
    </div>

    <div class="info__body">
      <Transition name="info-step" mode="out-in">
        <PhoneStep
          v-if="isPhoneStep"
          key="phone"
          :model-value="phone"
          :agreed="agreed"
          :error="phoneError"
          @update:model-value="phone = $event"
          @update:agreed="agreed = $event"
        />
        <CityStep
          v-else
          key="city"
          :model-value="cities"
          :error="cityError"
          @update:model-value="cities = $event"
        />
      </Transition>
    </div>

    <footer class="info__foot">
      <ElButton class="info__submit" type="primary" :loading="submitting" @click="handleNext">
        {{ submitting ? '生成中…' : primaryText }}
      </ElButton>

      <button
        v-if="!isPhoneStep"
        type="button"
        class="info__back"
        :disabled="submitting"
        @click="handleBack"
      >
        上一步
      </button>
    </footer>
  </BottomSheet>
</template>

<style scoped>
.info__head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 40px 18px 2px;
}

.info__badge {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 14px;
  background: var(--tc-green-wash);
  color: var(--tc-green);
}

.info__head-text {
  min-width: 0;
}

.info__title {
  font-size: 19px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--tc-ink);
}

.info__desc {
  margin-top: 4px;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--tc-ink-4);
}

.info__progress {
  height: 3px;
  margin-bottom: 20px;
  overflow: hidden;
  border-radius: var(--tc-radius-pill);
  background: var(--tc-line-soft);
}

.info__progress-bar {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--tc-green);
  transition: width var(--tc-dur) var(--tc-ease-out);
}

.info__body {
  padding-bottom: 4px;
}

.info__foot {
  padding-top: 20px;
}

.info__submit {
  width: 100%;
  height: 48px;
  border-radius: var(--tc-radius-md);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.info__back {
  display: block;
  width: 100%;
  height: 40px;
  margin-top: 6px;
  font-size: 13.5px;
  color: var(--tc-ink-3);
}

.info__back:disabled {
  color: var(--tc-ink-4);
  opacity: 0.6;
}

.info-step-enter-active,
.info-step-leave-active {
  transition:
    opacity 0.18s var(--tc-ease-out),
    transform 0.18s var(--tc-ease-out);
}

.info-step-enter-from {
  opacity: 0;
  transform: translate3d(12px, 0, 0);
}

.info-step-leave-to {
  opacity: 0;
  transform: translate3d(-12px, 0, 0);
}
</style>
