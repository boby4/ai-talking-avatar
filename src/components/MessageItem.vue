<script setup lang="ts">
import type { ChatMessage } from '@/types'

const props = defineProps<{
  message: ChatMessage
}>()

const isUser = props.message.role === 'user'

function formatTime(timestamp: number): string {
  const d = new Date(timestamp)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

function copyContent(): void {
  navigator.clipboard.writeText(props.message.content).catch(() => {})
}
</script>

<template>
  <div class="message-item" :class="{ user: isUser, assistant: !isUser }">
    <div class="message-bubble" :class="{ 'user-bubble': isUser, 'assistant-bubble': !isUser }">
      <div class="message-role">{{ isUser ? '你' : 'AI' }}</div>
      <div class="message-content">{{ message.content }}</div>
      <div class="message-footer">
        <span class="message-time">{{ formatTime(message.createdAt) }}</span>
        <button class="copy-btn" @click="copyContent" title="复制">📋</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.message-item {
  display: flex;
  padding: 4px 16px;
  animation: msgFadeIn 0.3s ease-out;
}

.message-item.user {
  justify-content: flex-end;
}

.message-item.assistant {
  justify-content: flex-start;
}

.message-bubble {
  max-width: 75%;
  padding: 10px 14px;
  border-radius: 14px;
  position: relative;
}

.user-bubble {
  background: linear-gradient(135deg, rgba(0, 240, 255, 0.15), rgba(0, 240, 255, 0.05));
  border: 1px solid rgba(0, 240, 255, 0.3);
  border-bottom-right-radius: 4px;
}

.assistant-bubble {
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.12), rgba(168, 85, 247, 0.04));
  border: 1px solid rgba(168, 85, 247, 0.25);
  border-bottom-left-radius: 4px;
}

.message-role {
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 4px;
  opacity: 0.7;
}

.user-bubble .message-role {
  color: #00f0ff;
}

.assistant-bubble .message-role {
  color: #a855f7;
}

.message-content {
  font-size: 14px;
  line-height: 1.6;
  word-break: break-word;
  white-space: pre-wrap;
}

.message-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  margin-top: 6px;
}

.message-time {
  font-size: 11px;
  opacity: 0.4;
}

.copy-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 12px;
  opacity: 0.4;
  transition: opacity 0.2s;
}

.copy-btn:hover {
  opacity: 0.8;
}

@keyframes msgFadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
