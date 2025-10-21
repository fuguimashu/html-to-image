# HTML to Image CLI

一个简单实用的命令行工具，用于将 HTML 转换为图片（PNG 格式）。

## 特性

- ✅ **简单易用** - 一行命令完成转换
- ✅ **元素选择** - 支持 CSS 选择器，可以只截取页面中的特定元素
- ✅ **多种输入** - 支持本地 HTML 文件和 URL
- ✅ **自定义尺寸** - 可自定义视口宽度和高度
- ✅ **全页面截图** - 支持整页截图
- ✅ **PNG 格式** - 输出高质量 PNG 图片

## 安装

```bash
npm install
```

## 使用方法

### 基本用法

```bash
# 转换 HTML 文件为 PNG
html2img input.html

# 指定输出文件名
html2img input.html -o output.png
```

### 选择特定元素

使用 `-s` 或 `--selector` 参数可以只截取页面中的某个元素：

```bash
# 截取 id 为 my-div 的元素
html2img index.html -s "#my-div" -o element.png

# 截取 class 为 container 的元素
html2img index.html -s ".container" -o container.png

# 使用复杂选择器
html2img index.html -s "div.main > section:first-child" -o section.png
```

### 从 URL 转换

```bash
html2img https://example.com -o example.png
```

### 全页面截图

```bash
# 截取整个页面（包括需要滚动才能看到的部分）
html2img index.html -f -o fullpage.png
```

### 自定义尺寸

```bash
# 设置视口宽度为 1280px，高度为 720px
html2img index.html -w 1280 -h 720 -o custom.png
```

## 命令行参数

```
Usage: html2img [options] <input>

Arguments:
  input                        输入 HTML 文件路径或 URL

Options:
  -V, --version               输出版本号
  -o, --output <path>         输出图片文件路径 (默认: "output.png")
  -s, --selector <selector>   CSS 选择器，用于选择特定元素
  -w, --width <number>        视口宽度（像素） (默认: "1920")
  -h, --height <number>       视口高度（像素） (默认: "1080")
  -f, --full-page            截取整个页面
  --help                      显示帮助信息
```

## 示例

项目包含了一个演示页面，你可以用它来测试工具：

```bash
# 截取整个演示页面
npm run test

# 或者手动运行
node bin/cli.js examples/demo.html -o demo-full.png

# 只截取特定区域
node bin/cli.js examples/demo.html -s "#my-div" -o demo-element.png

# 全页面截图
node bin/cli.js examples/demo.html -f -o demo-fullpage.png
```

## 技术栈

- [Playwright](https://playwright.dev/) - 用于渲染 HTML 和截图
- [Commander.js](https://github.com/tj/commander.js) - 命令行参数解析
- [Chalk](https://github.com/chalk/chalk) - 终端输出美化

## 工作原理

本工具使用 Playwright（基于 Chromium）来：
1. 打开一个无头浏览器
2. 加载 HTML 文件或 URL
3. 等待页面完全加载
4. 截取整个页面或指定元素
5. 保存为 PNG 图片

## 许可证

MIT
