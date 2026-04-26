import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const ClickSchema = z.object({
  platform_id: z.string(),
  product_id: z.string().optional(),
  result_url: z.string().url(),
  query: z.string().optional(),
  user_id: z.string().optional(),
})

// In-memory log for MVP (replace with DB in Sprint 2)
const clickLog: unknown[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = ClickSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid body' }, { status: 400 })
    }
    const entry = { ...parsed.data, clicked_at: new Date().toISOString() }
    clickLog.push(entry)
    console.log('[affiliate click]', entry)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }
}
