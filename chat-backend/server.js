import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: 'https://api.deepseek.com',
})

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body

    const response = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: messages,
    })

    res.json({ reply: response.choices[0].message.content })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: '出错了，请稍后再试' })
  }
})

app.listen(3001, () => {
  console.log('后端服务器已启动：http://localhost:3001')
})