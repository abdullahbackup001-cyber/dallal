'use client'
import { useState } from 'react'
import { X, Send } from 'lucide-react'
import axios from 'axios'

interface Props {
  productId: string
  platformId: string
  productName: string
  onClose: () => void
}

export default function PriceReportModal({ productId, platformId, productName, onClose }: Props) {
  const [price, setPrice] = useState('')
  const [delivery, setDelivery] = useState('0')
  const [url, setUrl] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  async function submit() {
    if (!price) return
    setLoading(true)
    await axios.post('/api/price-reports', {
      product_id: productId,
      platform_id: platformId,
      reported_price: parseFloat(price),
      reported_delivery_fee: parseFloat(delivery) || 0,
      purchase_url: url || undefined,
      reporter_city: 'unknown',
    }).catch(() => {})
    setSent(true)
    setLoading(false)
    setTimeout(onClose, 2000)
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 999,
      background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20
    }} onClick={onClose}>
      <div style={{
        background: '#fff', borderRadius: 20, padding: 28, width: '100%', maxWidth: 420,
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, color: '#1B5E3B', margin: 0 }}>أبلغ عن سعر</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} color="#aaa" /></button>
        </div>
        <p style={{ fontSize: 13, color: '#888', marginBottom: 20 }}>{productName}</p>

        {sent ? (
          <div style={{ textAlign: 'center', padding: '20px 0', color: '#1B5E3B', fontWeight: 700, fontSize: 16 }}>
            ✅ شكراً! سيتم مراجعة السعر
          </div>
        ) : (
          <>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 6 }}>السعر الجديد (ر.س) *</label>
              <input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="0.00"
                style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #ddd', fontSize: 15, fontFamily: 'inherit', boxSizing: 'border-box' }} />
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 6 }}>رسوم التوصيل (ر.س)</label>
              <input type="number" value={delivery} onChange={e => setDelivery(e.target.value)} placeholder="0"
                style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #ddd', fontSize: 15, fontFamily: 'inherit', boxSizing: 'border-box' }} />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 6 }}>رابط المنتج (اختياري)</label>
              <input type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://..."
                style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1.5px solid #ddd', fontSize: 13, fontFamily: 'inherit', boxSizing: 'border-box', direction: 'ltr' }} />
            </div>
            <button onClick={submit} disabled={!price || loading} style={{
              width: '100%', padding: '13px', borderRadius: 12, border: 'none', cursor: 'pointer',
              background: price ? 'linear-gradient(135deg,#1B5E3B,#2D7A52)' : '#eee',
              color: price ? '#fff' : '#aaa', fontWeight: 700, fontSize: 15, fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
            }}>
              <Send size={16} /> أرسل
            </button>
          </>
        )}
      </div>
    </div>
  )
}
