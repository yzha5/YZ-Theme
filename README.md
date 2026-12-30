# YZ Theme

一套为 VS Code 打造的 **深蓝 / 纸感双基调、四变体** 配色主题：从极深蓝近黑底 + 高饱和霓虹代码色，到柔化护眼版与冷白 / 暖纸亮色版。语法语义清晰、诊断提示醒目，覆盖 107 个工作台 UI 颜色键与 65 条语法高亮规则。

> 四个变体共用同一套作用域与语义，仅色值与少量字体样式不同，切换时无需重新适应代码结构。

![YZ Theme Dark 主视觉：TypeScript 语法高亮与错误诊断](./images/preview-dark.png)

## 主题变体

| 主题名称 | `uiTheme` | 编辑器背景 | 定位与适用场景 |
| --- | --- | --- | --- |
| **YZ Theme Dark** | `vs-dark` | `#050A14` | **暗色霓虹版**：极深蓝近黑底 + 高饱和霓虹色，视觉冲击强，适合短时编码、截图与演示 |
| **YZ Theme Dark Comfort** | `vs-dark` | `#0B1424` | **暗色护眼版**：背景提亮一档、压低亮度峰值、提亮注释、取消关键字全局加粗，适合长时间编码 |
| **YZ Theme Light** | `vs` | `#F7F9FC` | **亮色冷白版**：浅蓝白底 + 冷调界面，理性清爽，适合日光灯或明亮窗口环境 |
| **YZ Theme Light Paper** | `vs` | `#FBF8F1` | **亮色暖纸版**：米黄纸感 + 陶土/森林色调，蓝光更低，适合长时间阅读文档与代码 |

## 预览截图 / Screenshots

**YZ Theme Dark Comfort** — Go 结构体标签与注释，低眩光、注释达 WCAG AA：

![YZ Theme Dark Comfort](./images/preview-comfort.png)

**YZ Theme Light** — JSON 0~8 层彩虹键与无效 JSON 诊断：

![YZ Theme Light](./images/preview-light.png)

**YZ Theme Light Paper** — Markdown 标题、链接与围栏代码块：

![YZ Theme Light Paper](./images/preview-paper.png)

**工作台与终端** — Diff 视图、Git 装饰色与集成终端 ANSI 配色：

![终端与 Diff 预览](./images/preview-terminal.png)

### 配色速查（以 `YZ Theme Dark` 为例）

| 语法元素 | 色值 | 说明 |
| --- | --- | --- |
| 关键字、存储类型、HTML 标签、`this` | `#FF4D6D` | 霓虹红，加粗 |
| 字符串、Markdown 标题、Git 新增 | `#4ADE80` | 亮绿 |
| 数字、常量、形参、HTML 属性、警告 | `#FFB454` | 琥珀 |
| 函数、方法、链接 | `#38BDF8` | 天蓝 |
| 类名、类型、颜色字面量、字符串转义 | `#FDE047` | 亮金 |
| 属性名、内置类型、装饰器、行内代码 | `#C084FC` | 紫罗兰 |
| 运算符、标点、CSS 属性名 | `#7DD3FC` | 冰蓝 |
| 注释、引用标记 | `#5A7396` | 灰蓝斜体 |
| 无效 token / 错误 | `#FF2E54` | 粗体下划线 + 半透明红底；弃用项使用删除线 |
| 强调色（光标、激活条、徽标、按钮） | `#FF4D6D` | 与关键字呼应 |

JSON 对象键按 0~8 层嵌套做彩虹渐变，便于快速辨认层级；终端 ANSI 8 色、Git 装饰色、诊断波浪线与各类浮层控件均已同步适配。

## 特性

- **四套变体，语义一致**：暗色霓虹 / 暗色护眼 / 亮色冷白 / 亮色暖纸，一键切换适配不同光线与使用场景。
- **高辨识度语法配色**：关键字红、字符串绿、数字琥珀、函数蓝、类型金黄、属性紫，长代码扫读效率高。
- **错误与诊断醒目**：无效 token、语法错误、弃用项与各类诊断波浪线有独立样式，问题一眼可见。
- **完整工作台着色**：侧边栏、活动栏、标题栏、状态栏、面板、标签栏、终端、浮层与按钮统一配色，界面层次柔和。
- **对比度经过校验**：护眼版与两个亮色版的前景/注释全部达到 WCAG AA（≥4.5:1），避免暗底高亮文字的光晕效应；详见 [THEME-REFERENCE.md](./THEME-REFERENCE.md) 第 7 节。
- **多语言开箱即用**：TypeScript / JavaScript、JSON、Markdown、HTML、CSS、Python、SQL、Go、Java、Diff、Protocol Buffers 等均有对应规则。

## 安装与切换

1. 在 VS Code 扩展市场搜索 **YZ Theme**，或运行：

   ```bash
   code --install-extension yzha5.yz-theme
   ```

2. 通过 `Cmd/Ctrl + K` → `Cmd/Ctrl + T`，或命令面板执行 **Preferences: Color Theme**，选择 `YZ Theme Dark` / `YZ Theme Dark Comfort` / `YZ Theme Light` / `YZ Theme Light Paper`。

## 预览代码

`preview-code/` 提供 11 份多语言示例文件，覆盖各语言常见作用域，并**故意写入了无效语法与错误片段**（未闭合字符串、非法字符、缺少表达式、残缺声明等），便于直接观察 `invalid` 红底高亮、错误波浪线与诊断图标配色：

| 文件 | 语言 |
| --- | --- |
| `typescript.ts` | TypeScript / JavaScript |
| `sql-preview.sql` | SQL |
| `go-preview.go` | Go |
| `java-preview.java` | Java |
| `proto-preview.proto` | Protocol Buffers |
| `json-preview.json` | JSON（含 0~8 层嵌套键与无效 JSON） |
| `markdown-preview.md` | Markdown |
| `html-preview.html` | HTML |
| `css-preview.css` | CSS |
| `python-preview.py` | Python |
| `diff-preview.diff` | Diff |

> **关于 `.proto` 文件**：VS Code 本身不内置 `.proto` 词法语法，需先安装 Protobuf 扩展（推荐 `DrBlury.protobuf-vsc` 或 `bufbuild.vscode-buf`）提供语法 token；本主题已针对 `source.proto` 的常见作用域补充了选项名、字段类型与包名等专属规则。

## 自定义

可在用户 `settings.json` 中按需覆盖，不影响主题本体：

```json
{
  "workbench.colorCustomizations": {
    "[YZ Theme Dark]": {
      "editor.background": "#08101F"
    }
  },
  "editor.tokenColorCustomizations": {
    "[YZ Theme Dark Comfort]": {
      "comments": "#8AA3C4"
    }
  }
}
```

若某个词的颜色不符合预期，运行命令面板中的 **Developer: Inspect Editor Tokens and Scopes**，点击该词即可查看完整 scope 层级与生效规则。

## 文档与开发

- [THEME-REFERENCE.md](./THEME-REFERENCE.md)：逐个字段、107 个 UI 颜色键与 65 条 `tokenColors` 规则的中文说明表，以及四套变体的对比度对照与调试指南。
- 本地调试：在 VS Code 中按 `F5` 启动扩展开发宿主，在宿主窗口切换主题即可实时预览；修改主题 JSON 会热更新。
- 打包发布：`npx @vscode/vsce package` 生成 `.vsix`。

---

# English

**YZ Theme** is a VS Code color theme family with four variants across dark and light bases: deep midnight blue with vibrant neon syntax, an eye-friendly dark variant, and cool white / warm paper light variants. All variants share the same 107 workbench color keys and 65 TextMate token rules, so switching themes keeps semantic highlighting consistent.

## Variants

| Theme | `uiTheme` | Editor background | Best for |
| --- | --- | --- | --- |
| **YZ Theme Dark** | `vs-dark` | `#050A14` | Neon dark: near-black deep blue with high-saturation syntax; short sessions, demos and screenshots |
| **YZ Theme Dark Comfort** | `vs-dark` | `#0B1424` | Eye-friendly dark: lifted background, softened highlights, brighter comments, no global keyword bold; long coding sessions |
| **YZ Theme Light** | `vs` | `#F7F9FC` | Cool light: crisp blue-white workspace for bright rooms and daylight |
| **YZ Theme Light Paper** | `vs` | `#FBF8F1` | Warm paper: cream-tinted low-blue-light palette for extended reading |

## Syntax palette (`YZ Theme Dark`)

| Element | Color |
| --- | --- |
| Keywords, storage types, HTML tags, `this` | `#FF4D6D` (neon red, bold) |
| Strings, Markdown headings, Git additions | `#4ADE80` (bright green) |
| Numbers, constants, parameters, tag attributes | `#FFB454` (amber) |
| Functions, methods, links | `#38BDF8` (sky blue) |
| Classes, types, color literals | `#FDE047` (gold) |
| Properties, built-in types, decorators | `#C084FC` (violet) |
| Operators, punctuation, CSS properties | `#7DD3FC` (ice blue) |
| Comments | `#5A7396` (steel blue, italic) |
| Invalid tokens / errors | `#FF2E54` (bold underline on tinted red) |

JSON object keys use a 9-step rainbow gradient by nesting depth. Terminal ANSI colors, Git decorations, diagnostics and UI chrome are all tuned to match each variant.

## Install

Search **YZ Theme** in the VS Code Extensions view, or run `code --install-extension yzha5.yz-theme`, then pick a variant via **Preferences: Color Theme** (`Cmd/Ctrl + K` → `Cmd/Ctrl + T`).

## Highlights

- Four coordinated variants for different lighting and working styles.
- Distinct diagnostic styling for invalid tokens, errors and deprecated code.
- All foreground and comment colors in the Comfort and Light variants meet WCAG AA (≥ 4.5:1).
- Sample files in `preview-code/` for TypeScript, SQL, Go, Java, Protobuf, JSON, Markdown, HTML, CSS, Python and Diff — including deliberately broken syntax to inspect error highlighting. `.proto` support requires a Protobuf grammar extension such as `DrBlury.protobuf-vsc` or `bufbuild.vscode-buf`.
- Full field-by-field documentation in [THEME-REFERENCE.md](./THEME-REFERENCE.md).
