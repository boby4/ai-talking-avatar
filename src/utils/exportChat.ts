import type { ChatMessage } from '@/types'

function formatTime(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

function buildContent(messages: ChatMessage[], markdown: boolean): string {
  const header = markdown
    ? `# AI 对话记录\n\n> 导出时间：${formatTime()}\n\n---\n\n`
    : `AI 对话记录\n导出时间：${formatTime()}\n${'='.repeat(50)}\n\n`

  const body = messages.map(msg => {
    const role = msg.role === 'user' ? '用户' : 'AI'
    if (markdown) {
      return `## ${role}\n\n${msg.content}\n\n`
    }
    return `[${role}]\n${msg.content}\n${'-'.repeat(40)}\n`
  }).join('')

  return header + body
}

function downloadBlob(content: string, filename: string, mime: string): void {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function exportToTxt(messages: ChatMessage[]): void {
  const content = buildContent(messages, false)
  downloadBlob(content, 'ai-chat-record.txt', 'text/plain;charset=utf-8')
}

export function exportToMarkdown(messages: ChatMessage[]): void {
  const content = buildContent(messages, true)
  downloadBlob(content, 'ai-chat-record.md', 'text/markdown;charset=utf-8')
}

export function copyAllMessages(messages: ChatMessage[]): void {
  const content = buildContent(messages, false)
  navigator.clipboard.writeText(content).catch(() => {})
}
