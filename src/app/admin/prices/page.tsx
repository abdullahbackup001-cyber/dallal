'use client'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'

interface Report {
  id: string; product_id: string; platform_id: string
  reported_price: number; reported_delivery_fee: number
  purchase_url?: string; reported_at: string; status: string
}

export default function AdminPricesPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    const r = await axios.get('/api/price-reports')
    setReports(r.data.filter((x: Report) => x.status === 'pending'))
    setLoading(false)
  }

  async function accept(id: string) {
    await axios.patch(`/api/price-reports/${id}/accept`)
    load()
  }

  async function reject(id: string) {
    await axios.delete(`/api/price-reports/${id}`)
    load()
  }

  useEffect(() => { load() }, [])

  return (
    <main style={{ minHeight: '100vh', background: '#f8f6f0', padding: 32 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1B5E3B', marginBottom: 24 }}>
        🛡️ مراجعة تقارير الأسعار
      </h1>
      {loading && <Loader2 size={32} color="#1B5E3B" />}
      {!loading && reports.length === 0 && (
        <p style={{ color: '#888' }}>لا توجد تقارير معلقة</p>
      )}
      {reports.map(r => (
        <div key={r.id} style={{
          background: '#fff', borderRadius: 16, padding: 20, marginBottom: 16,
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)', display: 'flex', gap: 16, alignItems: 'center'
        }}>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, marginBottom: 4 }}>{r.product_id} / {r.platform_id}</p>
            <p style={{ fontSize: 13, color: '#555' }}>
              السعر: <strong>{r.reported_price} ر.س</strong> + توصيل {r.reported_delivery_fee} ر.س
            </p>
            {r.purchase_url && (
              <a href={r.purchase_url} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: 11, color: '#1B5E3B' }}>{r.purchase_url}</a>
            )}
            <p style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>
              {new Date(r.reported_at).toLocaleString('ar-SA')}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => accept(r.id)} style={{
              padding: '9px 16px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: 'rgba(27,94,59,0.1)', color: '#1B5E3B', fontWeight: 700,
              display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'inherit'
            }}><CheckCircle size={14} /> قبول</button>
            <button onClick={() => reject(r.id)} style={{
              padding: '9px 16px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: 'rgba(220,38,38,0.08)', color: '#dc2626', fontWeight: 700,
              display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'inherit'
            }}><XCircle size={14} /> رفض</button>
          </div>
        </div>
      ))}
    </main>
  )
}
