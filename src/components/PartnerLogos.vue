<script setup>
import dianxin from '@/assets/dianxin.svg?component'
import liantong from '@/assets/liantong.svg?component'
import yidong from '@/assets/yidong.svg?component'
import tongxinyuan from '@/assets/tongxinyuan.svg?component'

/**
 * 联合提供服务方
 * 图标使用各服务方 SVG 组件（官方/项目自绘图形），
 * 文字标注保留服务方名称，用于还原原型底部的「本服务联合提供」区域。
 */
const PARTNERS = [
  {
    key: 'caict',
    name: '中国信通院',
    en: '',
    icon: tongxinyuan,
  },
  {
    key: 'telecom',
    name: '中国电信',
    en: 'CHINA TELECOM',
    icon: dianxin,
  },
  {
    key: 'mobile',
    name: '中国移动',
    en: 'CHINA MOBILE',
    icon: yidong,
  },
  {
    key: 'unicom',
    name: '中国联通',
    en: 'CHINA UNICOM',
    icon: liantong,
  },
]
</script>

<template>
  <ul class="partners" aria-label="本服务联合提供方">
    <li v-for="partner in PARTNERS" :key="partner.key" class="partner">
      <component :is="partner.icon" class="partner__mark" aria-hidden="true" />
      <span class="partner__text">
        <span class="partner__name">{{ partner.name }}</span>
        <span class="partner__en">{{ partner.en }}</span>
      </span>
    </li>
  </ul>
</template>

<style scoped>
.partners {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  margin-top: 15px;
  color: var(--tc-white);
}

.partner {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

/* 直接作用在 SVG 组件根元素上 */
.partner__mark {
  width: 15px;
  height: 15px;
  flex: none;
  opacity: 0.95;
}

.partner__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.partner__name {
  font-size: clamp(9px, 2.65vw, 10.5px);
  font-weight: 700;
  letter-spacing: 0.3px;
  line-height: 1.25;
  white-space: nowrap;
}

.partner__en {
  font-size: clamp(4.5px, 1.35vw, 5.5px);
  letter-spacing: 0.2px;
  line-height: 1.3;
  opacity: 0.78;
  white-space: nowrap;
}
</style>