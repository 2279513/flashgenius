import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      )
    }

    // Validate URL
    let parsedUrl: URL
    try {
      parsedUrl = new URL(url)
    } catch {
      return NextResponse.json(
        { error: 'Invalid URL format' },
        { status: 400 }
      )
    }

    // Fetch and extract content
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'FlashGenius/1.0 (Educational Tool)',
          'Accept': 'text/html,application/xhtml+xml'
        },
        signal: AbortSignal.timeout(10000)
      })

      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`)
      }

      const html = await response.text()

      // Simple HTML text extraction
      // Remove script and style tags
      let text = html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()

      // Limit content length (first 5000 chars)
      text = text.slice(0, 5000)

      return NextResponse.json({
        title: parsedUrl.hostname,
        content: text,
        url: url
      })

    } catch (fetchError) {
      return NextResponse.json(
        { error: 'Failed to fetch URL content' },
        { status: 422 }
      )
    }

  } catch (error) {
    console.error('Content extraction error:', error)
    return NextResponse.json(
      { error: 'Failed to extract content' },
      { status: 500 }
    )
  }
}
