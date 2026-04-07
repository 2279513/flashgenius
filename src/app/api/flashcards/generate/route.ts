import { NextRequest, NextResponse } from 'next/server'

// MiniMax API configuration
const MINIMAX_API_URL = 'https://api.minimax.chat/v1/text/chatcompletion_pro'

export async function POST(request: NextRequest) {
  try {
    const { content, mode = 'qa' } = await request.json()

    if (!content || content.trim().length === 0) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      )
    }

    const modePrompt = {
      basic: 'Generate term-definition flashcards',
      qa: 'Generate question-answer flashcards',
      cloze: 'Generate fill-in-the-blank flashcards'
    }

    const prompt = `You are a professional flashcard generation assistant. The user's input is study material. Extract key concepts and generate Q&A flashcards.

Requirements:
1. Generate 1-3 flashcards per key concept
2. Format: front=question/term, back=answer/definition
3. Use clear, concise language
4. Include relevant examples when helpful
5. Output as valid JSON only:

{
  "cards": [
    {"front": "question/term", "back": "answer/definition", "tags": ["tag1", "tag2"]}
  ]
}

Study material:
${content.slice(0, 5000)}

Flashcard mode: ${modePrompt[mode as keyof typeof modePrompt] || modePrompt.qa}`

    const apiKey = process.env.MINIMAX_API_KEY
    const model = process.env.MINIMAX_MODEL || 'MiniMax-M2.7'

    if (!apiKey) {
      // Demo mode - return sample cards
      return NextResponse.json({
        cards: [
          { front: 'What is photosynthesis?', back: 'The process by which plants convert sunlight, water, and CO2 into glucose and oxygen.', tags: ['biology', 'botany'] },
          { front: 'Define: Mitochondria', back: 'The powerhouse of the cell; organelle responsible for producing ATP through cellular respiration.', tags: ['biology', 'cell'] },
          { front: 'What is the Krebs cycle?', back: 'A series of chemical reactions used by organisms to generate energy through the oxidation of acetyl-CoA.', tags: ['biology', 'biochemistry'] }
        ]
      })
    }

    const response = await fetch(MINIMAX_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    })

    if (!response.ok) {
      throw new Error(`MiniMax API error: ${response.status}`)
    }

    const data = await response.json()
    const generatedText = data.choices?.[0]?.message?.content || ''

    // Parse JSON from response
    let cards = []
    try {
      const jsonMatch = generatedText.match(/\{[\s\S]*"cards"[\s\S]*\}/)
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0])
        cards = parsed.cards || []
      }
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError)
    }

    return NextResponse.json({ cards })

  } catch (error) {
    console.error('Flashcard generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate flashcards' },
      { status: 500 }
    )
  }
}
