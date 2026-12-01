/**
 * 通用格式化 / 交互小工具
 */
import { PHONE_LENGTH } from '@/constants/app'

/**
 * 手机号脱敏：13800001111 -> 138****1111
 * @param {string} phone 完整手机号
 * @returns {string} 脱敏后的号码，入参不合法时返回空串
 */
export function maskPhone(phone) {
  if (typeof phone !== 'string' || phone.length !== PHONE_LENGTH) return ''
  return `${phone.slice(0, 3)}****${phone.slice(PHONE_LENGTH - 4)}`
}

const pad2 = (value) => String(value).padStart(2, '0')

/**
 * 时间戳格式化为 2022.04.09 15:04:38（原型中的展示格式）
 * @param {number} timestamp 毫秒时间戳
 * @returns {string}
 */
export function formatDateTime(timestamp) {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return ''
  const ymd = `${date.getFullYear()}.${pad2(date.getMonth() + 1)}.${pad2(date.getDate())}`
  const hms = `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`
  return `${ymd} ${hms}`
}

/**
 * 提取字符串中的数字，常用于手机号输入清洗
 * @param {unknown} value
 * @returns {string}
 */
export function toDigits(value) {
  return String(value ?? '').replace(/\D/g, '')
}

/**
 * 轻震动反馈：不支持或用户关闭时不报错（Android WebView / iOS 均安全降级）
 * @param {number} duration 毫秒
 */
export function haptic(duration = 8) {
  try {
    navigator.vibrate?.(duration)
  } catch {
    /* 忽略：部分 WebView 不支持震动 API */
  }
}
