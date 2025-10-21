# 安装指南

## 快速安装

### 1. 安装依赖

```bash
npm install
```

### 2. 安装浏览器

Playwright 需要下载 Chromium 浏览器才能工作。在安装依赖后，运行：

```bash
npx playwright install chromium
```

如果你在受限的网络环境中，可以：

**选项 A：使用系统浏览器**

如果系统已安装 Chrome 或 Chromium，你可以配置 Playwright 使用它。

**选项 B：手动下载**

访问 [Playwright 官网](https://playwright.dev/docs/browsers#download-browsers) 获取手动安装说明。

**选项 C：离线环境**

如果你在离线环境中，可以在有网络的机器上运行：

```bash
npx playwright install chromium
```

然后复制 `~/.cache/ms-playwright/` 目录到目标机器的相同位置。

## 验证安装

安装完成后，运行测试命令验证：

```bash
npm test
```

或者手动测试：

```bash
node bin/cli.js examples/demo.html -o test.png
```

## 常见问题

### Q: 安装时出现 403 错误

**A:** 这通常是网络限制导致的。可以尝试：
1. 使用代理或 VPN
2. 配置环境变量使用镜像源
3. 使用系统已安装的浏览器

### Q: 如何使用系统浏览器？

**A:** 设置环境变量：

```bash
export PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/path/to/chrome
```

然后运行工具即可。

### Q: 需要安装什么版本的 Node.js？

**A:** 建议使用 Node.js 16 或更高版本。
