# AI Talking Avatar 项目需求文档

## 1. 项目名称

AI Talking Avatar

中文名：

AI 对话数字人助手

---

## 2. 项目定位

这是一个可以和用户对话的 AI 动画角色项目。

用户可以向角色提问，AI 返回回答后，角色会以“张嘴说话”的动画形式进行互动，同时将完整互动内容以文本形式保存下来。

项目适合用于：

- AI 前端作品集
- 个人 AI 助手
- 面试展示项目
- Vercel 在线 Demo
- 后续升级 Live2D / 3D 数字人

---

## 3. 核心目标

第一版不要做复杂 3D，不要做复杂后端。

MVP 目标：

1. 页面展示一个 2D 动画角色
2. 用户可以输入问题
3. 调用 AI 接口返回回答
4. 使用浏览器 SpeechSynthesis 播放语音
5. 角色在说话时嘴巴开合
6. 聊天内容实时展示
7. 聊天内容保存到 localStorage
8. 支持导出 txt / md 对话记录
9. 支持部署到 Vercel

---

## 4. 技术栈

前端：

- Vue 3
- Vite
- TypeScript
- Pinia
- Vue Router
- TailwindCSS
- Element Plus

语音：

- 浏览器 SpeechSynthesis

AI 接口：

- Vercel Serverless Function
- 兼容 OpenAI API 格式
- 默认 DeepSeek API

部署：

- Vercel

---

## 5. 页面结构

### 5.1 首页 Home

页面采用左右结构：

左侧：

- AI 动画角色
- 当前状态文字
- 简单的角色介绍

右侧：

- 聊天记录面板
- 输入框
- 发送按钮
- 导出按钮
- 清空按钮

底部或顶部：

- 当前模型名称
- 语音开关
- 清空记录
- 导出记录

---

## 6. 角色状态设计

角色状态包括：

```ts
type AvatarStatus = 'idle' | 'thinking' | 'speaking' | 'listening' | 'error'
```

状态说明：

| 状态 | 说明 |
|---|---|
| idle | 默认待机 |
| listening | 等待用户输入 |
| thinking | AI 正在生成回答 |
| speaking | 正在播放语音，嘴巴开合 |
| error | 接口异常或播放失败 |

---

## 7. 交互流程

完整流程：

```txt
用户输入问题
    ↓
点击发送
    ↓
保存用户消息到 Pinia + localStorage
    ↓
角色状态变为 thinking
    ↓
请求 /api/chat
    ↓
AI 返回回答
    ↓
保存 AI 回答到 Pinia + localStorage
    ↓
调用 SpeechSynthesis 播放回答
    ↓
角色状态变为 speaking
    ↓
嘴巴开始开合动画
    ↓
语音播放完成
    ↓
停止嘴巴动画
    ↓
角色回到 idle / listening
```

---

## 8. 数据结构

### 8.1 ChatMessage

```ts
export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: number
}
```

### 8.2 AvatarState

```ts
export interface AvatarState {
  status: 'idle' | 'thinking' | 'speaking' | 'listening' | 'error'
  mouthOpen: boolean
}
```

### 8.3 ChatStore

```ts
export interface ChatState {
  messages: ChatMessage[]
  loading: boolean
}
```

---

## 9. 项目目录结构

```bash
ai-talking-avatar
├─ api
│  └─ chat.ts
├─ public
├─ src
│  ├─ assets
│  │  └─ avatar
│  ├─ components
│  │  ├─ AvatarModel.vue
│  │  ├─ ChatPanel.vue
│  │  ├─ InputBox.vue
│  │  └─ MessageItem.vue
│  ├─ stores
│  │  ├─ avatar.ts
│  │  └─ chat.ts
│  ├─ utils
│  │  ├─ exportChat.ts
│  │  ├─ storage.ts
│  │  └─ tts.ts
│  ├─ views
│  │  └─ Home.vue
│  ├─ App.vue
│  ├─ main.ts
│  └─ style.css
├─ .env.example
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
└─ vercel.json
```

---

## 10. 组件设计

### 10.1 AvatarModel.vue

职责：

- 展示 2D 动画角色
- 根据状态改变表情
- speaking 状态时嘴巴开合
- thinking 状态时展示思考动画
- error 状态时展示异常表情

第一版角色可以用纯 CSS + div + SVG 实现，不依赖外部图片。

建议角色结构：

```txt
avatar-wrapper
├─ head
├─ eyes
├─ mouth
├─ body
└─ status-bubble
```

嘴巴动画：

- mouthOpen = false：闭嘴
- mouthOpen = true：张嘴

### 10.2 ChatPanel.vue

职责：

- 展示消息列表
- 自动滚动到底部
- 区分 user / assistant 消息
- 展示消息时间

### 10.3 MessageItem.vue

职责：

- 单条消息展示
- 用户消息靠右
- AI 消息靠左
- 支持复制单条消息

### 10.4 InputBox.vue

职责：

- 输入问题
- Enter 发送
- Shift + Enter 换行
- loading 时禁用发送按钮

---

## 11. Store 设计

### 11.1 stores/chat.ts

功能：

- messages
- loading
- addMessage
- setLoading
- clearMessages
- loadFromStorage
- saveToStorage

### 11.2 stores/avatar.ts

功能：

- status
- mouthOpen
- setStatus
- startMouthAnimation
- stopMouthAnimation

---

## 12. 工具函数

### 12.1 utils/storage.ts

封装 localStorage：

- getStorage
- setStorage
- removeStorage

key：

```txt
ai_talking_avatar_messages
```

### 12.2 utils/tts.ts

功能：

- speakText
- stopSpeak
- isSpeechSupported

第一版使用：

```ts
SpeechSynthesisUtterance
window.speechSynthesis
```

要求：

- 语音开始时触发 onStart
- 语音结束时触发 onEnd
- 语音异常时触发 onError

### 12.3 utils/exportChat.ts

功能：

- exportToTxt(messages)
- exportToMarkdown(messages)
- copyAllMessages(messages)

导出格式：

```md
# AI 对话记录

导出时间：2026-05-09

## 用户

你好

## AI

你好，我是你的 AI 助手。
```

---

## 13. API 设计

### POST /api/chat

请求：

```json
{
  "messages": [
    {
      "role": "user",
      "content": "帮我解释 Vue3 响应式"
    }
  ]
}
```

返回：

```json
{
  "success": true,
  "data": {
    "content": "Vue3 响应式主要基于 Proxy 实现..."
  }
}
```

异常返回：

```json
{
  "success": false,
  "message": "AI request failed"
}
```

---

## 14. Vercel Serverless Function 要求

文件：

```txt
api/chat.ts
```

要求：

1. 不要在前端暴露 AI_API_KEY
2. 从 process.env 读取配置
3. 兼容 OpenAI Chat Completions 格式
4. 支持 DeepSeek API
5. 返回给前端统一 JSON
6. 做基础错误处理

环境变量：

```env
AI_API_KEY=your_api_key
AI_BASE_URL=https://api.deepseek.com
AI_MODEL=deepseek-chat
```

---

## 15. AI 请求 Prompt

系统提示词：

```txt
你是一个友好、耐心、表达清晰的 AI 数字人助手。
请用中文回答用户问题。
回答要适合被语音朗读，避免太长的段落。
如果涉及代码，请尽量分步骤说明。
```

---

## 16. UI 风格要求

整体风格：

- 科技感
- 深色背景
- 霓虹边框
- 玻璃拟态卡片
- 动画柔和
- 适合录屏展示

建议布局：

```txt
全屏背景
左侧 45%：数字人
右侧 55%：聊天面板
底部：输入区域
```

移动端：

- 上方显示角色
- 下方显示聊天记录和输入框

---

## 17. 核心动效

必须实现：

1. 角色待机轻微上下浮动
2. thinking 状态显示省略号动画
3. speaking 状态嘴巴开合
4. AI 回复出现打字机或淡入效果
5. 消息列表平滑滚动

---

## 18. 导出功能

支持：

### 18.1 导出 TXT

文件名：

```txt
ai-chat-record.txt
```

### 18.2 导出 Markdown

文件名：

```txt
ai-chat-record.md
```

### 18.3 复制全部

复制完整聊天内容到剪贴板。

---

## 19. Vercel 配置

### vercel.json

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "/api/$1"
    },
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 20. .env.example

```env
AI_API_KEY=your_api_key
AI_BASE_URL=https://api.deepseek.com
AI_MODEL=deepseek-chat
```

---

## 21. package.json 要求

必须包含：

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc --noEmit && vite build",
    "preview": "vite preview"
  }
}
```

依赖建议：

```txt
@vitejs/plugin-vue
vite
vue
typescript
vue-tsc
pinia
vue-router
element-plus
tailwindcss
postcss
autoprefixer
```

---

## 22. 第一版不做的事情

为了节省开发成本，第一版不要做：

- 登录
- 数据库
- 支付
- 用户系统
- 真实 3D 模型
- Live2D SDK
- 语音识别
- 流式语音口型同步
- 复杂知识库
- 多角色市场

---

## 23. 后续升级方向

第二阶段可以增加：

1. Live2D 模型
2. VRM 3D 模型
3. 语音输入
4. OpenAI / Edge TTS / 火山 TTS
5. 流式回复
6. 字幕同步
7. 角色换装
8. 多角色人格
9. 对话记录云端同步
10. 分享链接

---

## 24. AI 开发要求

请 AI 直接生成完整项目代码，确保：

1. 可以 npm install
2. 可以 npm run dev
3. 可以 npm run build
4. 可以部署 Vercel
5. 没有 TypeScript 报错
6. 没有前端暴露 API Key
7. localStorage 能正常保存记录
8. TTS 播放时嘴巴动画同步
9. 导出 txt / md 可用
10. UI 有完整样式，不要只给骨架

---

## 25. 给 AI 的项目生成提示词

```txt
请帮我生成一个 Vue3 + Vite + TypeScript 项目，项目名叫 AI Talking Avatar。

项目目标：
实现一个可以对话的 AI 动画角色。用户可以向角色提问，AI 返回回答后，角色会张嘴说话，并且把完整互动内容以文本形式保存下来。

技术要求：
1. 使用 Vue3 + Vite + TypeScript
2. 使用 Pinia 管理聊天记录和角色状态
3. 使用 Vue Router
4. 使用 Element Plus 或 TailwindCSS 完成页面样式
5. 使用 Vercel Serverless Function 实现 /api/chat，前端不要暴露 AI Key
6. AI 接口兼容 DeepSeek/OpenAI Chat Completions 格式
7. 使用浏览器 SpeechSynthesis 实现文字转语音
8. 角色说话时嘴巴需要有开合动画
9. 聊天记录保存到 localStorage
10. 支持导出 txt 和 md 对话记录
11. 支持复制全部对话
12. 支持清空聊天记录
13. 支持 loading、thinking、speaking、error 状态
14. 页面 UI 要完整，不要只给简陋 demo
15. 项目需要可以部署到 Vercel

页面要求：
1. 左侧展示动画角色
2. 右侧展示聊天记录
3. 底部有输入框和发送按钮
4. 角色状态包括 idle、thinking、speaking、listening、error
5. 整体 UI 要有科技感、玻璃拟态、霓虹边框
6. 移动端需要适配

请直接输出完整项目代码，包括：
- package.json
- vite.config.ts
- vercel.json
- .env.example
- src/main.ts
- src/App.vue
- src/style.css
- src/views/Home.vue
- src/components/AvatarModel.vue
- src/components/ChatPanel.vue
- src/components/MessageItem.vue
- src/components/InputBox.vue
- src/stores/chat.ts
- src/stores/avatar.ts
- src/utils/tts.ts
- src/utils/storage.ts
- src/utils/exportChat.ts
- api/chat.ts

请保证代码可以直接 npm install、npm run dev、npm run build。
```
