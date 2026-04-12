# First issues

这份文档从 `docs/backlog.md` 中提炼出一批最适合马上开始的任务。

目标不是一次解决所有技术债，而是让第一次接手这个仓库的人：
- 能先跑起仓库
- 能理解主运行链路
- 能找到第一批边界清晰、可验证、可继续拆分的任务

## How to use this document

推荐顺序：
1. 先完成“上手任务”
2. 再选 1 个“阅读型任务”建立对运行逻辑的理解
3. 最后再选 1 个“实现前置任务”形成可继续开发的准备材料

每个任务都包含：
- Why
- Steps
- Done when
- Verify

## Starter track A: 跑起仓库

### A1. 运行标准入口
**Why**
先确认仓库在本地是可运行的，再谈理解运行逻辑。

**Steps**
- [ ] 安装 Bun 1.2+
- [ ] 安装 Node.js 20+
- [ ] 在仓库根目录执行 `bun install`
- [ ] 执行 `bun run start`

**Done when**
- 你已经按 `package.json` 的标准入口运行过仓库
- 你知道 `start` 实际对应什么命令

**Verify**
- 打开 `package.json`，确认 `start` 对应 `bun run main.tsx`

### A2. 跑开发模式和基础检查
**Why**
确认这个仓库不仅能启动，也具备基本开发/检查路径。

**Steps**
- [ ] 执行 `bun run dev`
- [ ] 执行 `bun run typecheck`
- [ ] 执行 `bun test`

**Done when**
- 你知道开发模式和标准入口的区别
- 你已经跑过至少一轮基础检查命令

**Verify**
- 打开 `package.json`，确认 `dev`、`typecheck`、`test` 的实际脚本

## Starter track B: 理解运行逻辑

### B1. 追踪 boot call chain
**Why**
这是理解所有后续子系统的基础。

**Steps**
- [ ] 阅读 `entrypoints/cli.tsx`
- [ ] 阅读 `main.tsx`
- [ ] 阅读 `entrypoints/init.ts`
- [ ] 阅读 `setup.ts`
- [ ] 为每个文件写一句职责说明

**Done when**
- 你能顺着启动顺序解释这 4 个文件为什么按这个顺序出现
- 你能区分 bootstrap、main entry、init、setup 的边界

**Verify**
- 对照 `README.md` 和 `docs/architecture-overview.md`
- 用自己的话复述 boot chain

### B2. 找出运行分叉点
**Why**
理解启动链路之后，下一步就是理解普通 CLI 与特殊模式从哪里分开。

**Steps**
- [ ] 在 `entrypoints/cli.tsx` 中标出 fast path
- [ ] 在 `main.tsx` 中标出完整 CLI 的主要入口逻辑
- [ ] 记录普通 CLI、MCP、bridge/remote-control 三类路径各自从哪里分叉

**Done when**
- 你能说清楚哪些逻辑在 bootstrap 层就被分流了
- 你能说清楚哪些逻辑会继续进入 `main.tsx`

**Verify**
- 对照 `docs/architecture-overview.md` 的 Runtime branch points 章节

## Starter track C: 第一批阅读型任务

### C1. 命令系统入口追踪
**Why**
命令系统是最适合新贡献者建立“入口到实现”映射感的地方。

**Steps**
- [ ] 阅读 `commands.ts`
- [ ] 从 `main.tsx` 找到命令接入点
- [ ] 任意选 1 个命令，追踪到对应的 `commands/*`

**Done when**
- 你能描述命令是如何被注册和发现的
- 你知道如果要新增命令，最先该看哪些文件

**Verify**
- 记录一条示例追踪路径：`main.tsx` → `commands.ts` → `commands/<target>`

### C2. 工具系统入口追踪
**Why**
工具系统是该仓库最重要的运行时能力之一。

**Steps**
- [ ] 阅读 `Tool.ts`
- [ ] 阅读 `tools.ts`
- [ ] 任意选 1 个工具，追踪到对应的 `tools/*`

**Done when**
- 你能描述工具接口、工具聚合和具体实现之间的关系

**Verify**
- 记录一条示例追踪路径：`Tool.ts` → `tools.ts` → `tools/<target>`

### C3. MCP 入口追踪
**Why**
MCP 是当前最值得优先继续梳理的子系统之一。

**Steps**
- [ ] 阅读 `entrypoints/mcp.ts`
- [ ] 阅读 `services/mcp/` 中的关键文件
- [ ] 记录入口层与服务层的边界

**Done when**
- 你能解释 `entrypoints/mcp.ts` 与 `services/mcp/*` 分别负责什么

**Verify**
- 对照 `docs/backlog.md` 中的 MCP 相关任务

## Starter track D: 实现前置任务

### D1. 为 MCP P0 任务准备现状说明
**Why**
这是最接近可落地实现的准备任务之一，而且边界清晰。

**Steps**
- [ ] 在 `entrypoints/mcp.ts` 中列出当前已暴露的工具
- [ ] 标出 TODO 提到的缺口：MCP tools 重新暴露、输入校验
- [ ] 写一份 5~10 条的现状清单

**Done when**
- 你已经把 MCP P0 任务从“抽象主题”变成了“明确缺口列表”

**Verify**
- 对照 `docs/backlog.md` 的 `P0-1. MCP tool exposure and input validation`

### D2. 为 SDK 占位接口清单做准备
**Why**
`entrypoints/agentSdkTypes.ts` 中的 `not implemented` 很适合先做清单化整理。

**Steps**
- [ ] 阅读 `entrypoints/agentSdkTypes.ts`
- [ ] 列出所有当前仍抛出 `not implemented` 的公开 API
- [ ] 将它们分成“可能要实现”和“可能仍应保留占位”两类

**Done when**
- 你有一份可继续讨论和排期的 API 状态表

**Verify**
- 对照 `docs/backlog.md` 的 `P1-2. Agent SDK surface cleanup`

## Recommended first picks

如果你是第一次接这个仓库，我建议按这个顺序做：
1. A1
2. A2
3. B1
4. B2
5. C1 或 C2
6. C3
7. D1

如果你已经熟悉 CLI/TUI 框架，但不熟这个仓库：
1. B1
2. B2
3. C2
4. C3
5. D1

## Related docs
- [README](../README.md)
- [Architecture overview](architecture-overview.md)
- [Contributor backlog](backlog.md)
