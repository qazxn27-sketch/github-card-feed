<div align="center">

# 🌸 GitHub 项目卡片流

### GitHub Card Feed

**像刷短视频一样刷 GitHub 项目**

一屏一卡，竖向滑动。中文先看懂，感兴趣再点进去下载。

[![License: MIT](https://img.shields.io/badge/License-MIT-pink.svg)](LICENSE)
[![Android APK](https://img.shields.io/badge/Android-APK%20下载-brightgreen.svg)](https://github.com/qazxn27-sketch/github-card-feed/releases/download/android-debug-latest/github-card-feed-debug.apk)
[![在线演示](https://img.shields.io/badge/在线演示-GitHub%20Pages-blue.svg)](https://qazxn27-sketch.github.io/github-card-feed/)
[![PWA](https://img.shields.io/badge/PWA-可加到桌面-purple.svg)](https://qazxn27-sketch.github.io/github-card-feed/)
[![Capacitor](https://img.shields.io/badge/Capacitor-9-119EFF.svg)](https://capacitorjs.com/)

**[📱 下载安卓 APK](https://github.com/qazxn27-sketch/github-card-feed/releases/download/android-debug-latest/github-card-feed-debug.apk)** · **[🌐 在线刷一刷](https://qazxn27-sketch.github.io/github-card-feed/)** · **[⭐ 给个 Star](https://github.com/qazxn27-sketch/github-card-feed)**

</div>

---

## ✨ 亮点速览

- 🎴 **刷卡片发现**：竖向一屏一卡、惯性滑动吸附，打开就刷，不用想「搜什么」
- 🀄 **中文解读**：项目简介英文先上屏、中文一句话后补，原文可折叠对照，英文不好也能逛
- 🆕 **每日新发**：每天拉近 3 天新建的高星优质项目，NEW 角标 + 更新红点，新鲜出炉先睹为快
- 🏆 **四榜排行**：周增长 / 月增长 / 总星标 / 总下载，什么火、什么在涨，一目了然
- ⬇️ **Release 直达下载**：详情页直接列资产（文件名 / 大小 / 下载量），不用翻仓库找安装包
- 🎨 **你的背景你做主**：自选壁纸、暗罩浓度、字体大小、粉色毛玻璃 + 花瓣，刷项目也要好看
- 🚫 **越刷越懂你**：长按「不感兴趣」、屏蔽词、隐藏已看、星标/语言偏好，内容自己调教
- 📳 **iOS 式触感**：安卓原生震动 + 合成咔哒音模拟触感引擎，请求设备最高刷新率跟手滑动
- ⚡ **缓存先行**：频道热门池本地缓存、刷新零等待轮换，重复刷卡不重复请求
- 🆓 **完全开源免费**：MIT 协议，单文件前端，网页 / PWA / 安卓 APK 同一套代码，可自部署

## 🖼️ 界面预览

| 卡片流 | 排行榜 | 详情与下载 |
| :---: | :---: | :---: |
| <img src="docs/screenshot-feed.svg" width="240" alt="卡片流界面示意图"> | <img src="docs/screenshot-leaderboard.svg" width="240" alt="排行榜界面示意图"> | <img src="docs/screenshot-detail.svg" width="240" alt="详情与下载界面示意图"> |

> 上图为界面示意图（SVG 绘制，示例数据），非真机截图。真机效果点上方「在线刷一刷」或装 APK 体验。

## 💡 灵感与定位

灵感借鉴了 [Komi Store](https://github.com/komi-store/komi-store) 等 GitHub 项目发现类应用——它们证明了「在手机上发现开源项目」是真需求。但本项目走另一条路线：**不是商店式列表浏览，而是短视频式沉浸刷卡**。

打开就刷，一屏一个项目；中文先看懂，感兴趣再点进去看详情和下载；刷到不喜欢的长按屏蔽，越刷越对胃口。为安卓用户提供 iOS 式的感官体验，同时保持安卓高刷的跟手流畅。

## 🆚 和 Komi Store 有什么不同

先说清：Komi Store 是成熟得多的跨平台应用商店（安卓/桌面、Release 浏览安装与更新管理、多源下载等），本项目不和它拼商店功能，拼的是「刷着发现」的体验。只列可核实的差异，各有侧重，欢迎都试试：

| | 🌸 GitHub 项目卡片流（本项目） | Komi Store |
| --- | --- | --- |
| 定位 | 刷卡片发现新项目，轻量、打开就刷 | 应用商店：发现、安装、更新已发布应用 |
| 发现方式 | 竖向一屏一卡沉浸刷卡，七频道（推荐/新发/AI/效率/设计/开发/学习） | 商店式分类、趋势与列表浏览 |
| 中文体验 | 卡片简介英文先上屏、中文一句话解读后补，原文可折叠对照 | 项目页 README 可翻译 |
| 每日新发 | 专设频道：近 3 天**新建**且高星的优质项目，NEW 角标 + 红点提醒 | 有最近发布/趋势等榜单，偏已发布应用 |
| 排行榜 | 周增长 / 月增长 / 总星标 / 总下载四榜（口径界面内标注） | 趋势 / 热门发布 / 最受欢迎等 |
| 个性化 | 自选背景图、暗罩、字体、屏蔽词、不感兴趣、隐藏已看、内容偏好六分组设置 | 商店与安装相关设置 |
| 触感与流畅 | 安卓原生震动 + 合成咔哒音、请求最高刷新率、缓存先行 | 原生跨平台应用 |
| 体量与部署 | MIT 开源，单文件前端，网页/PWA/APK 同一套代码，可自部署 | Apache-2.0 开源，Kotlin Multiplatform 原生应用 |

一句话：**想找工具装应用，用 Komi Store；想每天花几分钟刷刷有什么新项目，用卡片流。**

## 🎯 适合谁

- ✅ 喜欢逛 GitHub、找新工具新项目，但手机上刷列表太累的人
- ✅ 英文阅读吃力，想先看中文一句话再决定点不点进去的人
- ✅ 想第一时间发现刚发布的高星新项目（AI 工具、效率神器、好玩的开源）的人
- ✅ 安卓用户，想要 iOS 式细腻触感 + 高刷跟手 + 好看壁纸的人
- ❌ 需要管理已安装应用更新、批量装软件的人——那是商店类应用的活，推荐 Komi Store

## 📚 功能全景

### 刷卡发现
- **七个频道**：推荐 / 新发 / AI / 效率 / 设计 / 开发 / 学习，每频道热门池轮换，刷新换一批未看过的
- **每日新发**：近 3 天新建、星标 >30、有简介、非 fork 的优质项目（优先有标签），NEW 角标；新一天首次打开有应用内提醒与频道红点，可设启动直达
- **搜索与收藏**：实时搜索 GitHub 项目；双击封面或点爱心收藏（存本机），可导出收藏 JSON
- **分享**：卡片 ↗ 分享项目链接（Web Share，失败自动复制）

### 榜单与下载
- **四榜**：周增长 / 月增长（周期内新建项目星标排序）/ 总星标 / 总下载，口径在界面内标注，不冒充官方数据
- **Release 下载**：详情页列最新 Release 资产（文件名 / 大小 / 已下载次数），直达下载；无 Release 时给出 Releases 页入口

### 中文体验
- 简介英文先上屏、中文后补，原文折叠对照；免费分层翻译（浏览器内置 Translator API → MyMemory → Google gtx），失败自动降级英文，不阻塞刷卡
- 翻译缓存本机（最多 300 条），设置页可关

### 个性化设置（顶栏 ⚙，六分组，全部存本机、即时生效）
1. **外观**：背景图自选/默认/纯渐变、暗罩浓度、字体大小、花瓣动画、流畅模式
2. **内容偏好**：默认频道、每批卡数、最低星标、语言偏好、隐藏已看、屏蔽词、已屏蔽恢复
3. **播放与触感**：触感音效、震动独立开关、中文翻译、封面图省流量策略
4. **通知与更新**：每日新项目应用内提醒、启动直达新发、自动刷新间隔、检查更新
5. **数据与存储**：缓存大小显示、清除缓存（二次确认，收藏/设置保留）、导出收藏
6. **关于**：版本、仓库、反馈入口、版权说明

### 触感与性能
- 安卓原生震动（Capacitor Haptics）+ Web Audio 合成咔哒音，五档反馈（点按/切换/收藏/成功/滚动落位），可分别关
- 请求设备最高刷新率（90/120Hz），原生滚动不劫持手势，毛玻璃分级降级，流畅模式一键保帧率
- 频道池缓存先行、后台更新，刷新从本地池轮换，请求合并；日常刷卡不打 GitHub 接口

## 🚀 使用方式

### 方式一：安卓 APK（推荐）
[直接下载最新 APK](https://github.com/qazxn27-sketch/github-card-feed/releases/download/android-debug-latest/github-card-feed-debug.apk)（约 4.4MB），安卓手机打开安装（需允许「安装未知应用」）。每次推送相关文件，GitHub Actions 自动构建并更新这个下载。

> 当前为 **debug 调试签名**真机验收版，**不可上架应用市场**；覆盖安装需同为 debug 签名。正式签名与上架在路线图中。

### 方式二：在线网页 / PWA
打开 https://qazxn27-sketch.github.io/github-card-feed/ 直接刷；手机浏览器「加到桌面」即 PWA 全屏使用。

### 方式三：自部署
无构建、无依赖，单文件前端直连 GitHub 公开 API：

```bash
git clone https://github.com/qazxn27-sketch/github-card-feed.git
cd github-card-feed
python3 -m http.server 8000   # 或任意静态服务器 / 直接打开 index.html
# 打开 http://localhost:8000
```

## 🛠️ 开发构建

- **前端**：单文件 `index.html`，无框架、无构建步骤
- **安卓壳**：Capacitor 9（原生震动、最高刷新率、离线打包、vector 图标/启动屏）
- **云端构建**：GitHub Actions（`.github/workflows/android.yml`）在相关文件推送 main 时自动构建，更新 `android-debug-latest` 预发布；打 `v*` tag 发正式版 Release
- **本地构建**（Node 24+、JDK 21、Android SDK；Capacitor 9 CLI 要求 Node ≥24）：

```bash
npm install
npm run cap:sync        # 复制网页到 www/ 并同步到 android/
cd android && ./gradlew assembleDebug
# APK 在 android/app/build/outputs/apk/debug/app-debug.apk
```

注：仓库只存放文本文件，`gradle-wrapper.jar` 与图标 PNG 不进仓；本地若缺 wrapper jar，先装 Gradle 后在 `android/` 执行 `gradle wrapper` 生成。

## 📊 数据说明

- 项目数据来自 GitHub 公开 API，未登录限流：搜索 10 次/分钟、核心 60 次/小时
- 频道池缓存 6 小时、搜索缓存 15 分钟、榜单缓存 30 分钟；触发限流时界面提示并优先展示缓存
- 总下载榜为星标最高 12 个热门项目范围内汇总各近 5 个 Release 资产下载量（GitHub 无全网下载榜接口），界面内标注范围
- 周/月增长榜以周期内新建项目星标排序，界面内标注口径
- 翻译为免费接口，质量以接口为准，专有名词可能不准，英文原文可折叠对照

## 🗺️ 路线图

- [x] 卡片流核心体验（七频道 / 收藏 / 搜索 / 详情下载）
- [x] 中文翻译接入（简介，免费分层方案）
- [x] 四榜排行（周/月增长、总星标、总下载）
- [x] 设置页与内容偏好（自选背景 / 屏蔽词 / 不感兴趣 / 每日新发）
- [x] 安卓应用壳（Capacitor + Actions 自动构建 APK）
- [ ] 成熟安卓应用：正式签名、上架、每日新项目真推送通知（需原生通知插件）
- [ ] 内容质量持续打磨：更准的中文解读、README 摘要翻译、个性化推荐与订阅频道
- [ ] 接入 GitHub Token（核心限流提升至 5000 次/小时）
- [ ] 赞助与可持续：内容与体验做扎实后，探索赞助支持长期维护

## 🤝 参与贡献

欢迎 Issue 反馈问题、提想法，也欢迎 PR。刷到 bug 或有想要的频道/榜单，开 [Issue](https://github.com/qazxn27-sketch/github-card-feed/issues) 告诉我们。

如果这个项目对你有用，点个 ⭐ Star 就是最大的鼓励；也欢迎分享给爱逛 GitHub 的朋友。

## 🙏 致谢

- [Komi Store](https://github.com/komi-store/komi-store)——灵感来源，证明了手机端发现开源项目的价值
- GitHub 公开 API——项目数据来源
- 每一位开源作者——你们的项目是卡片流的全部内容

## 📄 说明与 License

本项目与 GitHub, Inc. 无关。项目数据与封面版权归各原项目所有。

默认壁纸（`assets/wallpaper.js`）图片版权归原作者所有，仅供个人学习使用；如有侵权，请联系删除（开 Issue 即可），删除该文件后背景自动回退粉色樱花渐变。用户自选壁纸仅保存在本地设备。

[MIT License](LICENSE) © qazxn27-sketch
