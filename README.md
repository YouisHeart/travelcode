# 通信行程卡 · 移动端演示页

按原型稿 1:1 还原的「通信大数据行程卡」单页应用：Vue 3 + Vite + Element Plus，移动端优先，可直接打包成 APK。

<p>
  <img src="./design/preview-form.png" width="260" alt="填写手机号" />
  <img src="./design/preview-card.png" width="260" alt="行程卡卡面" />
</p>

## 功能

- **首次进入自动引导**：底部浮层分两步填写「手机号 → 到访城市」，手机号做强校验（11 位、1 开头、第二位 3-9），需勾选《服务协议》《隐私政策》后才能继续。
- **卡面实时生成**：手机号自动脱敏为 `138****5678`，更新时间取当前系统时间，到访城市以「广东省广州市」形式拼接展示。
- **城市选择**：内置 308 个地级行政区，支持热门城市快捷选择、关键词搜索、自定义城市，最多 8 个，可单个删除或一键清空。
- **本地持久化**：手机号、城市、更新时间写入 `localStorage`，刷新 / 重启应用后自动恢复。
- **右上角胶囊菜单**：重新填写、刷新行程卡（更新「更新于」时间）、清除本地记录、关于本页面。
- **移动端细节**：安全区适配（刘海 / 底部小黑条）、软键盘顶起浮层、滚动锁定、点击震动反馈、`prefers-reduced-motion` 降级、44px 以上点击热区。

## 技术栈

| 依赖 | 版本 | 说明 |
| --- | --- | --- |
| Vue | 3.5 | `<script setup>` 组合式 API |
| Vite | 8 | 构建与开发服务器 |
| Element Plus | 2.14 | 输入框、按钮、轻提示、弹窗（按需引入，主题已桥接品牌绿） |
| Prettier | 3.x | 统一代码风格（`npm run format`） |

无额外运行时依赖；图标全部为项目内手绘 SVG（`src/utils/icons.js`），不依赖图标字体或外链资源。

## 运行与构建

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # 产物输出到 dist/
npm run preview  # 本地预览构建产物
npm run format   # Prettier 统一格式（.prettierrc.json）
```

需要在真机上调试时，用 `npm run dev -- --host` 启动后通过局域网 IP 访问。

构建产物使用相对路径（`base: './'`），可直接放到 `file://` 或任意子目录下运行。

## 打包为 APK

推荐用 Capacitor 将 `dist/` 包进原生壳（WebView 直接同源加载，无需服务器）：

```bash
npm i -D @capacitor/cli @capacitor/android
npx cap init travelcode com.example.travelcode --web-dir=dist
npm run build
npx cap add android
npx cap sync android
npx cap open android   # 在 Android Studio 中打 APK / AAB
```

打包时注意：

- `android:windowSoftInputMode="adjustResize"`（Capacitor 默认），配合代码里的 `visualViewport` 监听，软键盘不会遮挡输入框；
- 若需要全屏沉浸式（状态栏透明），页面已通过 `env(safe-area-inset-*)` 预留安全区；
- `localStorage` 在 WebView 中被清除应用数据时会一并删除，符合「仅保存在本机」的说明。

## 目录结构

```
src/
├── App.vue                     # 页面骨架：导航 / 绿色主体 / 底部推广位 / 浮层
├── main.js                     # 入口，仅装配样式与根组件
├── styles/
│   ├── tokens.css              # 设计变量（颜色、圆角、动效、Element Plus 主题桥接）
│   ├── base.css                # 重置与全局排版
│   └── element.css             # Element Plus 外观微调
├── components/
│   ├── AppNavBar.vue           # 顶部导航 + 胶囊按钮
│   ├── TravelCard.vue          # 卡面（波浪标签、脱敏手机号、绿色标识、到访城市）
│   ├── TravelMark.vue          # 绿色行程卡标识（手绘 SVG）
│   ├── PartnerLogos.vue        # 联合提供服务方
│   ├── AdBanner.vue            # 底部「一证通查」推广位
│   ├── BottomSheet.vue         # 通用底部浮层（滚动锁定 / 焦点接管 / 键盘避让）
│   ├── ActionSheet.vue         # 操作菜单
│   ├── BaseIcon.vue            # 图标出口
│   └── info/
│       ├── InfoSheet.vue       # 两步表单编排与校验
│       ├── PhoneStep.vue       # 第一步：手机号 + 协议
│       └── CityStep.vue        # 第二步：城市搜索 / 选择
├── composables/
│   ├── useTravelCode.js        # 行程记录单例（本地存储、脱敏、格式化）
│   ├── useBodyScrollLock.js    # 浮层滚动锁（支持多层叠加）
│   └── useViewportOffset.js    # 软键盘避让
├── data/cities.js              # 城市数据与搜索
├── utils/{format,icons}.js     # 工具函数与图标定义
└── constants/app.js            # 文案、校验规则、存储键
```

## 设计还原说明

原型为 500 × 1034 的截图，本实现以 390px 宽度为基准等比换算，关键数值：

| 元素 | 值 |
| --- | --- |
| 主色 | `#53A46C`（导航底色 `#F6F6F6`，浅绿标签 `#DCEFE4`） |
| 卡片 | 宽 `100% - 2 × clamp(18px, 7.2vw, 32px)`，圆角 12px，顶部波浪标签高 38px |
| 标题 | 桌面宽 8 倍字号（`clamp(26px, 8.4vw, 34px)`） |
| 正文 | 卡面正文 `clamp(13.5px, 4vw, 15.5px)`，行高 1.55 |
| 细则文字 | `clamp(8.5px, 2.34vw, 9.6px)`，保证在 360px 上仍单行显示 |
| 绿色标识 | `clamp(120px, min(40vw, 20vh), 158px)`，矮屏自动收缩 |

卡片顶部的浅绿标签用 SVG 绘制了与原型一致的「两端高、中间低」波浪边（`viewBox="0 0 340 38"`，`preserveAspectRatio="none"` 横向自适应）。

## 数据与隐私

- 全部数据仅保存在当前设备的 `localStorage`（键：`travelcode:record:v1`），不会发起任何网络请求。
- 页面为前端演示示例，不提供真实的防疫行程核验能力，见「关于本页面」。
- 城市数据仅用于演示选择与搜索，不追求行政区划的完整覆盖。

## 兼容性

面向 Chrome 110+ / Android WebView 110+ / iOS Safari 16+：

- 使用 `100dvh`、`env(safe-area-inset-*)`、`visualViewport`、`clamp()/min()` 等现代特性；
- 已关闭点击高亮、双击缩放，`touch-action: manipulation` 规避 300ms 点击延迟。