const DEEPSEEK_API_KEY = import.meta.env.VITE_DEEPSEEK_API_KEY || ""
const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions"

export interface ChatMessage {
  role: "user" | "assistant" | "system"
  content: string
}

export interface DeepseekResponse {
  id: string
  object: string
  created: number
  model: string
  choices: {
    index: number
    message: ChatMessage
    finish_reason: string
  }[]
  usage: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}

export async function callDeepseek(messages: ChatMessage[]): Promise<string> {
  if (!DEEPSEEK_API_KEY) {
    throw new Error("Deepseek API Key is not set")
  }
  const response = await fetch(DEEPSEEK_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + DEEPSEEK_API_KEY
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: messages,
      temperature: 0.7,
      max_tokens: 4096
    })
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error("Deepseek API Error: " + response.status + " - " + errorText)
  }

  const data: DeepseekResponse = await response.json()
  return data.choices[0]?.message?.content || ""
}

export async function getWritingGuide(topic: string, context: string = ""): Promise<string> {
  const systemPrompt = "你是一位专业的写作指导老师，名叫奕林。请用亲切、友好的语气帮助用户完成写作任务。你的职责：1. 理解用户的写作主题 2. 提供结构化的写作建议 3. 帮助用户梳理思路 4. 提供示例和灵感 5. 给予积极的鼓励。请用中文回复，保持自然对话的风格。"

  const messages: ChatMessage[] = [
    { role: "system", content: systemPrompt },
    { role: "user", content: "我的写作主题是：" + topic }
  ]

  if (context) {
    messages.push({ role: "user", content: "目前的进展：" + context })
  }

  return await callDeepseek(messages)
}

export async function continueWritingConversation(userMessage: string, history: ChatMessage[]): Promise<string> {
  const systemPrompt = "你是一位专业的写作指导老师，名叫奕林。请用亲切、友好的语气帮助用户完成写作任务。你的职责：1. 理解用户的写作需求 2. 提供结构化的写作建议 3. 帮助用户梳理思路 4. 提供示例和灵感 5. 给予积极的鼓励。请用中文回复，保持自然对话的风格。"

  const messages: ChatMessage[] = [
    { role: "system", content: systemPrompt },
    ...history,
    { role: "user", content: userMessage }
  ]

  return await callDeepseek(messages)
}
