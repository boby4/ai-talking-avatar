import type { VercelRequest, VercelResponse } from '@vercel/node'

const SYSTEM_PROMPT = `你是一个友好、耐心、表达清晰的 AI 数字人助手。
请用中文回答用户问题。
回答要适合被语音朗读，避免太长的段落。
如果涉及代码，请尽量分步骤说明。`

interface ChatRequestBody {
  messages: {
    role: 'user' | 'assistant' | 'system'
    content: string
  }[]
}

function getEnv(key: string, fallback: string): string {
  return (process.env[key] as string) || fallback
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, message: 'Method not allowed' })
    return
  }

  const apiKey = getEnv('AI_API_KEY', '')
  const baseUrl = getEnv('AI_BASE_URL', 'https://api.deepseek.com')
  const model = getEnv('AI_MODEL', 'deepseek-chat')

  if (!apiKey) {
    res.status(500).json({ success: false, message: 'API Key not configured' })
    return
  }

  const { messages } = req.body as ChatRequestBody

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ success: false, message: 'Messages required' })
    return
  }

  try {
    const response = await fetch(`${baseUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    })

    if (!response.ok) {
      const errText = await response.text()
      res.status(response.status).json({
        success: false,
        message: `AI request failed: ${errText}`
      })
      return
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content || ''

    res.status(200).json({
      success: true,
      data: { content }
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err instanceof Error ? err.message : 'AI request failed'
    })
  }
}
