import { computed, reactive, readonly } from 'vue'
import { PHONE_PATTERN, STORAGE_KEY } from '@/constants/app'
import { formatDateTime, maskPhone } from '@/utils/format'

/**
 * 行程记录单例：整个应用共享同一份数据，
 * 组件通过 useTravelCode() 读取响应式状态与操作方法。
 */
const state = reactive({
  phone: '',
  cities: [],
  updatedAt: 0,
})

let hydrated = false

/**
 * 规整城市数组：过滤非法项并按展示名去重
 * @param {unknown} input
 * @returns {Array<{id: string, display: string, short: string, province: string}>}
 */
function normalizeCities(input) {
  if (!Array.isArray(input)) return []
  const seen = new Set()
  return input.reduce((list, item) => {
    if (!item || typeof item.display !== 'string') return list
    const display = item.display.trim()
    if (!display || seen.has(display)) return list
    seen.add(display)
    list.push({
      id: String(item.id ?? display),
      display,
      short: String(item.short ?? display),
      province: String(item.province ?? ''),
    })
    return list
  }, [])
}

/** 首次调用时从 localStorage 恢复记录（只执行一次） */
function hydrate() {
  if (hydrated) return
  hydrated = true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw)
    if (typeof parsed?.phone === 'string' && PHONE_PATTERN.test(parsed.phone)) {
      state.phone = parsed.phone
    }
    state.cities = normalizeCities(parsed?.cities)
    state.updatedAt = Date.now() 
  } catch (error) {
    console.warn('[travelcode] 本地记录读取失败，已忽略', error)
  }
}

/** 写入 localStorage（失败时不阻断主流程） */
function persist() {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        phone: state.phone,
        cities: state.cities,
        updatedAt: state.updatedAt,
      }),
    )
  } catch (error) {
    console.warn('[travelcode] 本地记录保存失败', error)
  }
}

const hasData = computed(() => Boolean(state.phone) && state.cities.length > 0)
const maskedPhone = computed(() => maskPhone(state.phone))
const updatedText = computed(() => formatDateTime(state.updatedAt))
const cityText = computed(() => state.cities.map((city) => city.display).join('、'))

/**
 * 保存一条新的行程记录
 * @param {{ phone: string, cities: Array }} payload
 */
function saveRecord({ phone, cities }) {
  state.phone = phone
  state.cities = normalizeCities(cities)
  state.updatedAt = Date.now()
  persist()
}

/**
 * 仅刷新「更新于」时间
 * @returns {boolean} 是否刷新成功（无记录时返回 false）
 */
function refreshRecord() {
  if (!hasData.value) return false
  state.updatedAt = Date.now()
  persist()
  return true
}

/** 清空本地记录（胶囊菜单「清除记录」使用） */
function clearRecord() {
  state.phone = ''
  state.cities = []
  state.updatedAt = 0
  persist()
}

export function useTravelCode() {
  hydrate()
  return {
    record: readonly(state),
    hasData,
    maskedPhone,
    updatedText,
    cityText,
    saveRecord,
    refreshRecord,
    clearRecord,
  }
}
