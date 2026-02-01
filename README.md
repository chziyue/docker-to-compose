# Docker Run 转 Docker Compose

这是一个简单而强大的网页应用，用于将 Docker Run 命令转换为 Docker Compose YAML 格式。它提供了一个直观的界面，让用户可以轻松地将他们的 Docker Run 命令转换为 Docker Compose 配置。

## 功能特点

- 实时转换：当你输入或粘贴 Docker Run 命令时，应用会自动将其转换为 Docker Compose 格式。
- 支持多种 Docker Run 参数：包括但不限于端口映射、卷挂载、环境变量、GPU 配置等。
- 自动添加 restart 策略：如果原始命令中没有指定 restart 参数，转换结果会自动添加 `restart: always`。
- 复制功能：一键复制转换后的 Docker Compose YAML 内容。
- 响应式设计：适配各种屏幕尺寸，包括移动设备。

## 如何使用

1. 打开 `index.html` 文件在你的网页浏览器中。
2. 在文本框中输入或粘贴你的 Docker Run 命令。
3. 转换后的 Docker Compose YAML 将自动显示在下方的输出框中。
4. 点击 "复制" 按钮可以将转换后的内容复制到剪贴板。

## 文件结构

- `index.html`: 主 HTML 文件，定义了应用的结构。
- `styles.css`: CSS 文件，包含了应用的所有样式。
- `script.js`: JavaScript 文件，包含了转换逻辑和其他功能。

## 技术细节

- 纯 HTML、CSS 和 JavaScript 实现，无需后端服务器。
- 使用 CSS 变量实现主题颜色的统一管理。
- 响应式设计确保在各种设备上的良好体验。
- 使用 `DOMContentLoaded` 事件确保 DOM 完全加载后再执行 JavaScript。

## 自定义和扩展

你可以通过修改 `styles.css` 文件来自定义应用的外观。如果需要支持更多的 Docker Run 参数或特性，可以编辑 `script.js` 文件中的 `convertToCompose` 函数。

## 注意事项

- 此应用旨在处理常见的 Docker Run 参数，但可能无法覆盖所有复杂场景。
- 对于非常复杂的 Docker Run 命令，建议手动检查转换结果。