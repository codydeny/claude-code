# Architecture overview

## What this repository is

这是一个基于 Bun + TypeScript 的 CLI / TUI 应用，定位是 Claude Code 的本地代码助手实现。

从代码结构上看，它既包含面向用户的交互层，也包含较多底层能力：
- 命令系统
- 工具调用系统
- MCP 支持
- 插件与技能系统
- bridge / server / remote 模式
- 状态、权限、设置、遥测等基础设施

## Main runtime paths

### Boot call chain
对大多数本地运行场景，可以把启动顺序理解为：

1. `entrypoints/cli.tsx`
2. `main.tsx`
3. `entrypoints/init.ts`
4. `setup.ts`

这 4 个文件共同构成了“从命令行进入，到运行时就绪”的主链路。

### What each stage does
- `entrypoints/cli.tsx`：负责 CLI bootstrap、参数检查、fast path 分流，以及是否进入完整 CLI
- `main.tsx`：负责主入口逻辑、命令注册、运行模式调度和核心运行时拼装
- `entrypoints/init.ts`：负责配置启用、安全环境变量、网络/代理、遥测、OAuth cache 等启动准备
- `setup.ts`：负责 cwd、hooks、session、watcher、worktree、tmux 等运行时 wiring

### CLI startup
主入口文件层面上，最终仍以 `main.tsx` 作为完整 CLI 的核心入口。

从这里可以看到启动过程大致包括：
1. 初始化全局环境和启动期 side effects
2. 加载设置、权限、认证、实验特性与遥测相关能力
3. 聚合命令、工具、技能、插件等运行时能力
4. 根据运行参数进入交互式或非交互式流程
5. 在特定模式下切换到 MCP、server、bridge、remote 等入口

### Command system
- `commands.ts` 是命令聚合入口
- `commands/` 是具体命令实现目录

如果要理解用户可见功能的主表面，通常先从 `commands.ts` 开始，再跳到对应命令文件。

### Tool system
- `Tool.ts` 定义工具相关核心接口与查找逻辑
- `tools.ts` 聚合内置工具
- `tools/` 存放具体工具实现

工具系统是运行时能力的重要组成部分，覆盖文件读写、搜索、shell、agent、task、web 等能力。

### MCP
- `entrypoints/mcp.ts` 是 MCP server 入口
- `services/mcp/` 是 MCP 连接、配置、认证、工具暴露等主要实现区域

如果要修改 MCP 能力，通常需要同时关注入口层和服务层。

### Plugins and skills
- `plugins/` 与 `utils/plugins/` 承担插件加载与管理逻辑
- `skills/` 提供 bundled skills 及技能加载能力

这部分决定了如何扩展命令、技能、hooks、MCP servers 等可扩展能力。

### Remote / bridge / server
- `bridge/` 处理 bridge / remote-control 相关逻辑
- `server/` 提供服务端或会话连接能力
- `remote/` 包含远程会话相关实现

这部分适合在已经理解主 CLI 流程之后再深入。

## Runtime branch points

理解运行逻辑时，最重要的是先看“从哪里分叉”：

- 在 `entrypoints/cli.tsx` 中，会先处理若干 fast path，例如 `--version`、bridge/remote-control、daemon、background/session 管理等特殊入口
- 如果没有命中这些 fast path，流程会进入完整 CLI，即 `main.tsx`
- 在 `main.tsx` 中，再根据命令和运行模式继续进入普通交互流程，或切到 MCP、server、bridge 等子路径
- `entrypoints/mcp.ts` 是 MCP 的独立入口层，`services/mcp/` 是其主要服务实现层

如果你的目标是“理解普通 CLI 为什么这样启动”，就先只沿 boot call chain 阅读，不要一开始就陷入所有特殊模式。

## High-level module map

- `main.tsx` — 启动与模式切换
- `commands.ts` — 命令聚合
- `tools.ts` / `Tool.ts` — 工具聚合与接口
- `services/` — 各类核心服务
- `bridge/` / `server/` / `remote/` — 远程与桥接能力
- `skills/` / `plugins/` / `utils/plugins/` — 扩展机制
- `state/` — 应用状态
- `utils/` — 通用基础设施

## Suggested reading order

### For new contributors
1. `README.md`
2. `entrypoints/cli.tsx`
3. `main.tsx`
4. `entrypoints/init.ts`
5. `setup.ts`
6. `commands.ts`
7. `tools.ts` 和 `Tool.ts`
8. 根据方向进入对应子系统

### By task type
- 理解启动：`entrypoints/cli.tsx` → `main.tsx` → `entrypoints/init.ts` → `setup.ts`
- 改命令：`commands.ts` → `commands/`
- 改工具：`Tool.ts` → `tools.ts` → `tools/`
- 改 MCP：`entrypoints/mcp.ts` → `services/mcp/`
- 改插件：`utils/plugins/` → `plugins/`
- 改技能：`skills/`
- 改 bridge / remote：`bridge/` → `server/` → `remote/`

## How to verify this document

完成这份架构文档的阅读后，应该能做到：
- 从 `package.json` 找到 `start`、`dev`、`typecheck`、`test` 的实际脚本
- 说清楚 boot call chain 中 4 个关键文件的职责
- 区分普通 CLI 路径与 fast path / MCP / remote 等特殊分支
- 为以下目标找到正确入口：启动、命令、工具、MCP

建议实际做一次最小验证：
1. 执行 `bun install`
2. 执行 `bun run start`
3. 回到 `entrypoints/cli.tsx`、`main.tsx`、`entrypoints/init.ts`、`setup.ts` 对照阅读
4. 再执行 `bun run typecheck` 或 `bun test` 做基础健康检查

## Notes for future docs

这份文档只提供读代码导航，不追求覆盖每个子系统的实现细节。后续如果某个模块需要更深入说明，建议单独补专题文档，而不要把这份概览堆成大全。