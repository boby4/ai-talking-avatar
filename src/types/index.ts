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

export interface ChatState {
  messages: ChatMessage[]
  loading: boolean
}
