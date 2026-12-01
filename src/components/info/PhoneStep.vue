<script setup>
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'
import BaseIcon from '@/components/BaseIcon.vue'
import { PHONE_LENGTH, PRIVACY_TEXT, TERMS_TEXT } from '@/constants/app'
import { toDigits } from '@/utils/format'

/**
 * 第一步：填写手机号
 * 使用原生 input 是为了完全掌控数字键盘、逐位清洗与输入框内的 +86 前缀，
 * 校验结果由父级（InfoSheet）统一保管。
 */
const props = defineProps({
  modelValue: { type: String, default: '' },
  agreed: { type: Boolean, default: false },
  error: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue', 'update:agreed'])

const inputRef = ref(null)

function handleInput(event) {
  const target = event.target
  const digits = toDigits(target.value).slice(0, PHONE_LENGTH)
  // 输入法/粘贴可能带入非数字字符，这里直接把 DOM 值纠正过来
  if (target.value !== digits) target.value = digits
  if (digits !== props.modelValue) emit('update:modelValue', digits)
}

function clear() {
  emit('update:modelValue', '')
  inputRef.value?.focus()
}

function handleAgree(event) {
  emit('update:agreed', event.target.checked)
}

function showDoc(event, title, content) {
  event.preventDefault()
  event.stopPropagation()
  ElMessageBox.alert(content, title, {
    confirmButtonText: '我知道了',
    customClass: 'tc-dialog',
  })
}
</script>

<template>
  <div class="phone">
    <label class="phone__label" for="tc-phone">手机号码</label>

    <div class="phone__field" :class="{ 'is-error': Boolean(error) }">
      <span class="phone__prefix">+86</span>
      <span class="phone__divider" aria-hidden="true"></span>
      <input
        id="tc-phone"
        ref="inputRef"
        class="phone__input"
        type="tel"
        inputmode="numeric"
        autocomplete="tel-national"
        :maxlength="PHONE_LENGTH"
        :value="modelValue"
        placeholder="请输入本人手机号"
        @input="handleInput"
      />
      <button
        v-if="modelValue"
        type="button"
        class="phone__clear"
        aria-label="清空手机号"
        @click="clear"
      >
        <BaseIcon name="clear" :size="16" />
      </button>
    </div>

    <p class="phone__hint" :class="{ 'is-error': Boolean(error) }" role="status">
      {{ error || '仅用于生成本人行程卡，数据只保存在本机' }}
    </p>

    <div class="agree">
      <label class="agree__control">
        <input type="checkbox" class="agree__input" :checked="agreed" @change="handleAgree" />
        <span class="agree__box" aria-hidden="true">
          <BaseIcon name="check" :size="11" :stroke-width="3" />
        </span>
        <span class="sr-only">同意《服务协议》和《隐私政策》</span>
      </label>

      <p class="agree__text">
        我已阅读并同意<button
          type="button"
          class="agree__link"
          @click="showDoc($event, '服务协议', TERMS_TEXT)"
        >
          《服务协议》</button
        >和<button
          type="button"
          class="agree__link"
          @click="showDoc($event, '隐私政策', PRIVACY_TEXT)"
        >
          《隐私政策》
        </button>
      </p>
    </div>
  </div>
</template>

<style scoped>
.phone__label {
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--tc-ink-2);
}

.phone__field {
  display: flex;
  align-items: center;
  height: 52px;
  padding: 0 10px 0 14px;
  border-radius: var(--tc-radius-md);
  background: var(--tc-fill);
  transition:
    background-color var(--tc-dur-fast) var(--tc-ease-out),
    box-shadow var(--tc-dur-fast) var(--tc-ease-out);
}

.phone__field:focus-within {
  background: var(--tc-white);
  box-shadow: 0 0 0 1.5px var(--tc-green) inset;
}

.phone__field.is-error {
  background: var(--tc-white);
  box-shadow: 0 0 0 1.5px var(--tc-danger) inset;
}

.phone__prefix {
  font-size: 15px;
  font-weight: 600;
  color: var(--tc-ink-2);
}

.phone__divider {
  width: 1px;
  height: 18px;
  margin: 0 10px;
  background: #dfe2e8;
}

.phone__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  background: transparent;
  font-size: 17px;
  font-weight: 500;
  letter-spacing: 1.2px;
  color: var(--tc-ink);
  outline: none;
}

.phone__input::placeholder {
  font-size: 15px;
  font-weight: 400;
  letter-spacing: 0;
  color: var(--tc-ink-4);
}

.phone__clear {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  flex: none;
  color: #c5c9d1;
}

.phone__hint {
  margin-top: 8px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--tc-ink-4);
}

.phone__hint.is-error {
  color: var(--tc-danger);
}

/* ---------- 协议勾选 ---------- */
.agree {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 18px;
}

.agree__control {
  position: relative;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  flex: none;
  margin-top: -2px;
  cursor: pointer;
}

.agree__input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.agree__box {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1px solid #c9ced6;
  background: var(--tc-white);
  color: transparent;
  transition:
    background-color var(--tc-dur-fast) var(--tc-ease-out),
    border-color var(--tc-dur-fast) var(--tc-ease-out);
}

.agree__input:checked + .agree__box {
  background: var(--tc-green);
  border-color: var(--tc-green);
  color: var(--tc-white);
}

.agree__input:focus-visible + .agree__box {
  box-shadow: 0 0 0 3px rgba(83, 164, 108, 0.22);
}

.agree__text {
  flex: 1;
  font-size: 12px;
  line-height: 18px;
  color: var(--tc-ink-3);
}

.agree__link {
  font-size: inherit;
  color: var(--tc-green);
}
</style>
