# dsh-dot-stage-skin

为 DeepSeek Harness Web GUI 提供的全窗口「点阵纸 × 海洋」皮肤插件。

## 功能

- 点阵纸墨主题：黑、白、羊皮卷、墨色，界面 token 跟皮肤一起切换。白纸使用纯白底 `#ffffff`，不加纸纹和暗角。
- 点阵 / 半调舞台动画：鲸鱼等海洋生物在纸面上巡游、换场，可调纸面、效果、速度、透明度、密度等参数。
- 舞台自适应铺满：按窗口比例做 cover 缩放，16:9 正好铺满，3:2 / 16:10 裁两侧，21:9 等超宽屏把海平线贴住底边，不再出现上下或左右留白。
- 「画面」里有两个大小滑杆：**舞台大小**默认 `1.00×`、范围 `0.30×`–`1.60×`，小于 1× 时整个舞台围绕中心缩小、四周露出纸面，大于 1× 时继续放大裁切；**动物大小**默认 `1.00×`、范围 `0.50×`–`2.00×`，只缩放生物本身（围绕各自锚点），不改变游动轨迹，也不影响海面与水花。
- 墨色可选「自定」（点击弹出系统色盘自选颜色）、素白、玄墨、靛蓝、朱砂、松绿、琥珀或「随机」；随机在完整 24 位 RGB 里等概率取色，每场演出换一次，不是从有限色板里挑。
- 鲸鱼有三种出场舞，都参与随机巡游：`经典跃身`（程序绘制的座头鲸跃身，宽尾叶）、`喷水扬尾`、`母子深游`。
- 右下角悬浮声波鱼入口：14 根圆角竖条的声波鱼会自动摆动；按住可拖动，位置保存在当前浏览器；单击打开皮肤设置面板。
- 插件图标与悬浮入口共用同一套声波鱼几何，图标是透明底的静态 SVG；右下角悬浮入口也只用声波鱼本身，无边框、无底色、无阴影。

## 安装

要求 DSH `>=0.3.0-rc.5`。

1. 克隆本仓库到本地：

   ```bash
   git clone https://github.com/Chenjiangwen/dsh-dot-stage-skin.git
   ```

2. 打开 DSH Web GUI 的「插件」页面，在「添加插件」里选择本地目录安装，目录选 clone 下来的 `dsh-dot-stage-skin`。
3. 确认启用 `@local/dsh-dot-stage-skin`，重新加载页面后生效。

## 开发

没有额外依赖，使用 Node.js 直接构建：

```bash
node src/build.mjs      # 重新生成 lib/client.js 与 icon.svg
npm run check           # node --check lib/client.js
```

`lib/client.js` 和 `icon.svg` 是构建产物。修改 `src/` 或 `engine/` 后请运行 `node src/build.mjs`，不要直接编辑 `lib/client.js`。

## 目录

- `engine/`：点阵与海洋舞台的渲染核心。
- `src/`：主题、DSH 客户端外壳、声波鱼几何和构建脚本。
- `assets/`：早期版本用过的 DSH 官方点阵破浪鲸图集 `breach-atlas.webp` 及其 MIT 许可（当前构建不再内嵌）。
- `lib/client.js`：打包好的浏览器模块。
- `icon.svg`：36×36 插件图标。

## 第三方素材

`assets/breach-atlas.webp` 来自 `@deepseek-ai/dsh-client-ui-brand-official`（DeepSeek Harness 官方默认皮肤）的 `src/client/assets/breach-atlas.webp`。早期版本的 `经典跃身` 曾使用该图集；现在 `经典跃身` 改由引擎程序绘制，构建不再内嵌图集。图集文件与 MIT 许可全文保留在 `assets/` 以备查。
