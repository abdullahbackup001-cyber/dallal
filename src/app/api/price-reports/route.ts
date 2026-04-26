import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const FILE = path.join(process.cwd(), 'src/data/price_reports.json')

function readReports() {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf-8')) } catch { return [] }
}

export async function GET() {
  return NextResponse.json(readReports())
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const report = {
    id: `report_${Date.now()}`,
    ...body,
    reported_at: new Date().toISOString(),
    status: 'pending'
  }
  const reports = readReports()
  reports.push(report)
  fs.writeFileSync(FILE, JSON.stringify(reports, null, 2))
  return NextResponse.json({ ok: true, id: report.id })
}
