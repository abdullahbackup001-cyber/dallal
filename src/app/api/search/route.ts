import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { runSearch } from '@/lib/search-engine'

const SearchSchema = z.object({
  q: z.string().min(1).max(200),
  category: z.enum(['all','electronics','grocery','food','pharmacy','fashion','books','home']).default('all'),
  city: z.string().default('riyadh'),
  sort: z.enum(['cheapest','fastest','rated']).default('cheapest'),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(20),
})

export async function GET(request: NextRequest) {
  try {
    const params = Object.fromEntries(request.nextUrl.searchParams)
    const parsed = SearchSchema.safeParse(params)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid parameters', details: parsed.error.flatten() }, { status: 400 })
    }
    const engineResult = await runSearch({ ...parsed.data, query: parsed.data.q })
    return NextResponse.json({
      results: engineResult.results,
      alternatives: engineResult.alternatives,
      match_quality: engineResult.match_quality,
      total: engineResult.total,
      query: parsed.data.q,
      category: parsed.data.category,
    })
  } catch (error) {
    console.error('[/api/search]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
