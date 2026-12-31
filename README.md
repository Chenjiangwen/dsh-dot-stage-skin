# dsh-dot-stage-skin

为 DeepSeek Harness Web GUI 提供的全窗口「点阵纸」皮肤插件：海洋、长空、天象三种主题与场景转场，在纸面上用点阵 / 半调 / 网格 / 交叉排线等印法演出。

[English summary](#english-summary) · [独立网页](#独立网页) · [安装](#安装) · [开发](#开发) · [MIT License](LICENSE)

| 海洋 | 长空 | 天象 |
| --- | --- | --- |
| ![海洋：鲸鱼，半调印法](docs/screenshots/ocean.png) | ![长空：仙鹤，网格印法](docs/screenshots/sky.png) | ![天象：花叶，交叉印法](docs/screenshots/weather.png) |

![设置面板](docs/screenshots/panel.png)

## 功能

- 点阵纸墨主题：黑、白、羊皮卷、墨色，界面 token 跟皮肤一起切换。白纸使用纯白底 `#ffffff`，不加纸纹和暗角。
- 点阵 / 半调 / 网格 / 交叉排线舞台动画：海洋、长空、天象三套角色在纸面上巡游、换场，可调纸面、墨色、印法、速度、透明度、密度、大小、角度、缩放、动物大小、水纹、气泡等参数。
- 默认角色是 **随机**：从当前场景的角色里抽取，并避免连续重复；也可以在面板里固定某个角色和动作。
- 舞台自适应铺满：按窗口比例做 cover 缩放，16:9 正好铺满，3:2 / 16:10 裁两侧，21:9 等超宽屏把海平线贴住底边，不再出现上下或左右留白。
- 「画面」里有两个大小滑杆：**舞台大小**默认 `1.00×`、范围 `0.30×`–`1.60×`，小于 1× 时整个舞台围绕中心缩小、四周露出纸面，大于 1× 时继续放大裁切；**动物大小**默认 `1.00×`、范围 `0.50×`–`2.00×`，只缩放生物本身（围绕各自锚点），不改变游动轨迹，也不影响海面与水花。
- 墨色可选「自定」（点击弹出系统色盘自选颜色）、素白、玄墨、靛蓝、朱砂、松绿、琥珀或「随机」；随机在完整 24 位 RGB 里等概率取色，每场演出换一次，不是从有限色板里挑。
- 鲸鱼有三种出场舞，都参与随机巡游：`经典跃身`（程序绘制的座头鲸跃身，宽尾叶）、`喷水扬尾`、`母子深游`。
- 面板里的「场景」可选：**海洋**（默认；鲸鱼、虎鲸、海豚等）、**长空**（雄鹰、仙鹤、蜂鸟、猫头鹰、椋鸟群）、**天象**（烟花、花叶、雷雨、星夜、蒲公英、飞雪）、**全部轮演**、**转场**。长空与天象每个角色各 3 套编舞。
- 全部轮演按 海洋 →（鲲鹏）→ 长空 → 天象 →（雨落成海）→ 海洋 循环，每一幕 3 场。
- 右下角悬浮声波鱼入口：14 根圆角竖条的声波鱼会自动摆动；按住可拖动，位置保存在当前浏览器；单击打开皮肤设置面板。
- 插件图标与悬浮入口共用同一套声波鱼几何，图标是透明底的静态 SVG；右下角悬浮入口也只用声波鱼本身，无边框、无底色、无阴影。
- 皮肤只作用于 DSH Web GUI（DSH Web 与桌面 App 内嵌的 Web UI），不是终端 / CLI 皮肤。

## 独立网页

`web/` 里是用同一套引擎与设置面板构建的独立静态网页，不依赖 DSH，可直接部署：

- 在线演示：<https://dot-stage.chenjiangwen.cv/>（备选：<https://dot-stage.pages.dev/>）
- 构建：`node web/build.mjs`（可加输出路径，如 `node web/build.mjs dist/index.html`）
- 产物是单文件 `web/index.html`（CSS / JS / SVG 全部内联），可离线打开。
- 部署到 Cloudflare Pages：连接本仓库，Framework preset 选 None，构建命令留空，构建输出目录填 `web`；或者直接把 `web/` 目录当静态站点上传 / `wrangler pages deploy web`。

## 安装

要求 DSH `>=0.3.0-rc.5`。

### 从 GitHub Release 安装（推荐）

每个版本在 [Releases](https://github.com/Chenjiangwen/dsh-dot-stage-skin/releases) 提供打包好的 tarball：

```bash
dsh plugin --profile web add -w https://github.com/Chenjiangwen/dsh-dot-stage-skin/releases/download/v0.2.0/dsh-dot-stage-skin-0.2.0.tgz
```

装完重新加载 DSH Web GUI 页面即可生效。升级时把 URL 里的版本号换成新版即可。

### 本地目录安装

```bash
git clone https://github.com/Chenjiangwen/dsh-dot-stage-skin.git
```

打开 DSH Web GUI 的「插件」页面，在「添加插件」里选择本地目录安装，目录选 clone 下来的 `dsh-dot-stage-skin`。确认启用 `dsh-dot-stage-skin`，重新加载页面后生效。

> 本插件只声明 `platform: web`，桌面 App 需要自带满足要求的 DSH Web 运行时（`>=0.3.0-rc.5`）；旧版桌面 App 可能无法加载。

## 开发

没有额外依赖，使用 Node.js 直接构建：

```bash
node src/build.mjs      # 重新生成 lib/client.js 与 icon.svg
node web/build.mjs      # 重新生成独立网页 web/index.html
npm run check           # node --check lib/client.js
npm test                # node --test test/*.test.mjs
```

`lib/client.js`、`icon.svg` 和 `web/index.html` 是构建产物。修改 `src/`、`engine/` 或 `web/build.mjs` 后请重新构建，不要直接编辑 `lib/client.js`。

## 目录

- `engine/`：点阵渲染核心与各场景。`ocean.js` / `sky.js` / `weather.js` / `bridge.js` 是主题包，`air.js` 是后三者共用的绘制工具，`scenes.js` 是场景注册表。
- `src/`：主题、DSH 客户端外壳、声波鱼几何和构建脚本。
- `web/`：独立网页构建脚本 `build.mjs` 与构建产物 `index.html`。
- `docs/screenshots/`：README 截图。
- `assets/`：早期版本用过的 DSH 官方点阵破浪鲸图集 `breach-atlas.webp` 及其 MIT 许可（当前构建不再内嵌）。
- `lib/client.js`：打包好的浏览器模块。
- `icon.svg`：36×36 插件图标。

## 第三方素材

`assets/breach-atlas.webp` 来自 `@deepseek-ai/dsh-client-ui-brand-official`（DeepSeek Harness 官方默认皮肤）的 `src/client/assets/breach-atlas.webp`。早期版本的 `经典跃身` 曾使用该图集；现在 `经典跃身` 改由引擎程序绘制，构建不再内嵌图集。图集文件与 MIT 许可全文保留在 `assets/` 以备查。

## English summary

A full-window "dot-matrix paper" skin plugin for the DeepSeek Harness Web GUI. It ships three themes — ocean, sky and weather — with transitions, plus a standalone single-file web page in `web/index.html` that can be deployed to Cloudflare Pages. Requires DSH `>=0.3.0-rc.5`. Build with `node src/build.mjs` (plugin) and `node web/build.mjs` (web page). MIT licensed.
