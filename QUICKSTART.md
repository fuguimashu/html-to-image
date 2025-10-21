# 快速开始

## 简单示例

```bash
# 1. 转换 HTML 文件为 PNG
html2img input.html -o output.png

# 2. 截取特定元素（最常用）
html2img page.html -s "#my-div" -o element.png

# 3. 从 URL 截图
html2img https://example.com -o page.png

# 4. 全页面截图
html2img page.html -f -o fullpage.png
```

## 常用参数

- `-o, --output` - 输出文件路径
- `-s, --selector` - CSS 选择器（如 `#id`, `.class`, `div > p`）
- `-w, --width` - 视口宽度（默认 1920）
- `-h, --height` - 视口高度（默认 1080）
- `-f, --full-page` - 全页面截图

## 实用场景

### 1. 截取网页某个区域

```bash
# 截取 id="my-div" 的元素
html2img page.html -s "#my-div" -o div.png

# 截取 class="container" 的元素
html2img page.html -s ".container" -o container.png

# 截取第一个 article 元素
html2img page.html -s "article:first-child" -o article.png
```

### 2. 自定义尺寸

```bash
# 手机视图 (375x667)
html2img page.html -w 375 -h 667 -o mobile.png

# 平板视图 (768x1024)
html2img page.html -w 768 -h 1024 -o tablet.png

# 桌面视图 (1920x1080)
html2img page.html -w 1920 -h 1080 -o desktop.png
```

### 3. 批量截图

创建 `batch.sh` 脚本：

```bash
#!/bin/bash

# 截取多个元素
html2img page.html -s "#header" -o header.png
html2img page.html -s "#content" -o content.png
html2img page.html -s "#footer" -o footer.png

echo "Done!"
```

### 4. 从本地 HTML 文件

```bash
# 直接指定文件路径
html2img ./docs/index.html -o index.png

# 相对路径
html2img ../other-project/page.html -o page.png

# 绝对路径
html2img /home/user/website/index.html -o index.png
```

## 测试工具

项目包含示例 HTML 文件，可用于测试：

```bash
# 截取整个演示页面
node bin/cli.js examples/demo.html -o demo.png

# 截取演示页面中的特定区域
node bin/cli.js examples/demo.html -s "#my-div" -o element.png
```

## 提示

1. **选择器语法**：支持所有标准 CSS 选择器
2. **文件路径**：支持相对路径和绝对路径
3. **输出目录**：确保输出目录存在，或使用 `mkdir -p` 创建
4. **性能**：首次运行可能较慢（浏览器启动），后续会快很多

## 获取帮助

```bash
html2img --help
```
