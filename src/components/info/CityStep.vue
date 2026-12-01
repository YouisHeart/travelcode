<script setup>
import { computed, ref, watch } from 'vue'
import { ElInput, ElMessage } from 'element-plus'
import BaseIcon from '@/components/BaseIcon.vue'
import { CITY_SEARCH_LIMIT, MAX_CITY_COUNT } from '@/constants/app'
import { HOT_CITIES, createCustomCity, searchCities } from '@/data/cities'

/**
 * 第二步：选择 / 搜索到访城市
 * 支持热门城市快捷选择、关键词搜索与自定义城市。
 */
const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  error: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue'])

const keyword = ref('')
/**
 * 本地镜像一份选中城市：
 * 连续点击时父级 props 尚未回流，直接读取 props 会丢失上一次选择。
 */
const selected = ref(props.modelValue.slice())

watch(
  () => props.modelValue,
  (value) => {
    if (value !== selected.value) selected.value = value.slice()
  },
)

const selectedIds = computed(() => new Set(selected.value.map((city) => city.id)))
const trimmedKeyword = computed(() => keyword.value.trim())
const results = computed(() => searchCities(trimmedKeyword.value, CITY_SEARCH_LIMIT))
const isFull = computed(() => selected.value.length >= MAX_CITY_COUNT)

/** 先更新本地状态，再通知父组件 */
function commit(next) {
  selected.value = next
  emit('update:modelValue', next)
}

function add(city) {
  if (selectedIds.value.has(city.id)) return
  if (isFull.value) {
    ElMessage.warning(`最多添加 ${MAX_CITY_COUNT} 个城市`)
    return
  }
  commit([...selected.value, city])
}

function remove(city) {
  commit(selected.value.filter((item) => item.id !== city.id))
}

function toggle(city) {
  if (selectedIds.value.has(city.id)) remove(city)
  else add(city)
}

function addCustom() {
  if (!trimmedKeyword.value) return
  const city = createCustomCity(trimmedKeyword.value)
  if (selectedIds.value.has(city.id)) return
  add(city)
  keyword.value = ''
}

function clearAll() {
  commit([])
}
</script>

<template>
  <div class="city">
    <div v-if="selected.length" class="city__selected">
      <div class="city__selected-head">
        <span>已选 {{ selected.length }}/{{ MAX_CITY_COUNT }}</span>
        <button type="button" class="city__clear" @click="clearAll">清空</button>
      </div>
      <ul class="city__chips">
        <li v-for="city in selected" :key="city.id">
          <button type="button" class="chip chip--picked" @click="remove(city)">
            {{ city.short }}
            <BaseIcon name="close" :size="11" :stroke-width="2.4" />
          </button>
        </li>
      </ul>
    </div>

    <div class="city__search tc-field">
      <el-input
        v-model="keyword"
        clearable
        placeholder="搜索城市，例如：广州"
        aria-label="搜索到访城市"
      >
        <template #prefix>
          <BaseIcon name="search" :size="16" />
        </template>
      </el-input>
    </div>

    <p v-if="error" class="city__error" role="status">{{ error }}</p>

    <div class="city__panel">
      <template v-if="trimmedKeyword">
        <ul v-if="results.length" class="city__list">
          <li v-for="city in results" :key="city.id">
            <button
              type="button"
              class="city-row"
              :class="{ 'is-selected': selectedIds.has(city.id) }"
              @click="toggle(city)"
            >
              <span class="city-row__name">{{ city.short }}</span>
              <span class="city-row__province">{{ city.province }}</span>
              <span class="city-row__action">
                <BaseIcon
                  :name="selectedIds.has(city.id) ? 'check' : 'plus'"
                  :size="15"
                  :stroke-width="2.4"
                />
              </span>
            </button>
          </li>
        </ul>

        <div v-else class="city__empty">
          <p class="city__empty-text">没有找到「{{ trimmedKeyword }}」</p>
          <button type="button" class="city__custom" @click="addCustom">
            <BaseIcon name="plus" :size="13" :stroke-width="2.6" />
            添加为自定义城市
          </button>
        </div>
      </template>

      <template v-else>
        <p class="city__hot-title">热门城市</p>
        <ul class="city__chips">
          <li v-for="city in HOT_CITIES" :key="city.id">
            <button
              type="button"
              class="chip"
              :class="{ 'is-selected': selectedIds.has(city.id) }"
              @click="toggle(city)"
            >
              <BaseIcon v-if="selectedIds.has(city.id)" name="check" :size="11" :stroke-width="3" />
              {{ city.short }}
            </button>
          </li>
        </ul>
        <p class="city__tip">结果包含您在前 14 天内停留 4 小时以上的国内城市</p>
      </template>
    </div>
  </div>
</template>

<style scoped>
/* ---------- 已选城市 ---------- */
.city__selected {
  margin-bottom: 14px;
}

.city__selected-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 12px;
  color: var(--tc-ink-4);
}

.city__clear {
  font-size: 12px;
  color: var(--tc-ink-3);
}

.city__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 30px;
  padding: 0 12px;
  border-radius: var(--tc-radius-pill);
  background: var(--tc-fill);
  font-size: 13px;
  color: var(--tc-ink-2);
  transition:
    background-color var(--tc-dur-fast) var(--tc-ease-out),
    color var(--tc-dur-fast) var(--tc-ease-out);
}

.chip.is-selected,
.chip--picked {
  background: var(--tc-green-wash);
  color: var(--tc-green-text);
  box-shadow: inset 0 0 0 1px rgba(83, 164, 108, 0.32);
}

.chip:active {
  opacity: 0.75;
}

/* ---------- 搜索与结果 ---------- */
.city__error {
  margin-top: 8px;
  font-size: 12px;
  color: var(--tc-danger);
}

.city__panel {
  margin-top: 14px;
}

.city__list {
  max-height: 232px;
  margin: 0 -4px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.city-row {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 11px 8px;
  border-radius: 10px;
  text-align: left;
  transition: background-color var(--tc-dur-fast) var(--tc-ease-out);
}

.city-row:active {
  background: var(--tc-line-soft);
}

.city-row__name {
  font-size: 15px;
  font-weight: 500;
  color: var(--tc-ink);
}

.city-row.is-selected .city-row__name {
  color: var(--tc-green-text);
}

.city-row__province {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  color: var(--tc-ink-4);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.city-row__action {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  flex: none;
  border-radius: 50%;
  background: var(--tc-fill);
  color: var(--tc-ink-3);
  transition:
    background-color var(--tc-dur-fast) var(--tc-ease-out),
    color var(--tc-dur-fast) var(--tc-ease-out);
}

.city-row.is-selected .city-row__action {
  background: var(--tc-green);
  color: var(--tc-white);
}

.city__empty {
  padding: 24px 0 8px;
  text-align: center;
}

.city__empty-text {
  font-size: 13px;
  color: var(--tc-ink-4);
}

.city__custom {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 36px;
  margin-top: 12px;
  padding: 0 16px;
  border-radius: var(--tc-radius-pill);
  background: var(--tc-green-wash);
  font-size: 13px;
  font-weight: 500;
  color: var(--tc-green-text);
}

/* ---------- 热门城市 ---------- */
.city__hot-title {
  margin-bottom: 10px;
  font-size: 12px;
  color: var(--tc-ink-4);
}

.city__tip {
  margin-top: 16px;
  font-size: 11.5px;
  color: var(--tc-ink-4);
}
</style>
