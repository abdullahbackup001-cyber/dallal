import { NextResponse } from 'next/server'
import platforms from '@/data/platforms.config.json'

export async function GET() {
  return NextResponse.json({ platforms })
}
