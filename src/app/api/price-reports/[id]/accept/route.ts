import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const FILE = path.join(process.cwd(), 'src/data/price_reports.json')

function readReports() {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf-8')) } catch { return [] }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const reports = readReports().map((r: any) =>
    r.id === id ? { ...r, status: 'accepted' } : r
  )
  fs.writeFileSync(FILE, JSON.stringify(reports, null, 2))
  return NextResponse.json({ ok: true })
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const reports = readReports().filter((r: any) => r.id !== id)
  fs.writeFileSync(FILE, JSON.stringify(reports, null, 2))
  return NextResponse.json({ ok: true })
}
