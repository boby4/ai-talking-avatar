# AI Talking Avatar

AI 对话数字人助手 — 一个可以和用户对话的 AI 动画角色项目。用户输入问题，AI 返回回答后，角色以"张嘴说话"的动画形式互动，对话内容自动保存。

> 🌐 在线体验：**[https://ai-talking-avatar-alpha.vercel.app](https://ai-talking-avatar-alpha.vercel.app)**

## 功能特性

- 🎭 **2D 动画角色** — 纯 CSS 实现，五种状态（待机 / 聆听 / 思考 / 说话 / 异常）
- 💬 **AI 对话** — 兼容 OpenAI Chat Completions 格式，默认接入 DeepSeek API
- 🔊 **语音合成** — 浏览器原生 SpeechSynthesis 朗读 AI 回复
- 👄 **嘴巴动画** — 说话时角色嘴巴自动开合
- 💾 **本地存储** — 对话记录自动保存到 localStorage
- 📤 **导出功能** — 支持导出 txt / md 及复制全部对话
- 🎨 **科技风 UI** — 深色背景 + 霓虹边框 + 玻璃拟态
- 🚀 **一键部署 Vercel** — Serverless Function 保护 API Key

## 技术栈

| 类别 | 方案 |
|---|---|
| 前端框架 | Vue 3 + TypeScript |
| 构建工具 | Vite |
| 状态管理 | Pinia |
| 路由 | Vue Router |
| CSS | TailwindCSS |
| UI 库 | Element Plus |
| 语音 | 浏览器 SpeechSynthesis |
| AI 接口 | OpenAI 兼容格式（默认 DeepSeek） |
| 部署 | Vercel Serverless Function |

## 项目是怎么生成的

这个项目是 **完全由 AI（Trae IDE）根据两份规范文档自动生成的**，整个过程中所有代码由 AI 编写，没有手工编码。

### 生成流程

1. **编写需求文档** [`AI_Talking_Avatar_项目需求文档.md`](../AI_Talking_Avatar_项目需求文档.md) — 定义项目目标、页面结构、组件设计、数据流、交互流程
2. **编写 Skill 开发规范** [`AI_Talking_Avatar_开发Skill.md`](../AI_Talking_Avatar_开发Skill.md) — 定义开发原则、技术选型、目录结构、状态流转规则、API 接口规范
3. **AI 按 7 步生成全部代码：**

| 步骤 | 内容 |
|---|---|
| Step 1 | 项目脚手架 — package.json / vite.config.ts / tsconfig / tailwind / vercel 等配置文件 |
| Step 2 | 类型定义 + localStorage 工具 — types/index.ts / utils/storage.ts |
| Step 3 | Pinia Store — stores/chat.ts（消息管理）/ stores/avatar.ts（角色状态 + 嘴巴动画） |
| Step 4 | TTS 语音工具 — utils/tts.ts（封装 SpeechSynthesis） |
| Step 5 | UI 组件层 — AvatarModel / ChatPanel / InputBox / MessageItem / Home 共 5 个组件 |
| Step 6 | Vercel Serverless API — api/chat.ts（前端零 API Key 暴露） |
| Step 7 | 导出功能 + 收尾 — utils/exportChat.ts + 清空 / 导出 / 复制按钮接入 |

4. **AI 自动安装依赖 → 类型检查 → 构建验证** — `vue-tsc` 零错误，`vite build` 成功

### 核心理念

- 先做 MVP，不过度设计
- API Key 绝不进入前端代码
- 代码完整、可直接运行、TypeScript 零报错

## 本地运行

```bash
git clone <your-repo-url>
cd ai-talking-avatar
npm install
```

创建 `.env` 文件（参考 `.env.example`）：

```env
AI_API_KEY=sk-xxxxxxxxxxxxxxxx
AI_BASE_URL=https://api.deepseek.com
AI_MODEL=deepseek-chat
```

```bash
npm run dev
```

访问 http://localhost:3000

> 本地开发时，Vite 插件会自动拦截 `/api/chat` 请求，转发到 AI 服务，无需额外安装 Vercel CLI。

## 项目结构

```
ai-talking-avatar
├── api
│   └── chat.ts              # Vercel Serverless Function
├── src
│   ├── types
│   │   └── index.ts         # ChatMessage / AvatarStatus 类型定义
│   ├── stores
│   │   ├── chat.ts          # 消息 Store（Pinia）
│   │   └── avatar.ts        # 角色状态 Store（Pinia）
│   ├── utils
│   │   ├── storage.ts       # localStorage 封装
│   │   ├── tts.ts           # 语音合成封装
│   │   └── exportChat.ts    # 导出 txt / md / 复制
│   ├── components
│   │   ├── AvatarModel.vue  # 2D 动画角色
│   │   ├── ChatPanel.vue    # 聊天消息列表
│   │   ├── InputBox.vue     # 输入框 + 发送按钮
│   │   └── MessageItem.vue  # 单条消息展示
│   ├── views
│   │   └── Home.vue         # 主页面
│   ├── router
│   │   └── index.ts         # 路由
│   ├── App.vue
│   ├── main.ts
│   └── style.css            # 全局样式
├── .env.example
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── vercel.json
└── index.html
```

## 部署到 Vercel

```bash
npm i -g vercel
vercel
```

在 Vercel 控制台设置环境变量：

- `AI_API_KEY`
- `AI_BASE_URL`（默认 `https://api.deepseek.com`）
- `AI_MODEL`（默认 `deepseek-chat`）

`vercel.json` 已配置好 SPA rewrite 规则和 Serverless Function 路由，无需额外修改。

## 核心数据流

```
用户输入 → addMessage(user) → status=thinking
→ POST /api/chat → AI 返回 → addMessage(assistant)
→ status=speaking → TTS 播放 → 嘴巴开合(120-180ms)
→ TTS 结束 → 嘴巴停止 → status=idle
```
