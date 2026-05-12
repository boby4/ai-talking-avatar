interface TtsCallbacks {
  onStart?: () => void
  onEnd?: () => void
  onError?: (err: string) => void
}

let currentUtterance: SpeechSynthesisUtterance | null = null

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speakText(text: string, callbacks: TtsCallbacks = {}): void {
  if (!isSpeechSupported()) {
    callbacks.onError?.('SpeechSynthesis 不支持')
    return
  }

  stopSpeak()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'zh-CN'
  utterance.rate = 1.0
  utterance.pitch = 1.0

  utterance.onstart = () => callbacks.onStart?.()
  utterance.onend = () => {
    currentUtterance = null
    callbacks.onEnd?.()
  }
  utterance.onerror = (e) => {
    currentUtterance = null
    if (e.error !== 'canceled' && e.error !== 'interrupted') {
      callbacks.onError?.(e.error)
    } else {
      callbacks.onEnd?.()
    }
  }

  currentUtterance = utterance
  window.speechSynthesis.speak(utterance)
}

export function stopSpeak(): void {
  if (!isSpeechSupported()) return
  window.speechSynthesis.cancel()
  currentUtterance = null
}
