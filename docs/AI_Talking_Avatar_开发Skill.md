# AI Talking Avatar 开发 Skill

## Skill 名称

ai-talking-avatar-vue-vercel-skill

## 目标

使用 Vue3 + Vite + TypeScript + Vercel Serverless Function 开发一个 AI 对话数字人项目。

项目要求：

- 用户可以向 AI 角色提问
- AI 返回文本回答
- 浏览器 TTS 播放回答
- 角色说话时嘴巴开合
- 聊天内容保存到 localStorage
- 支持导出 txt / md
- 可以部署到 Vercel

---

## 一、开发原则

### 1. 先做 MVP，不要过度设计

第一版只做：

- 2D CSS/SVG 角色
- AI 文本对话
- 浏览器 TTS
- 嘴巴开合动画
- 本地聊天记录
- 导出记录
- Vercel 部署

不要做：

- 登录
- 数据库
- 支付
- Live2D
- 3D VRM
- WebSocket
- 复杂权限
- 多租户
- 复杂后端

---

### 2. 优先生成完整可运行代码

每次输出代码时，优先保证：

1. 文件路径清晰
2. 代码完整
3. 可以直接复制
4. TypeScript 不报错
5. npm run build 可通过
6. 不要只输出片段
7. 不要省略关键文件

---

### 3. 不要反复解释概念

除非用户明确要求解释，否则直接改代码、补文件、修错误。

错误处理优先级：

1. 找到具体报错文件
2. 找到具体行
3. 给出原因
4. 给出可替换代码
5. 说明如何验证

---

## 二、省 Token 开发策略

### 1. 默认不要全量重写

除非用户要求“完整代码”，否则只输出：

- 需要修改的文件
- 需要新增的文件
- 修改原因
- 验证方式

### 2. 用户要求完整代码时

只输出相关文件完整代码，不要把整个项目全部重复一遍。

例如用户说：

```txt
AvatarModel.vue 嘴巴动画不生效
```

只输出：

```txt
src/components/AvatarModel.vue
src/stores/avatar.ts
```

不要输出 package.json、main.ts 等无关内容。

### 3. 大文件输出规则

如果单文件超过 300 行：

- 先给结构说明
- 再输出关键完整文件
- 其他文件只说明差异
- 用户要求再补全

### 4. 避免无效寒暄

不要输出：

```txt
当然可以
下面是
希望对你有帮助
如果你还需要
```

直接进入结果。

---

## 三、项目固定技术选型

必须使用：

```txt
Vue 3
Vite
TypeScript
Pinia
Vue Router
Vercel Serverless Function
SpeechSynthesis
localStorage
```

样式优先：

```txt
TailwindCSS
```

如果需要组件库：

```txt
Element Plus
```

AI 接口：

```txt
OpenAI Chat Completions 兼容格式
默认 DeepSeek
```

---

## 四、固定目录结构

开发时优先保持以下目录：

```bash
ai-talking-avatar
├─ api
│  └─ chat.ts
├─ public
├─ src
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
├─ vite.config.ts
└─ vercel.json
```

不要随意新增复杂目录。

---

## 五、核心类型定义

优先使用以下类型：

```ts
export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  createdAt: number
}

export type AvatarStatus = 'idle' | 'thinking' | 'speaking' | 'listening' | 'error'

export interface AvatarState {
  status: AvatarStatus
  mouthOpen: boolean
}
```

---

## 六、状态流转规则

必须遵守：

```txt
用户发送消息
→ avatar.status = thinking
→ 请求 /api/chat
→ 收到 AI 回复
→ 保存 assistant 消息
→ avatar.status = speaking
→ TTS 开始
→ 嘴巴动画开始
→ TTS 结束
→ 嘴巴动画停止
→ avatar.status = idle
```

异常时：

```txt
avatar.status = error
保存错误提示
停止 TTS
停止嘴巴动画
```

---

## 七、TTS 规则

第一版必须使用浏览器原生：

```ts
SpeechSynthesisUtterance
window.speechSynthesis
```

必须封装在：

```txt
src/utils/tts.ts
```

必须支持：

- onStart
- onEnd
- onError
- stopSpeak
- isSpeechSupported

不要在组件里直接散落 speechSynthesis 逻辑。

---

## 八、嘴巴动画规则

第一版不做复杂音频分析。

采用状态驱动：

```txt
speaking 状态下，每 120ms - 180ms 切换 mouthOpen
```

停止时：

```txt
mouthOpen = false
clearInterval(timer)
```

动画逻辑优先放在：

```txt
src/stores/avatar.ts
```

---

## 九、聊天记录规则

聊天记录必须保存到：

```txt
localStorage
```

固定 key：

```txt
ai_talking_avatar_messages
```

必须在页面初始化时恢复记录。

必须提供：

- 添加消息
- 清空消息
- 保存消息
- 读取消息

---

## 十、导出规则

必须支持：

```txt
导出 txt
导出 md
复制全部
```

文件：

```txt
src/utils/exportChat.ts
```

导出格式：

```md
# AI 对话记录

导出时间：YYYY-MM-DD HH:mm:ss

## 用户

用户内容

## AI

AI 内容
```

---

## 十一、API 规则

接口文件：

```txt
api/chat.ts
```

请求方法：

```txt
POST
```

请求体：

```json
{
  "messages": []
}
```

返回格式：

```json
{
  "success": true,
  "data": {
    "content": "AI 回复内容"
  }
}
```

错误格式：

```json
{
  "success": false,
  "message": "错误信息"
}
```

---

## 十二、环境变量规则

必须使用：

```env
AI_API_KEY=
AI_BASE_URL=https://api.deepseek.com
AI_MODEL=deepseek-chat
```

不要在前端使用：

```txt
VITE_AI_API_KEY
```

不要把 API Key 写进 src 目录。

---

## 十三、AI 接口实现规则

调用格式兼容 OpenAI：

```ts
POST ${AI_BASE_URL}/v1/chat/completions
```

请求体：

```json
{
  "model": "deepseek-chat",
  "messages": [
    {
      "role": "system",
      "content": "你是一个友好的 AI 数字人助手..."
    },
    {
      "role": "user",
      "content": "你好"
    }
  ],
  "temperature": 0.7
}
```

注意：

如果 AI_BASE_URL 已经包含 `/v1`，不要重复拼接 `/v1`。

需要做兼容处理：

```ts
const baseUrl = AI_BASE_URL.replace(/\/$/, '')
const endpoint = baseUrl.endsWith('/v1')
  ? `${baseUrl}/chat/completions`
  : `${baseUrl}/v1/chat/completions`
```

---

## 十四、UI 设计规则

整体风格：

```txt
深色科技感
玻璃拟态
霓虹边框
柔和阴影
适合展示
```

布局：

```txt
桌面端：
左侧数字人，右侧聊天框

移动端：
上方数字人，下方聊天框
```

必须有：

- loading 状态
- error 状态
- 空记录状态
- 按钮 hover 效果
- 消息自动滚动到底部

---

## 十五、组件职责边界

### AvatarModel.vue

只负责：

- 显示角色
- 显示嘴巴状态
- 显示状态文案

不要在这里请求 AI。

### ChatPanel.vue

只负责：

- 渲染消息列表
- 滚动到底部
- 展示 MessageItem

不要在这里写 TTS。

### InputBox.vue

只负责：

- 输入框
- 发送事件
- 快捷键

不要在这里直接请求 AI。

### Home.vue

负责：

- 编排页面
- 调用 chat store
- 调用 avatar store
- 调用 TTS

### api/chat.ts

只负责：

- 接收 messages
- 请求 AI
- 返回统一结果

---

## 十六、代码质量要求

必须：

- 使用 TypeScript 类型
- 函数命名清晰
- 避免 any
- 做 try/catch
- 做空输入校验
- 做 loading 防重复提交
- 做 localStorage JSON parse 保护
- 做 speechSynthesis 支持检测

不要：

- 把所有逻辑写在 App.vue
- 把 API Key 写在前端
- 把样式全写行内
- 把组件职责混在一起
- 用 setInterval 不清理
- 让 TTS 和嘴巴动画状态失控

---

## 十七、常见问题修复策略

### 1. 嘴巴一直动

检查：

- TTS onEnd 是否调用 stopMouthAnimation
- onError 是否调用 stopMouthAnimation
- 组件卸载是否清理 interval

### 2. 语音不播放

检查：

- 浏览器是否支持 speechSynthesis
- 是否由用户点击触发
- text 是否为空
- 是否被浏览器策略拦截

### 3. Vercel 接口 500

检查：

- AI_API_KEY 是否配置
- AI_BASE_URL 是否正确
- 是否重复拼接 /v1
- 服务端 fetch 是否捕获错误

### 4. 本地可以，Vercel 不行

检查：

- 环境变量是否在 Vercel 设置
- vercel.json outputDirectory 是否为 dist
- api/chat.ts 是否在项目根目录 api 下

### 5. 刷新后记录丢失

检查：

- 是否初始化 loadFromStorage
- localStorage key 是否一致
- clearMessages 是否被误调用

---

## 十八、默认开发步骤

按照这个顺序开发：

1. 创建 Vue3 + Vite 项目
2. 配置 TypeScript
3. 配置 Pinia
4. 创建基础布局
5. 创建 AvatarModel
6. 创建 ChatPanel
7. 创建 InputBox
8. 实现 localStorage
9. 实现导出 txt / md
10. 实现 TTS
11. 实现嘴巴动画
12. 实现 api/chat.ts
13. 联调 AI 接口
14. 配置 Vercel
15. npm run build 验证

---

## 十九、每次修改后的验证命令

修改后必须建议用户运行：

```bash
npm run build
```

本地开发：

```bash
npm run dev
```

如果类型报错：

```bash
npx vue-tsc --noEmit
```

---

## 二十、输出格式约束

当用户要求“生成项目”时：

输出完整文件，按照文件路径分块：

```txt
// package.json
代码

// src/main.ts
代码
```

当用户要求“修复问题”时：

输出：

```txt
问题原因
修改文件
完整替换代码
验证命令
```

当用户要求“优化”时：

输出：

```txt
优化点
涉及文件
修改后的完整代码
```

不要输出无关大段背景知识。

---

## 二十一、默认系统提示词

AI 数字人助手使用以下 system prompt：

```txt
你是一个友好、耐心、表达清晰的 AI 数字人助手。
请使用中文回答。
回答要适合语音朗读，不要使用过长段落。
如果用户问技术问题，请分步骤说明。
如果涉及代码，请先给核心思路，再给代码。
```

---

## 二十二、最终交付标准

项目完成后必须满足：

- npm install 成功
- npm run dev 成功
- npm run build 成功
- 页面能正常打开
- 能发送问题
- AI 能返回回答
- TTS 能播放回答
- 说话时嘴巴会动
- 聊天记录刷新后还存在
- 能导出 txt
- 能导出 md
- 能复制全部聊天内容
- 能部署 Vercel
