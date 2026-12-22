# GitHub 项目卡片流 · GitHub Card Feed

像刷短视频一样刷 GitHub 项目。为安卓用户提供 iOS 式的感官体验，同时保持安卓高刷的跟手流畅。

> 一屏一卡，竖向滑动。每个项目一张毛玻璃卡片：封面、简介、星数、语言、标签。双击收藏，点开看详情和 Release 下载。

**在线刷**：https://qazxn27-sketch.github.io/github-card-feed/ （GitHub Pages，手机浏览器打开可加到桌面）

| 卡片流 | 排行榜 | 详情与下载 |
| :---: | :---: | :---: |
| <img src="docs/screenshot-feed.svg" width="240" alt="卡片流界面示意图"> | <img src="docs/screenshot-leaderboard.svg" width="240" alt="排行榜界面示意图"> | <img src="docs/screenshot-detail.svg" width="240" alt="详情与下载界面示意图"> |

> 上图为界面示意图（SVG 绘制，示例数据），非真机截图。

## 功能

- **卡片流**：竖向一屏一卡，惯性滑动吸附，六个频道（推荐 / AI / 效率 / 设计 / 开发 / 学习）
- **中文翻译**：项目简介英文先上屏、中文后补，英文原文可折叠查看；收藏页设置里可关
- **排行榜**：周增长 / 月增长 / 总星标 / 总下载 四榜（口径在界面内标注）
- **下载链接**：有 Release 的项目在详情页直接列出资产下载（文件名 / 大小 / 已下载次数）
- **搜索与收藏**：实时搜索 GitHub 项目，双击封面或点爱心收藏（存本机）
- **触感反馈**：合成咔哒音 + 震动模拟 iOS 触感引擎，可关
- **高刷兼容**：原生滚动不劫持手势，毛玻璃降级，流畅模式一键关模糊保帧率
- **快**：频道热门池本地缓存先行、后台更新，刷新从本地池轮换未展示项目，请求合并
- **壁纸**：默认背景图（`assets/wallpaper.js`）版权归原作者、仅个人学习使用；点顶栏「图」可从本机选一张覆盖，只存在你的设备上
- **PWA**：可加到安卓桌面，全屏使用

## 本地运行

无构建、无依赖，单文件前端直连 GitHub 公开 API。

```bash
# 方式一：直接用浏览器打开 index.html（PWA / Service Worker 需 http 环境）
# 方式二：任意静态服务器
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 安卓 App

Capacitor 壳打包同一套卡片流：原生触感震动（Haptics 插件）、请求设备最高刷新率（90/120Hz）、网页资源离线打包进 APK、粉色图标与启动屏。

**下载安装**：到本仓库 [Releases](https://github.com/qazxn27-sketch/github-card-feed/releases) 下载 `github-card-feed-debug.apk`，安卓手机打开安装即可（需允许「安装未知应用」）。

**签名说明**：当前 APK 为 **debug 调试签名**，仅供真机验收，**不可上架应用市场**；覆盖安装新版需同为 debug 签名（换正式签名时需先卸载旧版）。

**云端构建**：GitHub Actions（`.github/workflows/android.yml`）在相关文件推送到 main 时自动构建并上传 artifact；手动触发 workflow 或打 `v*` tag 时同时发布 Release 附 APK。

**本地构建**（需 Node 20+、JDK 21、Android SDK）：

```bash
npm install
npm run cap:sync        # 复制网页到 www/ 并同步到 android/
cd android && ./gradlew assembleDebug
# APK 在 android/app/build/outputs/apk/debug/app-debug.apk
```

注：仓库只存放文本文件，`gradle-wrapper.jar` 与图标 PNG 不进仓（图标/启动屏为 vector drawable）；本地若缺 wrapper jar，先装 Gradle 后在 `android/` 执行 `gradle wrapper` 生成。

## 数据说明

- 项目数据来自 GitHub 公开 API，未登录限流：搜索 10 次/分钟、核心 60 次/小时。
- 频道池缓存 6 小时、搜索缓存 15 分钟、榜单缓存 30 分钟；日常刷卡与刷新走本地缓存，不打 GitHub。
- 首次搜索新词、首次打开未缓存详情仍需等待接口；触发限流时界面会提示并优先展示缓存。
- 总下载榜为星标最高 12 个热门项目范围内汇总各近 5 个 Release 资产下载量（GitHub 无全网下载榜接口），界面内标注范围。
- 周/月增长榜以周期内新建项目星标排序，界面内标注口径。
- 中文翻译走免费分层方案，任一成功即用：① 浏览器内置 Translator API（设备端翻译，视浏览器支持，如新版 Chrome）② MyMemory 免费接口（匿名额度按 IP 计、每日有限，超额自动跳过）③ Google gtx 非官方端点（可能被限流）。
- 翻译结果缓存在本机（最多 300 条），重复刷卡不重复请求；全部失败时降级显示英文原文，不阻塞刷卡。翻译质量以免费接口为准，专有名词可能不准，英文原文可折叠对照。

## 路线图

- [x] Muse 空间版
- [x] 独立 Web 版 / PWA（本仓库）
- [x] 中文翻译接入（简介，免费分层方案）
- [ ] README 摘要中文翻译
- [ ] 接入 GitHub Token（核心限流 5000 次/小时）
- [x] 安卓应用壳（Capacitor：原生触感、高刷、离线打包，Actions 构建 APK）
- [ ] 安卓正式签名与上架
- [ ] 个性化推荐与订阅频道

## 说明

本项目与 GitHub, Inc. 无关。项目数据与封面版权归各原项目所有。
默认壁纸（`assets/wallpaper.js`）图片版权归原作者所有，仅供个人学习使用；如有侵权，请联系删除（开 Issue 即可），删除该文件后背景自动回退粉色樱花渐变。用户自选壁纸仅保存在本地设备。

## License

[MIT](LICENSE)
