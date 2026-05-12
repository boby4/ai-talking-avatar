<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChatStore } from '@/stores/chat'

const chat = useChatStore()
const inputText = ref('')

const disabled = computed(() => chat.loading || !inputText.value.trim())

function handleSend(): void {
  const text = inputText.value.trim()
  if (!text || chat.loading) return
  emit('send', text)
  inputText.value = ''
}

function onKeydown(e: KeyboardEvent): void {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}

const emit = defineEmits<{
  send: [text: string]
}>()
</script>

<template>
  <div class="input-box">
    <textarea
      v-model="inputText"
      class="input-textarea"
      :disabled="chat.loading"
      placeholder="输入你的问题... (Enter 发送, Shift+Enter 换行)"
      rows="2"
      @keydown="onKeydown"
    ></textarea>
    <button
      class="send-btn neon-border"
      :disabled="disabled"
      @click="handleSend"
    >
      <span v-if="!chat.loading">发送</span>
      <span v-else class="loading-spinner"></span>
    </button>
  </div>
</template>

<style scoped>
.input-box {
  display: flex;
  gap: 10px;
  padding: 12px 16px;
  border-top: 1px solid rgba(0, 240, 255, 0.1);
  background: rgba(10, 10, 30, 0.6);
  backdrop-filter: blur(12px);
}

.input-textarea {
  flex: 1;
  background: rgba(15, 15, 40, 0.6);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 12px;
  padding: 10px 14px;
  color: #e0e0e0;
  font-size: 14px;
  font-family: inherit;
  resize: none;
  outline: none;
  transition: border-color 0.3s;
}

.input-textarea:focus {
  border-color: rgba(0, 240, 255, 0.5);
  box-shadow: 0 0 8px rgba(0, 240, 255, 0.08);
}

.input-textarea::placeholder {
  color: rgba(255, 255, 255, 0.25);
}

.input-textarea:disabled {
  opacity: 0.5;
}

.send-btn {
  min-width: 72px;
  padding: 10px 20px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(0, 240, 255, 0.2), rgba(0, 240, 255, 0.08));
  color: #00f0ff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.send-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, rgba(0, 240, 255, 0.35), rgba(0, 240, 255, 0.15));
  box-shadow: 0 0 16px rgba(0, 240, 255, 0.2);
}

.send-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top-color: #00f0ff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
