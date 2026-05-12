const STORAGE_KEY = 'ai_talking_avatar_messages'

export function getStorage<T>(key: string = STORAGE_KEY): T | null {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export function setStorage<T>(data: T, key: string = STORAGE_KEY): void {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    console.warn('localStorage write failed')
  }
}

export function removeStorage(key: string = STORAGE_KEY): void {
  try {
    localStorage.removeItem(key)
  } catch {
    console.warn('localStorage remove failed')
  }
}
