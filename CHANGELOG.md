# 更新日志

本扩展的所有重要变更均记录在此，格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/)，版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。

## [1.0.2] - 2026-12-31

### 修复

- 修正 `editor.inactiveSelectionBackground`（四版）与亮色版 `editor.selectionHighlightBackground` 为半透明 8 位色值，符合官方「不得遮盖下层装饰」的要求。
- 修正四版 Markdown 行内代码规则的 scope：内置语法实际使用 `markup.inline.raw.string.markdown`，原 `markup.inline.raw.markdown` 未命中，导致行内代码与反引号未按设定着色。
- 修正四版 Markdown 围栏代码块规则：改用内置语法实际发出的 `markup.fenced_code.block.markdown`、`punctuation.definition.markdown`、`fenced_code.block.language(.markdown)`；将 `Markdown - Plain` 与围栏默认底色规则前置，恢复围栏内嵌入语言的语法高亮；把两条无效遗留规则重命名为 `Markdown - Fenced Delimiter` 与 `Markdown - List Item Marker`。

## [1.0.1] - 2026-12-31

### 变更

- 优化 VSIX 打包体积：预览截图改为从 GitHub 仓库外链加载，不再打入扩展包（扩展图标仍保留在包内），下载包由 2.58 MB 降至约 59 KB。
- 将 5 张预览截图等比缩至 1600×900，减小仓库体积与市场页加载耗时。

## [1.0.0] - 2026-12-31

### 新增

- **四套主题变体**，共用 107 个工作台 UI 颜色键与 65 条 `tokenColors` 语法规则，语义一致、可随时切换：
  - `YZ Theme Dark`（暗色霓虹版）：极深蓝近黑底 `#050A14` + 高饱和霓虹代码色，适合短时编码与演示。
  - `YZ Theme Dark Comfort`（暗色护眼版）：背景 `#0B1424`，压低亮度峰值、提亮注释至 WCAG AA、取消关键字全局加粗，适合长时间编码。
  - `YZ Theme Light`（亮色冷白版）：浅蓝白底 `#F7F9FC` + 冷调界面，适合明亮环境。
  - `YZ Theme Light Paper`（亮色暖纸版）：米黄纸感 `#FBF8F1` + 陶土/森林色调，低蓝光，适合长时间阅读。
- **完整工作台着色**：编辑器、侧边栏、活动栏、标题栏、状态栏、面板、标签栏、集成终端 ANSI 8 色、Git 装饰色、诊断波浪线与浮层控件同步配色。
- **语法高亮规则**：关键字、字符串、数字、函数、类/类型、属性、运算符、注释、错误与弃用项独立配色；JSON 对象键按 0~8 层嵌套彩虹渐变；补充 `source.proto` 专属规则（选项名、字段类型、包名）。
- **多语言预览代码**：`preview-code/` 下 11 份示例（TypeScript、SQL、Go、Java、Protobuf、JSON、Markdown、HTML、CSS、Python、Diff），含故意写入的无效语法与错误片段，便于观察诊断配色。
- **中文参考文档**：`THEME-REFERENCE.md` 逐项说明顶层结构、全部 UI 颜色键、65 条规则的作用域与覆盖关系、scope 语法速查及四版对比度对照。
- **扩展元信息**：128×128 主题图标、市场横幅配色、中英双语 README。
