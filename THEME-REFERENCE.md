# YZ Theme 主题配置参考

本文对照 `themes/YZ-Theme-Dark-color-theme.json`，以表格形式说明该文件中每个字段、颜色键与 `tokenColors` 规则的用途，便于后续增改主题配色。

`colors` 负责**编辑器界面（UI）**配色，`tokenColors` 负责**代码文本（语法高亮）**配色。预览代码位于 `preview-code/`，包含 TypeScript、SQL、Go、Java、Protocol Buffers、JSON、Markdown、HTML、CSS、Python、Diff 以及故意写入的无效/错误语法。

## 变体总览

四个变体均在 `package.json` 中注册，UI 颜色键（107 个）与规则名称/作用域（65 条）完全一致，仅色值与少量 `fontStyle` 不同：

| 主题 label | 文件 | `uiTheme` | 定位 |
| --- | --- | --- | --- |
| `YZ Theme Dark` | `themes/YZ-Theme-Dark-color-theme.json` | `vs-dark` | 暗色霓虹版：背景 `#050A14`，高饱和霓虹色，适合短时编码/演示 |
| `YZ Theme Dark Comfort` | `themes/YZ-Theme-Dark-Comfort-color-theme.json` | `vs-dark` | 暗色护眼版：背景 `#0B1424`，降亮度峰值、提亮注释、取消关键字加粗，适合长时间编码 |
| `YZ Theme Light` | `themes/YZ-Theme-Light-color-theme.json` | `vs` | 亮色冷白版：背景 `#F7F9FC`，冷调浅蓝灰界面 + 清晰饱和代码色，适合明亮环境 |
| `YZ Theme Light Paper` | `themes/YZ-Theme-Light-Paper-color-theme.json` | `vs` | 亮色暖纸版：背景 `#FBF8F1`，米黄纸感 + 陶土/森林色调，适合长时间阅读 |

下文 1~6 节的字段与规则明细以**暗色霓虹版**为准；四个变体的差异与对比度见第 7 节。

---

## 1. 顶层结构

| 字段 | 类型 | 作用 |
| --- | --- | --- |
| `name` | string | 主题名称，此处为 `YZ Theme Dark`。在扩展中展示时，`package.json` 的 `contributes.themes[].label` 会优先作为界面显示名。 |
| `colors` | object | VS Code 工作台 UI 颜色键集合，共 107 项，控制编辑器背景、侧边栏、状态栏、诊断波浪线等界面元素，不影响代码文本。 |
| `tokenColors` | array | TextMate 语法高亮规则数组，共 65 条。每条规则把一组 `scope`（语法作用域）映射到 `settings`（前景色、背景色、字体样式等）。数组中**靠后的规则会覆盖靠前规则**的同作用域样式。 |

---

## 2. `colors`：工作台 UI 颜色

### 编辑器区

| 颜色键 | 当前值 | 作用 |
| --- | --- | --- |
| `editor.background` | `#050A14` | 代码编辑区背景色，主题主色：极深蓝（近黑）#050A14。 |
| `editor.foreground` | `#E6F1FF` | 代码编辑区默认前景色，未被 tokenColors 命中时使用。 |
| `editorCursor.foreground` | `#FF4D6D` | 光标颜色，霓虹红。 |
| `editor.lineHighlightBackground` | `#0B1526` | 当前活动行的背景高亮色。 |
| `editor.selectionBackground` | `#1E3A5F` | 选中文本的背景色。 |
| `editor.inactiveSelectionBackground` | `#14284480` | 非活动编辑器中选中文本的背景色；官方要求必须非不透明，以免遮盖错误波浪线等下层装饰，故使用 8 位 RGBA（约 50% 不透明度）。 |
| `editor.selectionHighlightBackground` | `#1E3A5F80` | 与选中内容相同单词的浅色高亮背景。 |
| `editor.wordHighlightBackground` | `#38BDF828` | 光标所在单词的引用高亮背景。 |
| `editor.wordHighlightStrongBackground` | `#38BDF840` | 光标所在单词的定义处高亮背景。 |
| `editorLineNumber.foreground` | `#314760` | 行号默认颜色，暗蓝灰。 |
| `editorLineNumber.activeForeground` | `#8AB4F8` | 当前行行号颜色，亮蓝。 |
| `editorIndentGuide.background1` | `#15243A` | 缩进参考线颜色。 |
| `editorIndentGuide.activeBackground1` | `#2A4568` | 当前缩进层级的参考线颜色。 |
| `editorWhitespace.foreground` | `#1C2E48` | 可见空白字符（空格、制表符）的颜色。 |
| `editorGutter.background` | `#050A14` | 行号槽（gutter）背景色，与编辑区一致。 |
| `editorGutter.modifiedBackground` | `#FFB454` | 行号槽中「已修改行」的标记色。 |
| `editorGutter.addedBackground` | `#4ADE80` | 行号槽中「新增行」的标记色。 |
| `editorGutter.deletedBackground` | `#FF4D6D` | 行号槽中「删除行」的标记色。 |

### 诊断与错误

| 颜色键 | 当前值 | 作用 |
| --- | --- | --- |
| `editorError.foreground` | `#FF2E54` | 错误（Error）波浪线与诊断标记颜色，亮红。 |
| `editorWarning.foreground` | `#FFB454` | 警告（Warning）波浪线颜色，琥珀色。 |
| `editorInfo.foreground` | `#38BDF8` | 提示（Info）波浪线颜色，天蓝。 |
| `editorHint.foreground` | `#C084FC` | 弱提示（Hint）波浪线颜色，紫色。 |
| `editorOverviewRuler.errorForeground` | `#FF2E54` | 右侧缩略图导航条上的错误标记色。 |
| `editorOverviewRuler.warningForeground` | `#FFB454` | 右侧缩略图导航条上的警告标记色。 |
| `editorOverviewRuler.infoForeground` | `#38BDF8` | 右侧缩略图导航条上的提示标记色。 |
| `editorBracketMatch.background` | `#38BDF830` | 匹配括号的背景高亮色。 |
| `editorBracketMatch.border` | `#38BDF8` | 匹配括号的边框色。 |
| `problemsErrorIcon.foreground` | `#FF2E54` | 「问题」面板中错误图标颜色。 |
| `problemsWarningIcon.foreground` | `#FFB454` | 「问题」面板中警告图标颜色。 |
| `problemsInfoIcon.foreground` | `#38BDF8` | 「问题」面板中提示图标颜色。 |
| `gitDecoration.addedResourceForeground` | `#4ADE80` | Git 新增文件颜色，绿色。 |
| `gitDecoration.modifiedResourceForeground` | `#FFB454` | Git 修改文件颜色，琥珀色。 |
| `gitDecoration.deletedResourceForeground` | `#FF4D6D` | Git 删除文件颜色，红色。 |
| `gitDecoration.untrackedResourceForeground` | `#38BDF8` | Git 未跟踪文件颜色，蓝色。 |
| `gitDecoration.ignoredResourceForeground` | `#445A78` | Git 已忽略文件颜色，暗蓝灰。 |
| `notificationsErrorIcon.foreground` | `#FF2E54` | 通知中的错误图标颜色。 |
| `notificationsWarningIcon.foreground` | `#FFB454` | 通知中的警告图标颜色。 |
| `notificationsInfoIcon.foreground` | `#38BDF8` | 通知中的提示图标颜色。 |

### 工作台与面板

| 颜色键 | 当前值 | 作用 |
| --- | --- | --- |
| `sideBar.background` | `#08101F` | 侧边栏背景色，略亮于编辑区以形成层次。 |
| `sideBar.foreground` | `#8FA8C8` | 侧边栏普通文字颜色。 |
| `sideBarTitle.foreground` | `#C7D9F5` | 侧边栏标题（如「资源管理器」）文字颜色。 |
| `sideBar.border` | `#16243B` | 侧边栏与编辑区之间的边框色。 |
| `activityBar.background` | `#040812` | 最左侧活动栏背景色，比编辑区更深。 |
| `activityBar.foreground` | `#7E9AC4` | 活动栏图标默认颜色。 |
| `activityBar.activeBorder` | `#FF4D6D` | 活动栏当前激活项的左侧高亮条，霓虹红。 |
| `activityBarBadge.background` | `#FF4D6D` | 活动栏通知徽标背景色，霓虹红。 |
| `activityBarBadge.foreground` | `#050A14` | 活动栏通知徽标数字颜色，深色。 |
| `statusBar.background` | `#0A1628` | 底部状态栏背景色。 |
| `statusBar.foreground` | `#9FB6D9` | 底部状态栏文字颜色。 |
| `statusBar.border` | `#16243B` | 状态栏上边框色。 |
| `titleBar.activeBackground` | `#040812` | 窗口标题栏背景色。 |
| `titleBar.activeForeground` | `#C7D9F5` | 窗口标题栏文字颜色。 |
| `titleBar.border` | `#16243B` | 窗口标题栏边框色。 |
| `editorGroupHeader.tabsBackground` | `#060D1A` | 编辑器标签栏背景色。 |
| `editorGroup.border` | `#16243B` | 多个编辑器分组之间的分隔线颜色。 |
| `tab.activeBackground` | `#0C172B` | 当前激活标签页背景色。 |
| `tab.activeForeground` | `#EEF6FF` | 当前激活标签页文字颜色。 |
| `tab.activeBorderTop` | `#FF4D6D` | 当前激活标签页顶部高亮线，霓虹红。 |
| `tab.inactiveBackground` | `#060D1A` | 未激活标签页背景色。 |
| `tab.inactiveForeground` | `#728BB0` | 未激活标签页文字颜色。 |
| `panel.background` | `#070E1B` | 底部面板（终端、问题、输出）背景色。 |
| `panel.border` | `#16243B` | 底部面板上边框色。 |
| `panelTitle.activeBorder` | `#FF4D6D` | 底部面板激活标题的下划线颜色。 |
| `panelTitle.activeForeground` | `#C7D9F5` | 底部面板激活标题文字颜色。 |
| `panelTitle.inactiveForeground` | `#6F87AB` | 底部面板未激活标题文字颜色。 |

### 集成终端

| 颜色键 | 当前值 | 作用 |
| --- | --- | --- |
| `terminal.background` | `#050A14` | 集成终端背景色，与编辑区一致。 |
| `terminal.foreground` | `#E6F1FF` | 集成终端默认文字颜色。 |
| `terminalCursor.foreground` | `#FF4D6D` | 终端光标颜色，霓虹红。 |
| `terminal.ansiBlack` | `#1B2A42` | 终端 ANSI 黑色（暗蓝灰）。 |
| `terminal.ansiRed` | `#FF4D6D` | 终端 ANSI 红色，与关键字红一致。 |
| `terminal.ansiGreen` | `#4ADE80` | 终端 ANSI 绿色，与字符串绿一致。 |
| `terminal.ansiYellow` | `#FFB454` | 终端 ANSI 黄色，与数字琥珀色一致。 |
| `terminal.ansiBlue` | `#38BDF8` | 终端 ANSI 蓝色，与函数蓝一致。 |
| `terminal.ansiMagenta` | `#C084FC` | 终端 ANSI 品红，与属性紫一致。 |
| `terminal.ansiCyan` | `#2DD4BF` | 终端 ANSI 青色，与正则青一致。 |
| `terminal.ansiWhite` | `#E6F1FF` | 终端 ANSI 白色，与默认前景色一致。 |

### 浮层与控件

| 颜色键 | 当前值 | 作用 |
| --- | --- | --- |
| `editorWidget.background` | `#0A1424` | 代码补全、悬停提示等编辑器浮层的背景色。 |
| `editorWidget.border` | `#1D304C` | 编辑器浮层的边框色。 |
| `editorSuggestWidget.background` | `#0A1424` | 智能补全列表背景色。 |
| `editorSuggestWidget.border` | `#1D304C` | 智能补全列表边框色。 |
| `editorSuggestWidget.selectedBackground` | `#1B2E4A` | 补全列表中当前选中项的背景色。 |
| `editorHoverWidget.background` | `#0A1424` | 悬停信息浮层背景色。 |
| `editorHoverWidget.border` | `#1D304C` | 悬停信息浮层边框色。 |
| `input.background` | `#0A1424` | 输入框（搜索框、命令行等）背景色。 |
| `input.foreground` | `#E6F1FF` | 输入框文字颜色。 |
| `input.border` | `#1D304C` | 输入框边框色。 |
| `focusBorder` | `#FF4D6D` | 获得键盘焦点的控件边框色，霓虹红。 |
| `button.background` | `#FF4D6D` | 主按钮背景色，霓虹红。 |
| `button.foreground` | `#050A14` | 主按钮文字颜色，深色。 |
| `button.hoverBackground` | `#FF6B85` | 主按钮悬停背景色。 |
| `dropdown.background` | `#0A1424` | 下拉选择框背景色。 |
| `dropdown.foreground` | `#E6F1FF` | 下拉选择框文字颜色。 |
| `dropdown.border` | `#1D304C` | 下拉选择框边框色。 |
| `list.activeSelectionBackground` | `#1B2E4A` | 列表（文件树、搜索结果）当前选中项背景色。 |
| `list.activeSelectionForeground` | `#EEF6FF` | 列表当前选中项文字颜色。 |
| `list.inactiveSelectionBackground` | `#12233B` | 列表非焦点时选中项背景色。 |
| `list.hoverBackground` | `#0E1C31` | 列表项悬停背景色。 |
| `list.highlightForeground` | `#FF4D6D` | 列表快速搜索匹配字符的高亮色。 |
| `scrollbarSlider.background` | `#2A426680` | 滚动条滑块默认颜色。 |
| `scrollbarSlider.hoverBackground` | `#3B5B8A99` | 滚动条滑块悬停颜色。 |
| `scrollbarSlider.activeBackground` | `#FF4D6D99` | 滚动条滑块拖动时颜色。 |
| `scrollbar.shadow` | `#00000000` | 滚动区域阴影，设为透明以贴合深蓝背景。 |
| `minimap.background` | `#050A14` | 右侧代码缩略图背景色。 |
| `badge.background` | `#FF4D6D` | 计数徽标背景色。 |
| `badge.foreground` | `#050A14` | 计数徽标文字颜色。 |
| `notifications.background` | `#0A1424` | 通知弹窗背景色。 |
| `notifications.border` | `#1D304C` | 通知弹窗边框色。 |

---

## 3. `tokenColors`：语法高亮规则

### 3.1 单条规则的字段

| 字段 | 类型 | 作用 |
| --- | --- | --- |
| `name` | string | 规则的可读名称，仅作注释/标识用，不影响渲染。例如 `name: Comment` 表示这条规则用于「代码注释」属性。 |
| `scope` | string 或 string[] | 语法作用域选择器，决定这条规则作用于哪些文本。可为单个字符串或字符串数组（数组中各项等价，命中任一即生效）。具体 scope 由语言的 TextMate 语法文件定义。 |
| `settings` | object | 命中后应用的样式集合。 |
| `settings.foreground` | string | 文本前景色（如 `#FF4D6D`），支持 `#RGB`、`#RRGGBB`、`#RRGGBBAA`。省略则沿用已有颜色。 |
| `settings.background` | string | 文本背景色，常用于让 `invalid` 等错误 token 更醒目（本文件仅 `Invalid` 使用）。 |
| `settings.fontStyle` | string | 字体样式，可组合，如 `italic`、`bold`、`underline`、`strikethrough`，多个值用空格分隔（如 `bold underline`）；设为空字符串可清除继承的样式。 |

### 3.2 `scope` 选择器语法速查

| 写法 | 含义 | 本文件示例 |
| --- | --- | --- |
| `a.b.c` | 按点分层的 TextMate 作用域，从通用到具体 | `comment`、`string.regexp` |
| `A B` | 空格表示「B 位于 A 之内」（后代关系），匹配更精确 | `meta.block variable.other`（块内的局部变量） |
| `a \| b` 或 `a, b` | 并集，命中任意一个作用域即可 | `markup.heading \| markup.heading entity.name` |
| `*keyword*` | `*` 为通配符，匹配包含该片段的作用域 | `*url*`、`*link*`、`*uri*` |
| `source.xxx` | 限定语言，如 `source.json`、`source.css`、`source.js` | `source.sass keyword.control` |
| `text.html.xxx` | 限定文档类型 | `text.html.basic entity.other.attribute-name.html` |
| `meta.xxx` | 语法结构上下文（块、函数、字典、分隔符等） | `meta.function-call`、`meta.template.expression` |
| `entity.xxx` | 具名实体（标签、函数、类、属性名等） | `entity.name.tag`、`entity.other.attribute-name` |
| `support.xxx` | 语言或框架内置的类型、类、函数、常量 | `support.function`、`support.type` |
| `constant.xxx` | 常量类值（数字、语言关键字常量、转义符、符号等） | `constant.numeric`、`constant.character.escape` |
| `variable.xxx` | 变量（含参数、语言内置变量、函数变量等） | `variable.parameter`、`variable.language` |
| `punctuation.xxx` | 标点符号、括号、标签尖括号等 | `punctuation.definition.comment` |
| `markup.xxx` | 标记类文本（Markdown 的斜体、粗体、引用、表格等） | `markup.bold`、`markup.quote` |

> 匹配原则：更具体（更长、带上下文前缀）的 scope 优先级更高；同一 scope 下，数组中靠后的规则覆盖靠前的规则。

### 3.3 基础语法与通用元素

| `name` | `scope` | `settings` | 作用说明 |
| --- | --- | --- | --- |
| `Comment` | `comment`、`punctuation.definition.comment` | `#5A7396`、`italic` | 代码注释及注释标记（如 `//`、`/* */`、`#`），斜体灰蓝色。 |
| `Variables` | `variable`、`string constant.other.placeholder` | `#E6F1FF` | 普通变量名，以及字符串中的占位符（如模板字符串 `${...}` 内的占位内容）。 |
| `Colors` | `constant.other.color` | `#FDE047` | 颜色常量值（如 `#FF4D6D`、`rgb()`），亮金色；已从 `Operator, Misc` 中移除该 scope 以避免被覆盖。 |
| `Invalid` | `invalid`、`invalid.illegal` | `#FF2E54`、底色 `#FF2E5422`、`bold underline` | 语法错误、非法字符或无法解析的代码片段，红色警示。 |
| `Keyword, Storage` | `keyword`、`storage.type`、`storage.modifier` | `#FF4D6D`、`bold` | 关键字与类型/修饰符存储关键字，如 `if`、`return`、`class`、`const`、`static`。 |
| `Operator, Misc` | `punctuation`、`meta.tag`、`punctuation.definition.tag` 等 10 项 | `#7DD3FC` | 运算符、标点、标签符号及模板/替换关键字，如 `+`、`=`、`;`、`(`、`)`、`<div>` 的尖括号；控制流关键字已交由 `Keyword, Storage` 着红色。 |
| `Tag` | `entity.name.tag`、`meta.tag.sgml`、`markup.deleted.git_gutter` | `#FF4D6D` | HTML/XML/SGML 标签名，以及 Git Gutter 中显示删除行的标记。 |
| `Function, Special Method` | `entity.name.function`、`meta.function-call`、`variable.function`、`support.function`、`keyword.other.special-method` | `#38BDF8` | 函数名、函数调用、内置函数及特殊方法（如 Ruby 的 `initialize`）。 |
| `Block Level Variables` | `meta.block variable.other` | `#FFB454` | 代码块内部的普通局部变量，与外层变量区分开。 |
| `Other Variable, String Link` | `support.other.variable`、`string.other.link` | `#FF7AC6` | 其他特殊变量（如 shell 的 `$HOME`）与字符串形式的链接。 |
| `Number, Constant, Function Argument, Tag Attribute, Embedded` | `constant.numeric`、`constant.language`、`support.constant` 等 8 项 | `#FFB454` | 数字字面量、语言内置常量（`true`/`null`）、字符与转义、函数形参、单位关键字及其他关键字。 |
| `String, Symbols, Inherited Class, Markup Heading` | `string`、`constant.other.symbol`、`constant.other.key` 等 7 项 | `#4ADE80` | 字符串字面量、符号、继承的父类、Markdown 标题，以及 Git Gutter 中新增行的标记。 |
| `Template Expression` | `meta.template.expression`、`punctuation.definition.template-expression.begin`、`punctuation.definition.template-expression.end` | `#FF7AC6` | 模板字符串中的插值表达式 `${...}` 及其花括号，洋红色以便在绿色字符串中突出显示。 |
| `Invalid Deprecated` | `invalid.deprecated`、`invalid.deprecated.trailing-whitespace` | `#FFB454`、`strikethrough` | 已弃用的 API 或符号，琥珀色加删除线，用于观察弃用警告。 |

### 3.4 类、方法、属性与 CSS 相关

| `name` | `scope` | `settings` | 作用说明 |
| --- | --- | --- | --- |
| `Class, Support` | `entity.name`、`support.type`、`support.class` 等 8 项 | `#FDE047` | 类名、实体名称、内置类型/类、PHP 命名空间引用，以及 Git Gutter 中修改行的标记。其中 `support.type` 后续被 `Entity Types` 覆盖。 |
| `Entity Types` | `support.type` | `#C084FC` | 内置类型名（如 TypeScript 的 `string`、`number`），覆盖上一条对 `support.type` 的着色。 |
| `CSS Class and Support` | `source.css support.type.property-name`、`source.sass support.type.property-name`、`source.scss support.type.property-name` 等 6 项 | `#7DD3FC` | CSS 及各类预处理器中的属性名，如 `color`、`display`、`font-size`。 |
| `Sub-methods` | `entity.name.module.js`、`variable.import.parameter.js`、`variable.other.class.js` | `#FF7AC6` | JS 模块名、导入参数与类变量引用。 |
| `Language methods` | `variable.language` | `#FF4D6D`、`italic` | 语言内置的特殊变量，如 `this`、`self`、`super`，斜体显示。 |
| `entity.name.method.js` | `entity.name.method.js` | `#38BDF8`、`italic` | JS 方法名，斜体蓝色。 |
| `meta.method.js` | `meta.class-method.js entity.name.function.js`、`variable.function.constructor` | `#38BDF8` | 类方法内的函数名与构造函数（`constructor`）。 |
| `Attributes` | `entity.other.attribute-name` | `#C084FC` | 通用属性名（如 HTML 属性、JSX 属性、注解参数名）。 |
| `HTML Attributes` | `text.html.basic entity.other.attribute-name.html`、`text.html.basic entity.other.attribute-name` | `#FFB454`、`italic` | HTML 标签的属性名，如 `class`、`id`、`href`，斜体黄色。 |
| `CSS Classes` | `entity.other.attribute-name.class` | `#FDE047` | CSS 选择器中的类选择器（`.foo`）。 |
| `CSS ID's` | `source.sass keyword.control` | `#38BDF8` | Sass 中的控制关键字；规则名虽为 "CSS ID's"，但实际 scope 指向 `source.sass keyword.control`。 |

### 3.5 差异标记、正则与特殊语法

| `name` | `scope` | `settings` | 作用说明 |
| --- | --- | --- | --- |
| `Inserted` | `markup.inserted` | `#4ADE80` | 差异文本中新增的内容（diff / 补丁）。 |
| `Deleted` | `markup.deleted` | `#FF4D6D` | 差异文本中删除的内容。 |
| `Changed` | `markup.changed` | `#FFB454` | 差异文本中修改的内容。 |
| `Regular Expressions` | `string.regexp` | `#2DD4BF` | 正则表达式字面量，如 `/^abc$/g`。 |
| `Escape Characters` | `constant.character.escape` | `#FDE047` | 字符串中的转义字符，如 `\n`、`\t`。 |
| `URL` | `*url*`、`*link*`、`*uri*` | `underline` | 含 `url`/`link`/`uri` 的作用域统一加下划线，用于标识链接；不设置颜色，沿用原前景色。 |
| `Decorators` | `tag.decorator.js entity.name.tag.js`、`tag.decorator.js punctuation.definition.tag.js` | `#C084FC`、`italic` | JS/TS 装饰器（如 `@Component`）及其 `@` 符号。 |
| `ES7 Bind Operator` | `source.js constant.other.object.key.js string.unquoted.label.js` | `#FF7AC6`、`italic` | JS 中对象字面量的非引号键名标签（对应 ES7 相关语法规则）。 |

### 3.6 Markdown 与 Markup 文本

| `name` | `scope` | `settings` | 作用说明 |
| --- | --- | --- | --- |
| `Markdown - Plain` | `text.html.markdown` | `#E6F1FF` | Markdown 普通正文的默认底色。置于规则数组最前，使后续通用语言规则能为围栏代码块中的嵌入代码着色。 |
| `Markdown - Markup Raw Inline` | `markup.inline.raw.string.markdown`、`markup.inline.raw.markdown` | `#C084FC` | 行内代码（反引号包裹的内容）。VS Code 内置 Markdown 语法实际发出 `markup.inline.raw.string.markdown`，故以此为准并保留通用写法兼容第三方语法。 |
| `Markdown - Markup Raw Inline Punctuation` | `markup.inline.raw.string.markdown punctuation.definition.raw.markdown`、`markup.inline.raw.markdown punctuation.definition.raw.markdown` | `#5A7396` | 行内代码两侧的反引号本身。 |
| `Markdown - Heading` | `markdown.heading`、`markup.heading \| markup.heading entity.name`、`markup.heading.markdown punctuation.definition.heading.markdown` | `#4ADE80` | Markdown 标题（`#` ~ `######`）及标题标记、标题文字。 |
| `Markup - Italic` | `markup.italic` | `#FF7AC6`、`italic` | 斜体标记文本（`*text*`）。 |
| `Markup - Bold` | `markup.bold`、`markup.bold string` | `#FF7AC6`、`bold` | 粗体标记文本（`**text**`）。 |
| `Markup - Bold-Italic` | `markup.bold markup.italic`、`markup.italic markup.bold`、`markup.quote markup.bold` 等 6 项 | `#FF7AC6`、`bold` | 粗斜体及引用中的粗体文本（`***text***`）。样式仅声明 `bold`，斜体由内层 `markup.italic` 规则叠加而来。 |
| `Markup - Underline` | `markup.underline` | `#FFB454`、`underline` | 下划线标记文本。 |
| `Markdown - Blockquote` | `markup.quote punctuation.definition.blockquote.markdown` | `#5A7396` | 引用块前的 `>` 标记符。 |
| `Markup - Quote` | `markup.quote` | `italic` | 引用块内容整体斜体，不设置颜色。 |
| `Markdown - Link` | `string.other.link.title.markdown` | `#38BDF8` | Markdown 链接的显示文字（`[text](url)` 中的 `text`）。 |
| `Markdown - Link Description` | `string.other.link.description.title.markdown` | `#C084FC` | 链接标题/描述文字（`[text](url "title")` 中的 `title`）。 |
| `Markdown - Link Anchor` | `constant.other.reference.link.markdown` | `#FDE047` | 链接目标地址或引用锚点（`url` / `[ref]`）。 |
| `Markup - Raw Block` | `markup.raw.block` | `#C084FC` | 缩进代码块（4 空格 / Tab）内容，紫罗兰色。 |
| `Markdown - Raw Block Fenced` | `markup.fenced_code.block.markdown` | `#E6F1FF` | 围栏代码块（```` ``` ````）内容的默认底色，与正文同色；紧随 `Markdown - Plain` 置于规则数组靠前，让后续通用语言规则覆盖嵌入代码的语法高亮。 |
| `Markdown - Fenced Delimiter` | `punctuation.definition.markdown` | `#5A7396` | 围栏代码块起始/结束行的 ```` ``` ```` 或 `~~~` 分隔线，灰蓝色。 |
| `Markdown - List Item Marker` | `punctuation.definition.list_item.markdown` | `#E6F1FF` | 列表项标记（`-`、`*`、数字序号），保持正文色，避免被通用 `punctuation` 规则染成冰蓝。 |
| `Markdown - Fenced Language` | `fenced_code.block.language.markdown`、`fenced_code.block.language` | `#FFB454` | 围栏代码块起始行的语言标识（如 ```` ```ts ```` 中的 `ts`），琥珀色。 |
| `Markdown - Separator` | `meta.separator` | `#5A7396`、`bold` | 水平分隔线（`---`、`***`），加粗灰蓝色。 |
| `Markup - Table` | `markup.table` | `#E6F1FF` | Markdown 表格文本。 |

### 3.7 JSON 键层级配色

以下 9 条规则通过不断叠加祖先作用域 `meta.structure.dictionary.value.json`，按 JSON 对象的嵌套深度给属性键着色，形成霓虹彩虹层级。

设 `N` = 嵌套层数，每条规则的 scope 结构为：

`source.json meta.structure.dictionary.json` + (`meta.structure.dictionary.value.json meta.structure.dictionary.json`) × N + `support.type.property-name.json`

| `name` | 嵌套层数 | `settings.foreground` | 作用说明 |
| --- | --- | --- | --- |
| `JSON Key - Level 0` | 0 | `#FF4D6D` | JSON 第 1 层（最外层）对象键名，霓虹红。 |
| `JSON Key - Level 1` | 1 | `#FDE047` | JSON 第 2 层对象键名，亮金黄。 |
| `JSON Key - Level 2` | 2 | `#FFB454` | JSON 第 3 层对象键名，琥珀橙。 |
| `JSON Key - Level 3` | 3 | `#4ADE80` | JSON 第 4 层对象键名，亮绿。 |
| `JSON Key - Level 4` | 4 | `#2DD4BF` | JSON 第 5 层对象键名，青绿。 |
| `JSON Key - Level 5` | 5 | `#38BDF8` | JSON 第 6 层对象键名，天蓝。 |
| `JSON Key - Level 6` | 6 | `#C084FC` | JSON 第 7 层对象键名，紫罗兰。 |
| `JSON Key - Level 7` | 7 | `#FF7AC6` | JSON 第 8 层对象键名，洋红。 |
| `JSON Key - Level 8` | 8 | `#A3E635` | JSON 第 9 层对象键名，黄绿。 |

### 3.8 Protobuf（`.proto`）专属规则

`vscode-proto3` 等扩展的词法作用域以 `keyword.*.proto`、`storage.type.proto`、`entity.name.class.*.proto`、`support.other.proto` 等为主，大部分已被通用规则覆盖；以下 3 条规则用于补齐和细化 `.proto` 的配色（放在数组末尾以覆盖前面更宽泛的匹配）：

| `name` | `scope` | `settings` | 作用说明 |
| --- | --- | --- | --- |
| `Proto Option Name` | `support.other.proto` | `#C084FC` | `option` 语句与字段 `[...]` 中的选项名（如 `java_package`、`json_name`），紫罗兰色。 |
| `Proto Types` | `source.proto storage.type` | `#FDE047`、`fontStyle: ""` | 字段类型（标量类型 `string`/`int32` 与 `map`），亮金黄并清除关键字的粗体；覆盖 `Keyword, Storage` 中的 `storage.type` 红色。 |
| `Proto Package Name` | `source.proto string.unquoted.proto.package` | `#38BDF8` | `package yz.theme.preview.v1;` 中的包名，天蓝色；覆盖 `String...` 中的绿色。 |

> 其余 `.proto` 元素由通用规则接管：`syntax`/`package`/`import`/`option`/`message`/`enum`/`service`/`rpc`/`returns`/`stream`/`reserved`/`oneof` 等 → 关键字红 `#FF4D6D`（粗体）；`message`/`enum`/`service` 名称 → 金黄 `#FDE047`；`rpc` 方法名 → 天蓝 `#38BDF8`；字段名 → 冷白 `#E6F1FF`；字段编号、数字与常量 → 琥珀 `#FFB454`；字符串与注释 → 亮绿 `#4ADE80` / 灰蓝斜体 `#5A7396`；标点与分号 → 冰蓝 `#7DD3FC`。

---

## 4. 颜色与样式值说明

| 写法 | 含义 | 示例 |
| --- | --- | --- |
| `#RRGGBB` | 6 位十六进制 RGB 颜色 | `#FF4D6D`（霓虹红关键字）、`#4ADE80`（亮绿字符串） |
| `#RRGGBBAA` | 8 位十六进制 RGBA，末两位为不透明度 | `#FF2E5422`（约 13% 不透明度的错误底色）、`#1E3A5F80` |
| `foreground` | 文本前景色；省略时继承先前规则或 `editor.foreground` | `"foreground": "#FF4D6D"` |
| `background` | 文本背景色 | `"background": "#FF2E5422"` |
| `fontStyle` | 字体样式，多个值以空格分隔；设 `""` 可清除上级样式 | `"italic"`、`"bold"`、`"underline"`、`"bold underline"`、`"strikethrough"` |

### 主色板速查

| 用途 | 颜色 | 色值 |
| --- | --- | --- |
| 编辑器 / 侧边栏主背景 | 极深蓝（近黑） | `#050A14` / `#08101F` |
| 关键字、存储类型、HTML 标签、`this` | 霓虹红 | `#FF4D6D` |
| 字符串、Markdown 标题、Git 新增 | 亮绿 | `#4ADE80` |
| 数字、常量、参数、HTML 属性、警告 | 琥珀橙 | `#FFB454` |
| 函数、方法、链接 | 天蓝 | `#38BDF8` |
| 类名、类型、颜色字面量、转义符 | 亮金黄 | `#FDE047` |
| 属性名、内置类型、装饰器、行内代码 | 紫罗兰 | `#C084FC` |
| 运算符、标点、CSS 属性名 | 冰蓝 | `#7DD3FC` |
| 变量名 / 普通文本 | 冷白 | `#E6F1FF` |
| 注释、引用标记、行号 | 钢蓝灰 | `#5A7396` / `#314760` |
| 无效 token / 错误波浪线 | 亮红 + 半透明红底 | `#FF2E54` / `#FF2E5422` |

---

## 5. 修改时需要注意的覆盖关系

| 现象 | 涉及规则 | 说明 |
| --- | --- | --- |
| 刻意避免覆盖 | `Keyword, Storage` 与 `Operator, Misc` | 已从 `Operator, Misc` 中移除 `keyword.control` 与 `constant.other.color`，使控制流关键字统一为红色、颜色字面量由 `Colors` 着金色。 |
| 后定义者覆盖前者 | `Class, Support` → `Entity Types` | `support.type` 先被设为 `#FDE047`，后被设为 `#C084FC`。 |
| 默认底色 + 后续覆盖 | `Markdown - Plain` → `Markdown - Raw Block Fenced` → 通用语言规则 → `Markdown - Fenced Delimiter` / `Markdown - Fenced Language` | 前两条置于数组最前，只为 Markdown 正文与围栏代码块设默认底色；嵌入代码由后续通用语言规则覆盖着色，分隔线与语言标识再由专属规则覆盖。 |
| 仅设样式不改颜色 | `URL`、`Markup - Quote` | 未写 `foreground`，因此保留命中前已有的前景色，只追加 `underline` / `italic`。 |
| 命名与实际 scope 不完全一致 | `CSS ID's`、`ES7 Bind Operator` | 调整配色时应以 `scope` 为准，而不是仅看 `name`。 |

---

## 6. 预览与调试建议

- `preview-code/` 下提供了多语言预览文件：`typescript.ts`（含类型错误、语法错误、弃用示例）、`sql-preview.sql`、`go-preview.go`、`java-preview.java`、`proto-preview.proto`、`json-preview.json`（0~8 层键 + 无效 JSON）、`markdown-preview.md`、`html-preview.html`、`css-preview.css`、`python-preview.py`、`diff-preview.diff`，均包含故意写入的无效/错误代码，便于观察 `invalid`、错误波浪线与诊断图标配色。
- 在 VS Code 中打开命令面板，运行 **Developer: Inspect Editor Tokens and Scopes**，点击任意代码文本，即可查看该位置命中的完整 scope 层级与最终生效的 `tokenColors` 规则。
- 修改 JSON 后主题会实时热更新，无需重启；若规则未生效，重点检查 scope 拼写、规则顺序（是否被后面的规则覆盖）以及作用域的具体程度。
- 官方配色键与作用域参考：[Theme Color Reference](https://code.visualstudio.com/api/references/theme-color)、[Syntax Highlight Guide](https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide)。

---

## 7. 主题变体与对比度对照

`package.json` 的 `contributes.themes` 注册了 2 个 `vs-dark` 与 2 个 `vs` 主题，可在 VS Code 的「首选项 → 主题 → 颜色主题」中随时切换，四个变体共用 `preview-code/` 的预览代码。

### 7.1 暗色双版：霓虹版 vs 护眼版

对比度按 WCAG 相对亮度计算，数值越接近 7~12:1 越适合长时间暗色阅读：

| 元素 | 霓虹版色值 / 对比度 | 护眼版色值 / 对比度 | 调整目的 |
| --- | --- | --- | --- |
| `editor.background` | `#050A14`（亮度 0.003） | `#0B1424`（亮度 0.007） | 背景提亮一档，减轻暗底高亮文字的光晕效应 |
| 普通文本 / 变量 | `#E6F1FF` / 17.35:1 | `#D4E2F4` / 14.02:1 | 压低最高亮度峰值 |
| 关键字 | `#FF4D6D` / 6.16:1 + `bold` | `#FF6B81` / 6.73:1，无 `bold` | 提升可读性，减少加粗带来的墨量 |
| 字符串 | `#4ADE80` / 11.37:1 | `#6EE7A0` / 11.93:1 | 柔化饱和度，保留绿相 |
| 数字 / 常量 | `#FFB454` / 11.23:1 | `#F2BE72` / 10.87:1 | 柔化琥珀色 |
| 函数 / 方法 | `#38BDF8` / 9.25:1 | `#6BC8F0` / 9.78:1 | 柔化天蓝 |
| 类 / 类型 | `#FDE047` / 15.03:1 | `#F2D05B` / 12.24:1 | 压低最刺眼的亮黄 |
| 运算符 / 标点 | `#7DD3FC` / 11.88:1 | `#8FD4F0` / 11.27:1 | 柔化冰蓝 |
| 注释 | `#5A7396` / **4.08:1** | `#7B93B5` / **5.86:1** | 达到 WCAG AA 正文标准（4.5:1），读注释不再费力 |
| 无效 token / 错误 | `#FF2E54` / 5.44:1 + `bold underline` | `#FF5C77` / 6.18:1 + `underline` | 去掉粗体与加重红底，保留下划线警示 |
| 强调色（光标、激活条、徽标、按钮） | `#FF4D6D` | `#FF6B81` | 与关键字同步柔化 |

### 7.2 暗色护眼版的其他调整

- 所有界面层（侧边栏 `#101C30`、活动栏/标题栏 `#091020`、状态栏 `#122038`、面板 `#0E192B`、标签栏 `#0D182A`、控件浮层 `#111F34`）同步提亮，彼此亮度差仍保持很小，切换面板不会造成瞳孔反复调节。
- 行号 `#486282`、缩进线 `#1C2E48`、边框 `#1E304A`、列表文字与终端 ANSI 色同步柔化，整体无超过 14:1 的前景色，也无低于 4.5:1 的正文注释。
- 四个变体的 UI 颜色键（107 个）、规则名称与作用域（65 条）完全一致，仅色值与少量 `fontStyle` 不同；因此第 1~6 节的字段说明与 scope 语法对全部变体同样适用。

### 7.3 亮色双版：冷白版 vs 暖纸版

亮色主题把暗色版的霓虹色相整体「加深、降亮」以适配浅底，色相语义保持一致（关键字红、字符串绿、数字琥珀、函数蓝、类型金黄、属性紫、运算符青），并让正文、注释、行号、未激活标签全部达到 WCAG AA（≥4.5:1）：

| 元素 | `YZ Theme Light`（冷白） | `YZ Theme Light Paper`（暖纸） | 说明 |
| --- | --- | --- | --- |
| `editor.background` | `#F7F9FC` | `#FBF8F1` | 冷调浅蓝白 / 米黄纸感，均非纯白以减少反光 |
| 侧边栏 / 活动栏 / 状态栏 | `#EEF2F8` / `#E7EDF6` / `#E2EAF5` | `#F3EDE1` / `#EAE2D3` / `#E7DDCB` | 层次柔和，界面与编辑区亮度差小 |
| 普通文本 / 变量 | `#1E2C42` / 13.33:1 | `#2E2720` / 13.87:1 | 深蓝黑 / 深棕黑，避免纯黑硬对比 |
| 关键字（加粗） | `#C42B4E` / 5.24:1 | `#B4433A` / 5.20:1 | 绯红 / 陶土红 |
| 字符串 | `#1B7A4B` / 5.06:1 | `#2E6B45` / 5.99:1 | 森林绿 |
| 数字 / 常量 | `#A15C07` / 4.92:1 | `#9A5B13` / 5.10:1 | 琥珀棕 / 赭石 |
| 函数 / 方法 | `#0B6FA4` / 5.21:1 | `#2B5C8A` / 6.60:1 | 深海蓝 / 靛蓝 |
| 类 / 类型 | `#9A6700` / 4.62:1 | `#8A5A12` / 5.57:1 | 暗金 |
| 属性 / 装饰器 | `#6D4AC4` / 5.81:1 | `#7B4B8C` / 6.13:1 | 紫罗兰 / 梅紫 |
| 运算符 / 标点 | `#0E7490` / 5.08:1 | `#28776E` / 5.01:1 | 深青色 |
| 注释（斜体） | `#5B6E86` / 4.95:1 | `#736657` / 5.26:1 | 灰蓝 / 暖灰褐，均达 AA |
| 行号 / 未激活标签 | `#5C6D85` / `#52647D` | `#6E5F4D` / `#695B4B` | 弱化但仍 ≥5:1 |
| 无效 token / 错误 | `#B42342` / 6.11:1 + `bold underline` | `#A83232` / 6.25:1 + `bold underline` | 浅红底提示，醒目但不刺眼 |
| JSON 键 0~8 层 | 绯红→暗金→琥珀→绿→青→蓝→紫→洋红→橄榄绿 | 陶土→暗金→赭石→绿→青→靛→梅紫→洋红→橄榄绿 | 与暗色版同样的彩虹层级逻辑 |

- **冷白版**偏理性、干净，适合日光灯或明亮窗口环境；**暖纸版**降低蓝光比例、带纸张质感，适合长时间阅读文档与代码。
- 两版的终端 ANSI 8 色、Git 装饰色、诊断波浪线、按钮/徽标/焦点强调色均与各自代码色板同步，切换主题时整体观感统一。
