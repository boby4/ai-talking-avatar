import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      vue(),
      {
        name: 'api-chat-proxy',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (req.method === 'POST' && req.url === '/api/chat') {
              const apiKey = env.AI_API_KEY || process.env.AI_API_KEY
              const baseUrl = env.AI_BASE_URL || process.env.AI_BASE_URL || 'https://api.deepseek.com'
              const model = env.AI_MODEL || process.env.AI_MODEL || 'deepseek-chat'

              if (!apiKey) {
                res.writeHead(500, { 'Content-Type': 'application/json' })
                res.end(JSON.stringify({ success: false, message: 'AI_API_KEY not configured' }))
                return
              }

              try {
                const chunks: Buffer[] = []
                for await (const chunk of req) {
                  chunks.push(chunk)
                }
                const body = JSON.parse(Buffer.concat(chunks).toString())
                const { messages } = body

                if (!messages || !Array.isArray(messages) || messages.length === 0) {
                  res.writeHead(400, { 'Content-Type': 'application/json' })
                  res.end(JSON.stringify({ success: false, message: 'Messages required' }))
                  return
                }

                const aiResponse = await fetch(`${baseUrl}/v1/chat/completions`, {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                  },
                  body: JSON.stringify({
                    model,
                    messages: [
                      {
                        role: 'system',
                        content: `你是一个友好、耐心、表达清晰的 AI 数字人助手。\n请用中文回答用户问题。\n回答要适合被语音朗读，避免太长的段落。\n如果涉及代码，请尽量分步骤说明。`
                      },
                      ...messages
                    ],
                    temperature: 0.7,
                    max_tokens: 2000
                  })
                })

                if (!aiResponse.ok) {
                  const errText = await aiResponse.text()
                  res.writeHead(aiResponse.status, { 'Content-Type': 'application/json' })
                  res.end(JSON.stringify({ success: false, message: `AI request failed: ${errText}` }))
                  return
                }

                const data = await aiResponse.json()
                const content = data.choices?.[0]?.message?.content || ''

                res.writeHead(200, { 'Content-Type': 'application/json' })
                res.end(JSON.stringify({ success: true, data: { content } }))
              } catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' })
                res.end(JSON.stringify({
                  success: false,
                  message: err instanceof Error ? err.message : 'AI request failed'
                }))
              }
              return
            }
            next()
          })
        }
      }
    ],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src')
      }
    },
    server: {
      port: 3000
    }
  }
})
