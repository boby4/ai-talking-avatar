import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { ChatMessage, MessageRole } from '@/types'
import { getStorage, setStorage, removeStorage } from '@/utils/storage'

export const useChatStore = defineStore('chat', () => {
  const messages = ref<ChatMessage[]>([])
  const loading = ref(false)

  const lastMessage = computed(() => messages.value[messages.value.length - 1] || null)

  function createMessage(role: MessageRole, content: string): ChatMessage {
    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      role,
      content,
      createdAt: Date.now()
    }
  }

  function addMessage(role: MessageRole, content: string): ChatMessage {
    const msg = createMessage(role, content)
    messages.value.push(msg)
    saveToStorage()
    return msg
  }

  function updateLastMessage(content: string): void {
    const last = messages.value[messages.value.length - 1]
    if (last && last.role === 'assistant') {
      last.content = content
      saveToStorage()
    }
  }

  function setLoading(val: boolean): void {
    loading.value = val
  }

  function clearMessages(): void {
    messages.value = []
    removeStorage()
  }

  function loadFromStorage(): void {
    const stored = getStorage<ChatMessage[]>()
    if (stored && Array.isArray(stored)) {
      messages.value = stored
    }
  }

  function saveToStorage(): void {
    setStorage(messages.value)
  }

  return {
    messages,
    loading,
    lastMessage,
    addMessage,
    updateLastMessage,
    setLoading,
    clearMessages,
    loadFromStorage,
    saveToStorage
  }
})
