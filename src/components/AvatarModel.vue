<script setup lang="ts">
import { computed } from 'vue'
import { useAvatarStore } from '@/stores/avatar'

const avatar = useAvatarStore()

const faceExpression = computed(() => {
  switch (avatar.status) {
    case 'thinking': return 'think'
    case 'speaking': return 'speak'
    case 'error': return 'error'
    case 'listening': return 'listen'
    default: return 'idle'
  }
})

const statusText = computed(() => {
  const map: Record<string, string> = {
    idle: '等待中...',
    listening: '正在聆听...',
    thinking: '思考中...',
    speaking: '正在说话...',
    error: '出了点问题'
  }
  return map[avatar.status] || '等待中...'
})
</script>

<template>
  <div class="avatar-wrapper" :class="[`face-${faceExpression}`]">

    <div class="head">
      <div class="face">
        <div class="eyes">
          <div class="eye left">
            <div class="pupil"></div>
          </div>
          <div class="eye right">
            <div class="pupil"></div>
          </div>
        </div>

        <div class="mouth" :class="{ open: avatar.mouthOpen && avatar.status === 'speaking' }">
          <div class="mouth-closed"></div>
          <div class="mouth-open"></div>
        </div>

        <div class="blush left-blush"></div>
        <div class="blush right-blush"></div>

        <div v-if="faceExpression === 'think'" class="think-bubble">
          <span class="dot">·</span><span class="dot">·</span><span class="dot">·</span>
        </div>

        <div v-if="faceExpression === 'error'" class="error-mark">✕</div>
      </div>
    </div>

    <div class="body">
      <div class="torso"></div>
      <div class="neck"></div>
    </div>

    <div class="status-bubble neon-border">
      <span class="status-dot" :class="`dot-${avatar.status}`"></span>
      <span class="status-text">{{ statusText }}</span>
    </div>
  </div>
</template>

<style scoped>
.avatar-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px 20px;
  animation: float 3s ease-in-out infinite;
}

.avatar-wrapper.face-error {
  animation: shake 0.5s ease-in-out;
}

.head {
  position: relative;
  width: 120px;
  height: 140px;
  background: linear-gradient(135deg, #2a2a4a 0%, #1a1a3a 100%);
  border-radius: 60px 60px 50px 50px;
  border: 2px solid rgba(0, 240, 255, 0.4);
  box-shadow: 0 0 20px rgba(0, 240, 255, 0.15), inset 0 0 20px rgba(0, 240, 255, 0.05);
}

.face {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.eyes {
  display: flex;
  gap: 24px;
  margin-top: -8px;
}

.eye {
  width: 18px;
  height: 20px;
  background: #fff;
  border-radius: 50%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 8px rgba(0, 240, 255, 0.5);
}

.pupil {
  width: 8px;
  height: 8px;
  background: #0a0a2e;
  border-radius: 50%;
  position: relative;
  top: -2px;
}

.face-think .eye {
  animation: blink 1.5s infinite;
}

.mouth {
  position: relative;
  width: 28px;
  height: 20px;
  margin-top: 18px;
}

.mouth-closed {
  width: 24px;
  height: 3px;
  background: rgba(0, 240, 255, 0.7);
  border-radius: 0 0 8px 8px;
  margin: 0 auto;
  transition: opacity 0.15s;
}

.mouth-open {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 16px;
  height: 10px;
  background: #1a1040;
  border: 2px solid rgba(0, 240, 255, 0.6);
  border-radius: 0 0 10px 10px;
  opacity: 0;
  transition: opacity 0.1s;
}

.mouth.open .mouth-closed {
  opacity: 0;
}

.mouth.open .mouth-open {
  opacity: 1;
}

.face-speak .mouth-closed,
.face-speak .mouth-open {
  animation: none;
}

.face-think .mouth-closed {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.blush {
  position: absolute;
  width: 16px;
  height: 8px;
  background: rgba(168, 85, 247, 0.3);
  border-radius: 50%;
  top: 60%;
}

.left-blush { left: 18px; }
.right-blush { right: 18px; }

.think-bubble {
  position: absolute;
  top: -30px;
  right: -20px;
  background: rgba(15, 15, 40, 0.8);
  border: 1px solid rgba(0, 240, 255, 0.3);
  border-radius: 12px;
  padding: 4px 10px;
  display: flex;
  gap: 4px;
  font-size: 20px;
  color: #00f0ff;
}

.dot {
  animation: dotPulse 1.4s infinite;
}

.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }

.error-mark {
  position: absolute;
  top: 50px;
  right: 20px;
  width: 24px;
  height: 24px;
  background: rgba(255, 80, 80, 0.8);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 14px;
  font-weight: bold;
}

.body {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: -4px;
}

.neck {
  width: 24px;
  height: 14px;
  background: linear-gradient(180deg, #2a2a4a, #1a1a3a);
  border-radius: 4px;
}

.torso {
  width: 80px;
  height: 70px;
  background: linear-gradient(135deg, #1e1e3e 0%, #181838 100%);
  border-radius: 20px 20px 10px 10px;
  border: 1px solid rgba(0, 240, 255, 0.2);
  box-shadow: 0 0 10px rgba(0, 240, 255, 0.08);
}

.status-bubble {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  margin-top: 24px;
  border-radius: 20px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #666;
  transition: background 0.3s;
}

.dot-idle { background: #888; }
.dot-listening { background: #00f0ff; box-shadow: 0 0 6px #00f0ff; animation: pulse 1.5s infinite; }
.dot-thinking { background: #a855f7; box-shadow: 0 0 6px #a855f7; animation: pulse 1s infinite; }
.dot-speaking { background: #22c55e; box-shadow: 0 0 6px #22c55e; animation: pulse 0.8s infinite; }
.dot-error { background: #ef4444; box-shadow: 0 0 6px #ef4444; }

.status-text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes blink {
  0%, 90%, 100% { transform: scaleY(1); }
  95% { transform: scaleY(0.1); }
}

@keyframes dotPulse {
  0%, 80%, 100% { opacity: 0.3; }
  40% { opacity: 1; }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}
</style>
