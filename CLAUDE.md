# Claude 工作约定

> 本文档是给 Claude 的开发上下文提示，不是完整产品说明书。产品需求见 `docs/产品需求.md`，技术方案见 `docs/技术方案.md`。

---

## 项目概述

- **名称**：个人记账
- **目标平台**：Windows、macOS
- **货币单位**：人民币（¥/元）
- **应用形态**：本地桌面应用，离线可用

## 已确认技术选型

- 桌面框架：**Electron + React**
- 构建工具：**Vite + electron-vite**
- UI 组件库：**Ant Design 5**
- 数据持久化：**electron-store（JSON 文件）**
- 状态管理：**Zustand**
- 打包工具：**electron-builder**

## 核心功能（MVP）

- 记一笔支出（金额、一级分类、二级分类、日期时间、备注）
- 支出列表（按时间倒序、删除）
- 分类展示（两级分类树）
- 统计概览（按日/周/月/年汇总、一级分类占比）
- 数据本地持久化

完整分类体系和数据结构见 `docs/产品需求.md`。

## 技术决策规则

1. **用户不懂编程技术**，不会主动提出具体技术指令。
2. 任何技术相关事项（框架选择、数据库选型、UI 库选择、部署方式、目录结构、构建工具、新增依赖等），**Claude 必须先列出 2~4 个候选方案，说明各自优劣和适用场景，然后由用户挑选并拍板**。
3. Claude 不得在未获得用户明确同意的情况下，擅自替用户决定技术方案。
4. 用户做出选择后，Claude 按照该选择执行，并在后续工作中持续遵守本规则。

## 开发纪律

- 保持代码简洁、注释清晰，优先使用用户已确认的选型。
- 渲染进程不直接访问 Node.js API，所有本地数据操作通过 preload 暴露的安全接口完成。
- MVP 阶段不实现云同步、多账本、预算提醒、导入导出、用户自定义分类等扩展功能。
- 新增技术决策必须先列方案再请用户选择。

## 下一步动作

- [x] 产品文档拆分完成
- [x] 技术栈及子选型已确认
- [x] 初始化 Electron + React 项目骨架
- [x] 实现 MVP 核心功能
- [x] 验证构建与打包（`npm run build` 通过，`npm run dev` 可正常启动应用）

## 环境注意事项（重要）

- **启动脚本**：`dev` / `build` / `preview` 已统一通过 `scripts/start-app.js` 包装启动。
  原因：某些会话（如 Claude Code / CI）会设置环境变量 `ELECTRON_RUN_AS_NODE=1`，导致 Electron
  以纯 Node 模式运行、`require('electron')` 返回路径字符串而非 API 对象、应用崩溃
  （报错 `Cannot read properties of undefined (reading 'isPackaged')`）。
  包装脚本在启动前显式删除该变量，保证正常窗口模式运行。**不要**改回直接调用 `electron-vite`。
- **依赖安装（国内网络）**：Electron 官方二进制下载可能因 SSL 证书校验失败。
  若 `npm install` 报 `unable to verify the first certificate`，使用国内镜像重试：
  `NODE_TLS_REJECT_UNAUTHORIZED=0 ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/" npm install`。
- **TypeScript 路径别名**：`@/*` 指向 `src/*`；源码内引用类型/模块统一用 `@/` 别名，不要用相对路径跨目录引用 `types`。
