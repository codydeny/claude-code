# Claude Code

Claude Code 的 Bun + TypeScript 源码仓库。

这是一个功能较完整的 CLI / TUI 编码助手实现，主入口在 `main.tsx`，核心能力覆盖命令系统、工具调用、MCP、插件、技能、bridge、server 和任务/agent 工作流。

## Quick start

### Requirements
- Bun 1.2+
- Node.js 20+

### Install dependencies
```bash
bun install
```

### Practical run paths
```bash
bun run start      # run the app from package.json
bun run dev        # run in watch mode for local development
bun run main.tsx   # run the main entry directly
bun run typecheck  # verify TypeScript types
bun test           # run tests
```

### When to use which command
- `bun run start`：按 `package.json` 的标准入口运行，适合第一次确认仓库能启动
- `bun run dev`：适合本地改动时持续观察启动行为
- `bun run main.tsx`：适合直接对应主入口文件阅读代码
- `bun run typecheck` / `bun test`：适合在阅读或修改后做基础验证

## Custom provider setup

当前仓库已经支持通过 `settings.json` 使用用户自定义的 LLM provider。

### 配置文件放哪里
- 用户级配置：`~/.claude/settings.json`
- 项目级配置：`<repo>/.claude/settings.json`

如果你只想让当前仓库走自定义 provider，优先使用项目级配置：

```json
{
  "llmProvider": {
    "baseUrl": "https://your-provider.example/v1",
    "apiKey": "your-provider-api-key"
  }
}
```

### 配置说明
- `baseUrl`：你的自定义 LLM provider 基础地址
- `apiKey`：访问该 provider 使用的 API key
- 当前实现按“Anthropic-compatible API”接入，也就是你的 provider 需要兼容 Anthropic SDK 的请求格式

### 一个完整的本地启动流程
1. 安装依赖：

```bash
bun install
```

2. 在仓库根目录创建 `.claude/settings.json`：

```bash
mkdir -p .claude
cat > .claude/settings.json <<'EOF'
{
  "llmProvider": {
    "baseUrl": "https://your-provider.example/v1",
    "apiKey": "your-provider-api-key"
  }
}
EOF
```

3. 启动 CLI：

```bash
bun run start
```

或直接运行主入口：

```bash
bun run main.tsx
```

### 从源码启动 CLI
如果你是直接在这个源码仓库里运行，而不是使用已安装的二进制，可以按下面的顺序执行：

1. 克隆仓库并进入目录

```bash
git clone <your-fork-or-repo-url>
cd claude-code
```

2. 安装依赖

```bash
bun install
```

3. 准备 provider 配置

```bash
mkdir -p .claude
cat > .claude/settings.json <<'EOF'
{
  "llmProvider": {
    "baseUrl": "https://your-provider.example/v1",
    "apiKey": "your-provider-api-key"
  }
}
EOF
```

4. 以源码方式启动 CLI

```bash
bun run start
```

如果你想直接对应主入口调试，也可以执行：

```bash
bun run main.tsx
```

如果你希望边改代码边观察启动行为，可以执行：

```bash
bun run dev
```

### 源码启动和已安装 CLI 的区别
- `bun run start` / `bun run main.tsx`：直接运行当前仓库源码
- 已安装 CLI：运行的是你系统里安装好的版本，不会自动读取当前仓库里的代码改动
- 当你修改了源码后，需要重新执行 `bun run start` 或 `bun run dev` 才能看到效果

### 启动后的行为
- 配置了 `llmProvider` 后，CLI 会优先使用这个 provider 发起请求
- 原始 Anthropic `/login` / `claude auth login` 流程会被禁用
- 如果启动后看到 `Check settings.json llmProvider`，说明当前 provider 配置缺失或不可用

### 常见建议
- 想给所有仓库统一配置：写到 `~/.claude/settings.json`
- 想只给当前仓库配置：写到 `<repo>/.claude/settings.json`
- 想恢复 Anthropic 原始登录流程：删除 `llmProvider` 配置后再启动 CLI
- 改完配置后，重新执行 `bun run start` 即可让新配置生效

## Runtime startup path

如果你想真正看懂“代码是怎么跑起来的”，建议按下面这条链路读：

1. `entrypoints/cli.tsx` — CLI bootstrap 和 fast path 分流
2. `main.tsx` — 主 CLI 入口、命令注册、运行模式调度
3. `entrypoints/init.ts` — 初始化配置、环境、网络、遥测等启动准备
4. `setup.ts` — cwd、hooks、worktree、session、watcher 等运行时 wiring

这条链路基本对应“用户执行命令后，代码会先经过哪些层”。

## Trace the runtime in 10 minutes

按顺序完成下面这组动作：

1. 打开 `package.json`，确认 `start`、`dev`、`typecheck`、`test` 脚本
2. 打开 `entrypoints/cli.tsx`，看哪些参数会走 fast path，哪些会继续进入完整 CLI
3. 打开 `main.tsx`，确认主入口如何加载命令、工具、技能和不同运行模式
4. 打开 `entrypoints/init.ts`，确认初始化阶段处理了哪些配置、环境和网络准备
5. 打开 `setup.ts`，确认 session、cwd、hooks、worktree 等运行时 setup 在哪里完成
6. 回到 `commands.ts`、`tools.ts` / `Tool.ts`，理解命令与工具是如何挂接到主流程中的

完成这 6 步后，你应该已经能回答：
- 仓库如何启动
- 启动时哪些逻辑最先执行
- 普通 CLI 路径和特殊模式从哪里分叉
- 如果要改命令、工具、MCP，应该先去哪些文件

## Repository map

### Core entrypoints
- `main.tsx` — 主 CLI 入口，负责启动初始化、配置加载、命令注册和运行模式切换
- `commands.ts` — 命令聚合入口
- `tools.ts` / `Tool.ts` — 工具注册与工具接口
- `entrypoints/cli.tsx` — CLI bootstrap 与部分快速路径
- `entrypoints/mcp.ts` — MCP server 入口

### Major directories
- `commands/` — 用户可见命令实现
- `tools/` — 内置工具实现，如 Bash / Read / Edit / Agent / Task 等
- `services/` — MCP、LSP、API、analytics、oauth、plugins 等服务层
- `bridge/` — bridge / remote-control 相关逻辑
- `server/` — 会话服务与远程连接能力
- `skills/` — bundled skills 与动态技能加载
- `hooks/` — hook 相关逻辑
- `state/` — 应用状态管理
- `types/` — 共享类型定义
- `utils/` — 通用基础设施与辅助函数

## Reading guide

如果你要：
- 看 CLI 启动流程：先读 `entrypoints/cli.tsx` → `main.tsx` → `entrypoints/init.ts` → `setup.ts`
- 看命令体系：先读 `commands.ts` 和 `commands/`
- 看工具体系：先读 `Tool.ts`、`tools.ts` 和 `tools/`
- 看 MCP：先读 `entrypoints/mcp.ts` 和 `services/mcp/`
- 看插件与技能：先读 `utils/plugins/`、`plugins/`、`skills/`
- 看 remote / bridge：先读 `bridge/`、`server/`、`remote/`

### Common contributor goals
- 想确认仓库是否可运行：先执行 `bun install`、`bun run start`
- 想理解启动逻辑：按上面的 runtime startup path 顺序读文件
- 想理解命令是如何接入的：从 `commands.ts` 跳到对应 `commands/*`
- 想理解工具是如何接入的：从 `Tool.ts`、`tools.ts` 再进入 `tools/*`
- 想理解 MCP 的入口和边界：从 `entrypoints/mcp.ts` 进入 `services/mcp/`

## Verification

完成本轮阅读后，至少应确认以下几点：
- 能用 `bun run start` 或 `bun run main.tsx` 启动仓库
- 能把 `package.json` 里的脚本和实际入口文件对应起来
- 能说清楚 `entrypoints/cli.tsx`、`main.tsx`、`entrypoints/init.ts`、`setup.ts` 各自负责什么
- 能指出命令系统、工具系统、MCP 入口分别从哪里进入

## Current documentation
- [Architecture overview](docs/architecture-overview.md)
- [Contributor backlog](docs/backlog.md)
- [First issues](docs/first-issues.md)

## Notes
- 当前仓库的代码面较广，建议先从入口文件和聚合文件建立整体认识，再深入单个子系统。
- backlog 文档整理的是跨模块、值得持续跟踪的事项，不是对源码中所有 TODO 的逐条搬运。
