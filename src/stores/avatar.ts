import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { AvatarStatus } from '@/types'

export const useAvatarStore = defineStore('avatar', () => {
  const status = ref<AvatarStatus>('idle')
  const mouthOpen = ref(false)

  let mouthTimer: ReturnType<typeof setInterval> | null = null

  function setStatus(s: AvatarStatus): void {
    status.value = s
  }

  function startMouthAnimation(): void {
    if (mouthTimer) return
    mouthOpen.value = false
    mouthTimer = setInterval(() => {
      mouthOpen.value = !mouthOpen.value
    }, 120 + Math.random() * 60)
  }

  function stopMouthAnimation(): void {
    if (mouthTimer) {
      clearInterval(mouthTimer)
      mouthTimer = null
    }
    mouthOpen.value = false
  }

  return {
    status,
    mouthOpen,
    setStatus,
    startMouthAnimation,
    stopMouthAnimation
  }
})
