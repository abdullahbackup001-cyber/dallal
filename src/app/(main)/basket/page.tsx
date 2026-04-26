'use client'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useBasketStore } from '@/store/basket.store'
import {
  ShoppingBasket, Trash2, Plus, Minus, ExternalLink,
  CheckCircle, AlertCircle, Trophy, ArrowLeft,
} from 'lucide-react'
import { formatPriceAr } from '@/lib/arabic-normalizer'
import Link from 'next/link'

export default function BasketPage() {
  const { items, removeItem, updateQuantity, clearBasket, getPlatformTotals } = useBasketStore()
  const platformTotals = getPlatformTotals()
  const winner = platformTotals[0] // already sorted cheapest first

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--dalal-offwhite)' }}>
          <div style={{ textAlign: 'center' }}>
            <ShoppingBasket size={64} color="rgba(27,94,59,0.15)" style={{ marginBottom: 16 }} />
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1B5E3B', marginBottom: 8 }}>سلة المقارنة فارغة</h1>
            <p style={{ color: '#888', marginBottom: 24 }}>أضف منتجات من نتائج البحث لمقارنة التكلفة الإجمالية</p>
            <Link href="/search" className="btn-primary" style={{ textDecoration: 'none' }}>
              <ArrowLeft size={16} style={{ transform: 'scaleX(-1)' }} />ابدأ البحث
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh', background: 'var(--dalal-offwhite)', paddingBottom: 80 }}>
        {/* Header */}
        <div style={{ background: 'var(--gradient-hero)', padding: '28px 0' }}>
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h1 style={{ color: '#fff', fontSize: 24, fontWeight: 800, margin: 0 }}>
                  سلة المقارنة
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 4 }}>
                  {items.reduce((s, i) => s + i.quantity, 0)} منتج — قارن التكلفة الإجمالية عبر المنصات
                </p>
              </div>
              <button onClick={clearBasket} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '9px 16px', borderRadius: 10,
                background: 'rgba(220,38,38,0.15)', border: '1px solid rgba(220,38,38,0.3)',
                color: '#fca5a5', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13,
              }}>
                <Trash2 size={14} />مسح الكل
              </button>
            </div>
          </div>
        </div>

        <div className="container" style={{ paddingTop: 32 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.6fr)',
            gap: 24, alignItems: 'start',
          }}>
            {/* ===== LEFT: Items List ===== */}
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1B5E3B', marginBottom: 16 }}>
                المنتجات
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {items.map((item) => (
                  <div key={item.id} className="card" style={{ padding: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                      <div style={{ flex: 1, paddingLeft: 10 }}>
                        <p style={{ fontWeight: 600, fontSize: 13, color: '#2D2D2D', marginBottom: 2 }}>
                          {item.product_name_ar}
                        </p>
                        <p style={{ fontSize: 11, color: '#aaa' }}>{item.platform_name_ar}</p>
                      </div>
                      <button onClick={() => removeItem(item.id)} style={{
                        background: 'none', border: 'none', cursor: 'pointer', color: '#ccc', padding: 4,
                      }}>
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      {/* Qty controls */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          style={{
                            width: 28, height: 28, borderRadius: 8,
                            border: '1.5px solid rgba(27,94,59,0.2)',
                            background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}
                        ><Minus size={12} color="#1B5E3B" /></button>
                        <span style={{ fontWeight: 700, fontSize: 14, color: '#1B5E3B', minWidth: 20, textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          style={{
                            width: 28, height: 28, borderRadius: 8,
                            border: '1.5px solid rgba(27,94,59,0.2)',
                            background: 'rgba(27,94,59,0.06)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}
                        ><Plus size={12} color="#1B5E3B" /></button>
                      </div>

                      {/* Line total */}
                      <p style={{ fontWeight: 700, fontSize: 15, color: '#1B5E3B' }}>
                        {formatPriceAr(item.total_price * item.quantity)} ر.س
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ===== RIGHT: Platform Comparison ===== */}
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1B5E3B', marginBottom: 16 }}>
                مقارنة التكلفة الإجمالية
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {platformTotals.map((pt, idx) => {
                  const isWinner = idx === 0
                  const coverageOk = pt.coverage_percent === 100

                  return (
                    <div key={pt.platform_id} style={{
                      borderRadius: 16, padding: 20,
                      background: isWinner ? 'linear-gradient(135deg, rgba(27,94,59,0.08), rgba(27,94,59,0.04))' : '#fff',
                      border: isWinner ? '2px solid rgba(27,94,59,0.35)' : '2px solid rgba(0,0,0,0.06)',
                      boxShadow: isWinner ? '0 4px 20px rgba(27,94,59,0.15)' : 'none',
                      position: 'relative',
                    }}>
                      {isWinner && (
                        <div style={{
                          position: 'absolute', top: -12, right: 16,
                          background: 'linear-gradient(135deg, #1B5E3B, #2D7A52)',
                          color: '#fff', fontSize: 11, fontWeight: 700,
                          padding: '4px 12px', borderRadius: 20,
                          display: 'flex', alignItems: 'center', gap: 5,
                        }}>
                          <Trophy size={11} /> الأفضل سعراً
                        </div>
                      )}

                      {/* Platform name + coverage */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                        <h3 style={{ fontSize: 16, fontWeight: 800, color: isWinner ? '#1B5E3B' : '#2D2D2D' }}>
                          {pt.platform_name_ar}
                        </h3>
                        <div style={{
                          display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600,
                          color: coverageOk ? '#1B5E3B' : '#A07830',
                        }}>
                          {coverageOk
                            ? <><CheckCircle size={13} /> {pt.items_found}/{pt.items_total} منتج</>
                            : <><AlertCircle size={13} /> {pt.items_found}/{pt.items_total} منتج</>}
                        </div>
                      </div>

                      {/* Warning for incomplete coverage */}
                      {!coverageOk && pt.missing_items.length > 0 && (
                        <div style={{
                          background: 'rgba(160,120,48,0.08)', border: '1px solid rgba(160,120,48,0.2)',
                          borderRadius: 8, padding: '7px 10px', marginBottom: 12, fontSize: 11, color: '#A07830',
                        }}>
                          ⚠️ غير متوفر: {pt.missing_items.slice(0, 2).join('، ')}
                        </div>
                      )}

                      {/* Price breakdown */}
                      <div style={{ background: 'rgba(0,0,0,0.03)', borderRadius: 10, padding: '10px 12px', marginBottom: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#888', marginBottom: 4 }}>
                          <span>المنتجات</span>
                          <span>{formatPriceAr(pt.subtotal)} ر.س</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#888', marginBottom: 6 }}>
                          <span>التوصيل</span>
                          <span>{pt.delivery_fee === 0 ? 'مجاني' : `${formatPriceAr(pt.delivery_fee)} ر.س`}</span>
                        </div>
                        <div style={{ height: 1, background: 'rgba(0,0,0,0.06)', margin: '6px 0' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                          <span style={{ color: isWinner ? '#1B5E3B' : '#2D2D2D' }}>الإجمالي</span>
                          <span style={{ fontSize: 20, color: isWinner ? '#1B5E3B' : '#2D2D2D' }}>
                            {formatPriceAr(pt.grand_total)} ر.س
                          </span>
                        </div>
                      </div>

                      {/* CTA */}
                      <a
                        href={pt.redirect_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        id={`basket-buy-${pt.platform_id}`}
                        style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                          background: isWinner ? 'linear-gradient(135deg, #1B5E3B, #2D7A52)' : 'rgba(27,94,59,0.08)',
                          color: isWinner ? '#fff' : '#1B5E3B',
                          fontWeight: 700, fontSize: 14,
                          padding: '11px 16px', borderRadius: 10, textDecoration: 'none',
                          boxShadow: isWinner ? '0 3px 12px rgba(27,94,59,0.3)' : 'none',
                        }}
                      >
                        <ExternalLink size={14} />
                        اشترِ من {pt.platform_name_ar}
                      </a>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
