'use client'
import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useBasketStore } from '@/store/basket.store'
import type { CachedProduct, CachedOffer } from '@/lib/fuzzy-matcher'
import { ExternalLink, Share2, ShoppingBasket, CheckCircle, XCircle, Clock } from 'lucide-react'

const CATEGORY_AR: Record<string, string> = {
  electronics: 'إلكترونيات', grocery: 'بقالة', pharmacy: 'صيدلية', fashion: 'أزياء'
}

export default function ProductDetailClient({ product }: { product: CachedProduct }) {
  const { addItem, items } = useBasketStore()
  const sorted = [...product.offers].sort((a, b) => a.total_price - b.total_price)
  const best = sorted[0]

  function addAll() {
    sorted.forEach(offer => {
      const id = `${product.id}_${offer.platform_id}`
      if (!items.some(i => i.id === id)) {
        addItem({
          id, product_name_ar: product.product_name_ar,
          product_name_en: product.product_name_en, quantity: 1,
          platform_id: offer.platform_id, platform_name_ar: offer.platform_name_ar,
          price: offer.price, delivery_fee: offer.delivery_fee,
          total_price: offer.total_price, product_url: offer.affiliate_url || offer.product_url,
        })
      }
    })
  }

  function share() {
    const url = window.location.href
    const text = `شاهد أفضل سعر لـ ${product.product_name_ar} على دلال: ${url}`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  function copyLink() {
    navigator.clipboard.writeText(window.location.href).catch(() => {})
  }

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh', background: '#f8f6f0' }}>
        <div style={{ background: 'linear-gradient(135deg,#1B5E3B,#2D7A52)', padding: '40px 0 60px' }}>
          <div className="container">
            <span style={{
              display: 'inline-block', padding: '4px 12px', borderRadius: 20,
              background: 'rgba(201,168,76,0.2)', color: '#C9A84C',
              fontSize: 12, fontWeight: 700, marginBottom: 12
            }}>{CATEGORY_AR[product.category] ?? product.category}</span>
            <h1 style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 6 }}>
              {product.product_name_ar}
            </h1>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 16 }}>
              {product.product_name_en}
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <span style={{
                padding: '6px 16px', borderRadius: 20, background: '#C9A84C',
                color: '#fff', fontWeight: 800, fontSize: 16
              }}>
                أفضل سعر: {best.total_price.toLocaleString('ar-SA')} ر.س
              </span>
              <span style={{ padding: '6px 16px', borderRadius: 20, background: 'rgba(255,255,255,0.15)', color: '#fff', fontSize: 13 }}>
                {best.platform_name_ar}
              </span>
            </div>
          </div>
        </div>

        <div className="container" style={{ marginTop: -20, paddingBottom: 60 }}>
          {/* Compare table */}
          <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 24 }}>
            <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid #f0ece4' }}>
              <h2 style={{ fontSize: 17, fontWeight: 800, color: '#1B5E3B', margin: 0 }}>مقارنة المنصات</h2>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <thead>
                  <tr style={{ background: '#f8f6f0' }}>
                    {['المنصة','السعر','التوصيل','الإجمالي','المخزون','آخر تحقق','شراء'].map(h => (
                      <th key={h} style={{ padding: '10px 16px', textAlign: 'right', fontWeight: 700, color: '#666', whiteSpace: 'nowrap', fontSize: 12 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((offer, i) => (
                    <tr key={offer.platform_id} style={{
                      background: i === 0 ? 'rgba(27,94,59,0.04)' : '#fff',
                      borderTop: '1px solid #f0ece4'
                    }}>
                      <td style={{ padding: '12px 16px', fontWeight: 700, color: '#1B5E3B' }}>
                        {offer.platform_name_ar}
                        {i === 0 && <span style={{ marginRight: 6, fontSize: 10, background: '#C9A84C', color: '#fff', padding: '2px 8px', borderRadius: 10, fontWeight: 700 }}>الأفضل</span>}
                      </td>
                      <td style={{ padding: '12px 16px', direction: 'ltr', textAlign: 'right' }}>{offer.price.toLocaleString('ar-SA')}</td>
                      <td style={{ padding: '12px 16px', color: offer.delivery_fee === 0 ? '#1B5E3B' : '#666' }}>
                        {offer.delivery_fee === 0 ? 'مجاني' : `${offer.delivery_fee} ر.س`}
                      </td>
                      <td style={{ padding: '12px 16px', fontWeight: 800, color: '#1B5E3B', direction: 'ltr' }}>
                        {offer.total_price.toLocaleString('ar-SA')} ر.س
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        {offer.in_stock !== false
                          ? <><CheckCircle size={14} color="#1B5E3B" style={{ verticalAlign: 'middle' }} /> متوفر</>
                          : <><XCircle size={14} color="#dc2626" style={{ verticalAlign: 'middle' }} /> نفذ</>}
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: 11, color: '#aaa' }}>
                        <Clock size={10} style={{ verticalAlign: 'middle', marginLeft: 3 }} />
                        {offer.last_verified}
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <a href={offer.affiliate_url || offer.product_url} target="_blank" rel="noopener noreferrer"
                          style={{
                            padding: '7px 14px', borderRadius: 8, background: '#1B5E3B',
                            color: '#fff', fontWeight: 700, fontSize: 12, textDecoration: 'none',
                            display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap'
                          }}>
                          <ExternalLink size={11} /> اشترِ
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Price history placeholder */}
          <div className="card" style={{ padding: 20, marginBottom: 24, background: 'rgba(201,168,76,0.04)', border: '1px dashed rgba(201,168,76,0.3)' }}>
            <p style={{ margin: 0, color: '#A07830', fontWeight: 600, fontSize: 13 }}>
              📈 قريباً: متابعة تاريخ السعر ومنبه عند الانخفاض
            </p>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button onClick={addAll} style={{
              flex: 1, padding: '13px 20px', borderRadius: 12, border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg,#1B5E3B,#2D7A52)', color: '#fff',
              fontWeight: 800, fontSize: 15, fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
            }}>
              <ShoppingBasket size={18} /> أضف الكل للسلة
            </button>
            <button onClick={share} style={{
              padding: '13px 20px', borderRadius: 12, border: 'none', cursor: 'pointer',
              background: '#25D366', color: '#fff', fontWeight: 700, fontSize: 14, fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', gap: 8
            }}>
              <Share2 size={16} /> واتساب
            </button>
            <button onClick={copyLink} style={{
              padding: '13px 20px', borderRadius: 12, border: '1.5px solid #ddd', cursor: 'pointer',
              background: '#fff', color: '#555', fontWeight: 700, fontSize: 14, fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', gap: 8
            }}>
              📋 نسخ الرابط
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
