<script setup lang="ts">
import { onMounted } from 'vue'
import { useChatStore } from '@/stores/chat'
import { useAvatarStore } from '@/stores/avatar'
import { speakText, stopSpeak } from '@/utils/tts'
import { exportToTxt, exportToMarkdown, copyAllMessages } from '@/utils/exportChat'
import AvatarModel from '@/components/AvatarModel.vue'
import ChatPanel from '@/components/ChatPanel.vue'
import InputBox from '@/components/InputBox.vue'

const chat = useChatStore()
const avatar = useAvatarStore()

onMounted(() => {
  chat.loadFromStorage()
})

async function handleSend(text: string): Promise<void> {
  chat.addMessage('user', text)
  chat.setLoading(true)
  avatar.setStatus('thinking')

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: chat.messages.map(m => ({
          role: m.role,
          content: m.content
        }))
      })
    })

    const json = await response.json()

    if (!json.success) {
      throw new Error(json.message || '请求失败')
    }

    const aiContent = json.data.content
    chat.addMessage('assistant', aiContent)

    avatar.setStatus('speaking')
    speakText(aiContent, {
      onStart: () => {
        avatar.setStatus('speaking')
        avatar.startMouthAnimation()
      },
      onEnd: () => {
        avatar.stopMouthAnimation()
        avatar.setStatus('idle')
      },
      onError: () => {
        avatar.stopMouthAnimation()
        avatar.setStatus('error')
      }
    })
  } catch {
    chat.addMessage('assistant', '抱歉，请求失败了，请稍后重试。')
    avatar.stopMouthAnimation()
    avatar.setStatus('error')
  } finally {
    chat.setLoading(false)
  }
}

function handleClear(): void {
  chat.clearMessages()
  avatar.setStatus('idle')
}

function handleStop(): void {
  stopSpeak()
  avatar.stopMouthAnimation()
  avatar.setStatus('idle')
}

function handleExportTxt(): void {
  exportToTxt(chat.messages)
}

function handleExportMd(): void {
  exportToMarkdown(chat.messages)
}

function handleCopy(): void {
  copyAllMessages(chat.messages)
}
</script>

<template>
  <div class="home-layout">

    <header class="top-bar glass-card">
      <h1 class="app-title neon-text">AI Talking Avatar</h1>
      <div class="top-actions">
        <button class="action-btn" @click="handleCopy">📋 复制</button>
        <button class="action-btn" @click="handleExportTxt">📄 TXT</button>
        <button class="action-btn" @click="handleExportMd">📝 MD</button>
        <button class="action-btn" @click="handleClear">🗑 清空</button>
        <button class="action-btn" @click="handleStop">🛑 停止</button>
      </div>
    </header>

    <main class="main-content">

      <aside class="avatar-panel glass-card">
        <AvatarModel />
        <div class="avatar-subtitle">AI 数字人助手</div>
      </aside>

      <section class="chat-section glass-card">
        <ChatPanel />

        <footer class="bottom-bar">
          <InputBox @send="handleSend" />
        </footer>
      </section>

    </main>
  </div>
</template>

<style scoped>
.home-layout {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px;
  gap: 12px;
}

.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  flex-shrink: 0;
}

.app-title {
  font-size: 18px;
  font-weight: 700;
}

.top-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  background: rgba(15, 15, 40, 0.6);
  border: 1px solid rgba(0, 240, 255, 0.2);
  color: rgba(255, 255, 255, 0.6);
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  border-color: rgba(0, 240, 255, 0.4);
  color: #00f0ff;
}

.main-content {
  flex: 1;
  display: flex;
  gap: 12px;
  min-height: 0;
}

.avatar-panel {
  width: 40%;
  min-width: 280px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.avatar-subtitle {
  margin-top: 8px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.35);
}

.chat-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
}

.chat-section > :first-child {
  flex: 1;
  min-height: 0;
}

.bottom-bar {
  flex-shrink: 0;
}
</style>
