# YZ Theme Dark — Markdown 预览

普通正文，用于观察 `text.html.markdown` 基础前景色；包含 *斜体*、**粗体**、***粗斜体***、~~删除线~~ 与 __下划线标记__。

行内代码 `const keyword = "green";` 及反引号 ` `` ` 本身的着色。

## 二级标题（绿色）
### 三级标题
#### 四级标题

> 引用块内容：斜体显示
> > 嵌套引用与 `>` 标记符

- 无序列表项一
- 无序列表项二
  - 嵌套列表项
1. 有序列表项一
2. 有序列表项二

[链接文字](https://code.visualstudio.com "链接标题/描述") 与 [引用式链接][anchor]

[anchor]: https://code.visualstudio.com/api/references/theme-color "引用锚点"

---

```typescript
// 围栏代码块：语言标识 + 代码文本
export const neon: string = "hello";
const invalid = ;
```

    缩进代码块（markup.raw.block）

| 语法 | 作用 | 颜色 |
| --- | --- | --- |
| keyword | 关键字 | 红 |
| string | 字符串 | 绿 |
| number | 数字 | 琥珀 |

<div class="raw-html">Markdown 中的原始 HTML 标签与属性</div>

## 无效 / 未闭合标记预览
**未闭合的粗体
*未闭合的斜体
[缺少右括号的链接](
`未闭合的行内代码
