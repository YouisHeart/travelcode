/**
 * 应用级常量
 * 集中管理文案、存储键与校验规则，避免散落在组件里。
 */

export const APP_TITLE = '通信行程卡'

/** 本地存储键（带版本号，方便日后结构升级时做迁移） */
export const STORAGE_KEY = 'travelcode:record:v1'

/** 手机号规则：中国大陆 11 位，1 开头、第二位 3-9 */
export const PHONE_LENGTH = 11
export const PHONE_PATTERN = /^1[3-9]\d{9}$/

/** 最多可添加的到访城市数量 */
export const MAX_CITY_COUNT = 8

/** 城市搜索结果最多展示条数 */
export const CITY_SEARCH_LIMIT = 40

/** 热门城市（按常用度排序，取 name 字段匹配） */
export const HOT_CITY_NAMES = [
  '北京',
  '上海',
  '广州',
  '深圳',
  '杭州',
  '成都',
  '重庆',
  '武汉',
  '西安',
  '南京',
  '长沙',
  '郑州',
]

/** 行程卡正文中的固定说明（与原型文案保持一致） */
export const TRAVEL_NOTE =
  ''

/** 隐私与协议文案（演示用途） */
export const PRIVACY_TEXT =
  '本页面为演示示例：手机号与到访城市仅保存在当前设备本地，不会上传服务器，也不会用于任何商业用途。清除浏览器数据或卸载应用后将一并删除。'

export const TERMS_TEXT =
  '本页面仅用于前端交互演示，不提供真实的防疫行程核验服务。请以官方渠道发布的行程信息为准。'
