'use client'
import Image from 'next/image'
import {
  ExternalLink, Heart, Clock, Truck, AlertCircle, CheckCircle,
  Zap, ShoppingBasket, Info, Flag,
} from 'lucide-react'
import { useState } from 'react'
import type { SearchResult } from '@/types'
import { useAuthStore } from '@/store/auth.store'
import { useBasketStore } from '@/store/basket.store'
import { relativeTimeAr, formatPriceAr } from '@/lib/arabic-normalizer'
import axios from 'axios'
import PriceReportModal from './PriceReportModal'

interface Props {
  result: SearchResult & {
    _score?: number
    _match_type?: string
    _last_verified?: string
    _verified_by?: string
    _price_confidence?: string
  }
  query?: string
}

const CONFIDENCE_COLORS = {
  high: '#1B5E3B',
  medium: '#A07830',
  low: '#dc2626',
}

export default function ResultCard({ result, query }: Props) {
  const { addFavorite, removeFavorite, favorites } = useAuthStore()
  const { addItem, items } = useBasketStore()
  const [showReport, setShowReport] = useState(false)
  const isFav = favorites.some((f) => f.id === result.id)
  const isInBasket = items.some((i) => i.id === result.id)

  const hasPrice = result.total_price !== null && result.total_price !== undefined && result.total_price > 0
  const priceConf = (result as any)._price_confidence ?? 'medium'
  const lastVerified = (result as any)._last_verified ?? result.last_updated
  const matchType = (result as any)._match_type
  const isFuzzy = matchType === 'partial_token' || matchType === 'brand'

  async function handleClick() {
    try {
      await axios.post('/api/track/click', {
        platform_id: result.platform_id,
        product_id: result.id,
        result_url: result.redirect_url,
        query,
      })
    } catch { /* non-blocking */ }
  }

  function toggleFavorite() {
    if (isFav) {
      removeFavorite(result.id)
    } else {
      addFavorite({
        id: result.id,
        platform_id: result.platform_id,
        product_name: result.product_name_ar,
        product_url: result.redirect_url,
        last_price: result.total_price,
        saved_at: new Date().toISOString(),
      })
    }
  }

  function handleAddToBasket() {
    addItem({
      id: result.id,
      product_name_ar: result.product_name_ar,
      product_name_en: result.product_name_en,
      quantity: 1,
      platform_id: result.platform_id,
      platform_name_ar: result.platform_name_ar,
      price: result.base_price ?? 0,
      delivery_fee: result.delivery_fee ?? 0,
      total_price: result.total_price ?? 0,
      product_url: result.redirect_url,
      image_url: result.product_image_url,
    })
  }

  return (
    <div className="card" style={{
      padding: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden',
      border: isFuzzy ? '2px solid rgba(160,120,48,0.3)' : '2px solid transparent',
      position: 'relative',
    }}>
      {/* Fuzzy match badge */}
      {isFuzzy && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          background: 'rgba(160,120,48,0.1)', borderBottom: '1px solid rgba(160,120,48,0.2)',
          padding: '5px 14px', display: 'flex', alignItems: 'center', gap: 6,
          fontSize: 11, color: '#A07830', fontWeight: 600,
        }}>
          <Info size={11} />
          تطابق تقريبي — قد لا يكون هذا بالضبط ما تبحث عنه
        </div>
      )}

      <div style={{ padding: '16px 16px 12px', paddingTop: isFuzzy ? 32 : 16 }}>
        {/* Platform row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, overflow: 'hidden',
              background: '#f5f3ee', display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid rgba(0,0,0,0.06)', flexShrink: 0,
            }}>
              <Image
                src={result.platform_logo_url}
                alt={result.platform_name_ar}
                width={28} height={28}
                style={{ objectFit: 'contain' }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
            </div>
            <div>
              <p style={{ fontWeight: 700, fontSize: 13, color: '#1B5E3B', lineHeight: 1 }}>
                {result.platform_name_ar}
              </p>
              {result.is_affiliate && (
                <span className="badge badge-gold" style={{ fontSize: 9, marginTop: 3 }}>شريك معتمد</span>
              )}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {result.is_redirect_only && (
              <span className="badge badge-blue" style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 3 }}>
                <Zap size={9} />{result.redirect_label_ar ?? 'توجيه مباشر'}
              </span>
            )}
            <button onClick={toggleFavorite} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
              <Heart size={17} fill={isFav ? '#C9A84C' : 'none'} color={isFav ? '#C9A84C' : '#ccc'} />
            </button>
          </div>
        </div>

        {/* Product name */}
        <h3 style={{ fontSize: 14, fontWeight: 600, color: '#2D2D2D', lineHeight: 1.5, margin: '0 0 12px' }}>
          {result.product_name_ar}
        </h3>

        {/* ===== PRICE SECTION ===== */}
        {hasPrice ? (
          <div style={{
            background: 'linear-gradient(135deg, rgba(27,94,59,0.05), rgba(27,94,59,0.02))',
            border: '1px solid rgba(27,94,59,0.12)',
            borderRadius: 12, padding: '12px 14px', marginBottom: 10,
          }}>
            {/* Base price row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
              <span style={{ fontSize: 12, color: '#888' }}>سعر المنتج</span>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#2D2D2D', direction: 'ltr' }}>
                {formatPriceAr(result.base_price!)} ر.س
              </span>
            </div>
            {/* Delivery fee */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 12, color: '#888', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Truck size={11} /> التوصيل
              </span>
              <span style={{ fontSize: 13, fontWeight: 500, color: result.delivery_fee === 0 ? '#1B5E3B' : '#666' }}>
                {result.delivery_fee === 0 ? 'مجاني ✓' : `+ ${formatPriceAr(result.delivery_fee!)} ر.س`}
              </span>
            </div>
            {/* Divider */}
            <div style={{ height: 1, background: 'rgba(27,94,59,0.1)', margin: '0 0 8px' }} />
            {/* Total */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#1B5E3B' }}>الإجمالي</span>
              <span style={{ fontSize: 22, fontWeight: 900, color: '#1B5E3B', direction: 'ltr' }}>
                {formatPriceAr(result.total_price!)} ر.س
              </span>
            </div>
          </div>
        ) : (
          <div style={{
            background: 'rgba(0,0,0,0.03)', borderRadius: 10, padding: '10px 14px',
            marginBottom: 10, textAlign: 'center',
          }}>
            <p style={{ fontSize: 13, color: '#999', margin: 0 }}>السعر متاح عند زيارة المنصة</p>
          </div>
        )}

        {/* ===== DISCLAIMER ===== */}
        {hasPrice && lastVerified && (
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: 5,
            padding: '6px 10px', background: 'rgba(0,0,0,0.025)',
            borderRadius: 8, marginBottom: 10,
          }}>
            <AlertCircle size={11} color="#aaa" style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: 10, color: '#aaa', margin: 0, lineHeight: 1.5 }}>
              آخر تحقق: {relativeTimeAr(lastVerified)}
              {priceConf === 'low' && ' · الثقة: منخفضة'}
              {priceConf === 'medium' && ' · الثقة: متوسطة'}
              {' · السعر قد يتغير — تحقق عند الشراء'}
            </p>
          </div>
        )}

        {/* Delivery time + stock */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
          {result.delivery_time_text && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#666' }}>
              <Clock size={11} color="#1B5E3B" />{result.delivery_time_text}
            </div>
          )}
          {result.in_stock !== null && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11 }}>
              {result.in_stock
                ? <><CheckCircle size={11} color="#1B5E3B" /><span style={{ color: '#1B5E3B' }}>متوفر</span></>
                : <><AlertCircle size={11} color="#dc2626" /><span style={{ color: '#dc2626' }}>غير متوفر</span></>}
            </div>
          )}
        </div>
      </div>

      {/* CTA Buttons */}
      <div style={{ padding: '0 16px 16px', display: 'flex', gap: 8 }}>
        <a
          href={result.redirect_url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          id={`buy-btn-${result.id}`}
          style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            background: 'linear-gradient(135deg, #1B5E3B, #2D7A52)',
            color: '#fff', fontWeight: 700, fontSize: 14,
            padding: '11px 12px', borderRadius: 10, textDecoration: 'none',
            transition: 'opacity 0.2s', boxShadow: '0 3px 12px rgba(27,94,59,0.25)',
          }}
        >
          <ExternalLink size={14} />
          {hasPrice ? 'افتح للشراء' : 'تحقق من السعر'}
        </a>

        {/* Add to basket — only for priced products */}
        {hasPrice && (
          <button
            onClick={handleAddToBasket}
            id={`basket-btn-${result.id}`}
            title="أضف للسلة"
            style={{
              padding: '11px 12px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: isInBasket ? 'rgba(201,168,76,0.15)' : 'rgba(27,94,59,0.08)',
              color: isInBasket ? '#A07830' : '#1B5E3B',
              transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 5,
              fontSize: 12, fontWeight: 600, flexShrink: 0,
            }}
          >
            <ShoppingBasket size={15} />
            {isInBasket ? '✓' : 'سلة'}
          </button>
        )}
      </div>
      {/* Report price link */}
      <div style={{ padding: '0 16px 12px', textAlign: 'center' }}>
        <button onClick={() => setShowReport(true)} style={{
          background: 'none', border: 'none', cursor: 'pointer', fontSize: 11,
          color: '#bbb', display: 'inline-flex', alignItems: 'center', gap: 4,
          fontFamily: 'inherit',
        }}>
          <Flag size={10} /> أبلغ عن سعر مختلف
        </button>
      </div>
      {showReport && (
        <PriceReportModal
          productId={result.id}
          platformId={result.platform_id}
          productName={result.product_name_ar}
          onClose={() => setShowReport(false)}
        />
      )}
    </div>
  )
}
