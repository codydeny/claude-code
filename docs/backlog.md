# Contributor backlog

这份文档不再只是主题说明，而是一份可执行的任务清单。

目标有两个：
1. 让新用户能真正跑起这个仓库，并理解主运行链路
2. 让后续贡献者能按顺序推进关键待办，而不是只看到分散的 TODO

## Execution rules

- 先完成“仓库上手任务链”，再进入具体技术债任务
- 每组任务都尽量先完成验证，再进入下一组
- 如果阅读代码后发现文档描述已经过时，应先修正文档，再继续开发
- backlog 记录的是值得持续跟踪的任务，不是源码 TODO 的逐条镜像

## Phase 0: 仓库上手任务链

### Goal
先让使用者拿到一条最小可执行路径：安装、运行、验证、追踪启动链路。

### Tasks
- [ ] 安装运行环境：Bun 1.2+、Node.js 20+
- [ ] 在仓库根目录执行 `bun install`
- [ ] 执行 `bun run start`，确认仓库可以按标准入口启动
- [ ] 执行 `bun run dev`，确认本地开发模式可用
- [ ] 执行 `bun run typecheck`
- [ ] 执行 `bun test`
- [ ] 打开 `package.json`，确认 `start`、`dev`、`typecheck`、`test` 对应的实际脚本
- [ ] 按顺序阅读 `entrypoints/cli.tsx` → `main.tsx` → `entrypoints/init.ts` → `setup.ts`

### Acceptance criteria
- 能说清楚仓库最小运行方式是什么
- 能指出主启动链路的 4 个关键文件
- 能把 `package.json` 的脚本与入口文件对应起来

### How to verify
- 实际运行：`bun run start`
- 实际运行：`bun run dev`
- 基础检查：`bun run typecheck`、`bun test`
- 代码确认：在 4 个关键文件中确认各自职责

## Phase 1: 运行逻辑理解任务

### Goal
建立对普通 CLI 路径、命令系统、工具系统、MCP 入口的基本理解。

### 1. 理解 boot call chain
**Why**
这是后续理解所有运行时分支的前提。

**Tasks**
- [ ] 在 `entrypoints/cli.tsx` 中定位 fast path 分流逻辑
- [ ] 在 `main.tsx` 中定位完整 CLI 的主入口逻辑
- [ ] 在 `entrypoints/init.ts` 中确认 init 阶段处理的配置、环境和网络准备
- [ ] 在 `setup.ts` 中确认 cwd、hooks、session、watcher、worktree 等 setup

**Depends on**
- Phase 0 完成

**Acceptance criteria**
- 能解释为什么 `entrypoints/cli.tsx` 在 `main.tsx` 之前
- 能区分 init 与 setup 的职责

**How to verify**
- 对照 `README.md` 和 `docs/architecture-overview.md`
- 把 4 个阶段的职责各写成一句话

### 2. 理解命令注册与分发
**Why**
命令系统是用户最直接接触的能力表面。

**Tasks**
- [ ] 阅读 `commands.ts`，确认命令是如何聚合的
- [ ] 从 `main.tsx` 找到命令接入点
- [ ] 任选一个命令，追踪到对应 `commands/*` 实现

**Depends on**
- Boot call chain 基本看懂

**Acceptance criteria**
- 能说明新增命令时，最先要改哪些文件
- 能完成一次从入口到具体命令文件的跳转追踪

**How to verify**
- 记录一条示例路径：`main.tsx` → `commands.ts` → `commands/<target>`

### 3. 理解工具注册与调用
**Why**
工具系统是该仓库的重要运行时核心。

**Tasks**
- [ ] 阅读 `Tool.ts`，确认工具接口和查找逻辑
- [ ] 阅读 `tools.ts`，确认内置工具如何聚合
- [ ] 任选一个工具，追踪到 `tools/*` 的具体实现

**Depends on**
- Boot call chain 基本看懂

**Acceptance criteria**
- 能说明工具接口定义在哪
- 能说明工具实现如何被主流程发现和调用

**How to verify**
- 记录一条示例路径：`Tool.ts` → `tools.ts` → `tools/<target>`

### 4. 理解 MCP 入口与服务层分工
**Why**
MCP 是当前 backlog 中最明显的重点子系统。

**Tasks**
- [ ] 阅读 `entrypoints/mcp.ts`，确认入口层负责什么
- [ ] 阅读 `services/mcp/` 中的关键文件，理解配置、认证、连接、工具暴露的大致分工
- [ ] 标出哪些问题属于入口层，哪些问题属于服务层

**Depends on**
- Boot call chain 基本看懂

**Acceptance criteria**
- 能解释 `entrypoints/mcp.ts` 与 `services/mcp/*` 的边界
- 能指出当前 MCP 相关 backlog 为什么优先级较高

**How to verify**
- 用一句话分别总结入口层和服务层职责
- 对照 `docs/architecture-overview.md` 检查是否一致

## Phase 2: P0 tasks

### P0-1. MCP tool exposure and input validation
**Why**
`entrypoints/mcp.ts` 仍有直接影响外部能力边界的 TODO：MCP tools 暴露不完整、输入校验待增强。

**Tasks**
- [ ] 列出当前 `entrypoints/mcp.ts` 已暴露的工具集合
- [ ] 确认哪些 MCP tools 仍未重新暴露
- [ ] 明确入口层统一的输入校验策略
- [ ] 区分输入错误和运行时错误的返回形式

**Relevant files**
- `entrypoints/mcp.ts`

**Depends on**
- Phase 1 的 MCP 入口理解完成

**Acceptance criteria**
- 能清楚列出 MCP 入口当前暴露了什么、缺了什么
- 能给出统一的入参校验方案
- 能描述错误分类标准

**How to verify**
- 对照 `entrypoints/mcp.ts` 中 TODO 所在位置逐项核对
- 如后续开始编码，验证非法输入会被边界层拦住

## Phase 3: P1 tasks

### P1-1. MCP auth / connection lifecycle cleanup
**Why**
MCP 相关 TODO 分散在认证、客户端和连接管理里，当前职责边界还不够清晰。

**Tasks**
- [ ] 梳理 `services/mcp/auth.ts` 中认证相关职责
- [ ] 梳理 `services/mcp/client.ts` 中客户端生命周期职责
- [ ] 梳理 `services/mcp/xaa.ts` 中认证协议相关职责
- [ ] 梳理 `services/mcp/MCPConnectionManager.tsx` 与 `services/mcp/useManageMCPConnections.ts` 的 UI / state 边界
- [ ] 输出一份“连接生命周期 + 职责边界”说明

**Depends on**
- P0-1 或至少完成 MCP 入口与服务层边界理解

**Acceptance criteria**
- 能说明认证、客户端、连接管理分别负责什么
- 能指出哪些状态应收敛，哪些职责当前重复

**How to verify**
- 用一张简化列表描述 connection lifecycle
- 检查是否仍存在明显重复来源的状态说明

### P1-2. Agent SDK surface cleanup
**Why**
`entrypoints/agentSdkTypes.ts` 中多处公开函数仍直接抛出 `not implemented`。

**Tasks**
- [ ] 列出当前仍为 `not implemented` 的公开 API
- [ ] 区分“计划保留占位”与“应该尽快落地”的 API
- [ ] 为每类 API 定义后续处理策略：实现、隐藏、或补充状态说明

**Relevant files**
- `entrypoints/agentSdkTypes.ts`
- `entrypoints/sdk/*`

**Depends on**
- Phase 1 的运行逻辑理解完成

**Acceptance criteria**
- 有一份明确的 API 状态清单
- 不再把所有占位接口混在一起处理

**How to verify**
- 对照 `entrypoints/agentSdkTypes.ts` 中抛错函数逐项确认

### P1-3. Plugin marketplace / loader follow-up
**Why**
插件系统还有 marketplace、loader、schema、settings storage 多条未完成项。

**Tasks**
- [ ] 阅读 `utils/plugins/marketplaceManager.ts`，确认 marketplace 侧缺口
- [ ] 阅读 `utils/plugins/pluginLoader.ts`，确认 loader 和缓存侧缺口
- [ ] 阅读 `utils/plugins/schemas.ts`，确认 schema 侧未来扩展项
- [ ] 阅读 `utils/plugins/pluginOptionsStorage.ts`，确认设置存储约束
- [ ] 输出一份按“功能缺口 / 技术债”区分的清单

**Depends on**
- Phase 1 完成

**Acceptance criteria**
- 能区分近期功能缺口与长期技术债
- 能描述 plugin marketplace / loader / schema / storage 的职责边界

**How to verify**
- 对照 4 个相关文件中的 TODO 做归类核对

### P1-4. Hook/settings path resolution clarity
**Why**
当前 plugin hook file path 解析仍不够精确，且 hooks 行为边界需要更清晰的说明。

**Tasks**
- [ ] 阅读 `utils/hooks/hooksSettings.ts`
- [ ] 理解 plugin hook file path 当前如何解析
- [ ] 区分路径解析问题与安全边界问题
- [ ] 输出一份 hooks 配置来源和解析流程说明

**Depends on**
- Phase 1 完成

**Acceptance criteria**
- 能解释 hook 配置从哪里来、如何解析、哪里可能出错
- 能区分实现细节问题和安全边界问题

**How to verify**
- 对照 `utils/hooks/hooksSettings.ts` 的 TODO
- 补一份简要流程说明并与现有文档交叉检查

## Phase 4: P2 tasks

### P2-1. Plugin error model rollout
**Why**
`types/plugin.ts` 已经定义了较细的错误类型，但还有一部分处于 planned / future use 状态。

**Tasks**
- [ ] 对照 `types/plugin.ts` 列出已落地和未落地的错误类型
- [ ] 对照 `utils/plugins/pluginLoader.ts` 检查实际错误创建点
- [ ] 输出逐步接入 typed error 的建议顺序

**Acceptance criteria**
- 能说清楚哪些错误类型已经在用，哪些只是设计存在

**How to verify**
- 对照类型定义和错误创建点逐项检查

### P2-2. Typing and interface cleanup
**Why**
仓库中仍有较多类型 cast、接口不一致和占位类型问题。

**Tasks**
- [ ] 先只扫描高频路径：`entrypoints/sdk/*`、`QueryEngine.ts`、`utils/hooks/*`、`state/`
- [ ] 区分会影响公开接口的问题与仅影响内部可读性的问题
- [ ] 形成一份后续分批清理建议

**Acceptance criteria**
- 有一份按影响级别排序的 typing 债务清单

**How to verify**
- 对照扫描结果确认清单没有混入过多低价值项

### P2-3. TODO hygiene
**Why**
如果没有统一机制，新的 TODO 还会继续散落，backlog 很快再次失真。

**Tasks**
- [ ] 约定跨模块 TODO 需要说明背景和影响
- [ ] 约定值得排期的 TODO 必须同步进入 backlog
- [ ] 定义 backlog 与源码 TODO 的边界

**Acceptance criteria**
- 贡献者能判断：什么该留在代码，什么该进入 backlog

**How to verify**
- 用 2~3 个真实 TODO 举例判断归属是否一致

## Suggested starting point

如果你是第一次接手这个仓库，建议先看：
- [First issues](first-issues.md)

它从本 backlog 中提炼出一批更适合立刻开始的任务。

## Reference files used for this backlog

- `package.json`
- `entrypoints/cli.tsx`
- `main.tsx`
- `entrypoints/init.ts`
- `setup.ts`
- `entrypoints/mcp.ts`
- `services/mcp/*`
- `utils/plugins/*`
- `utils/hooks/*`
- `entrypoints/agentSdkTypes.ts`
- `types/plugin.ts`

后续如果要继续扩展 backlog，建议按子系统单独增量补充，而不是一次性把所有 TODO 都堆进来。