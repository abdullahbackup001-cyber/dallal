'use client'
import { useBasketStore } from '@/store/basket.store'
import { ShoppingBasket } from 'lucide-react'
import Link from 'next/link'

export default function FloatingBasket() {
  const { items } = useBasketStore()
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)

  if (totalItems === 0) return null

  return (
    <Link
      href="/basket"
      id="floating-basket-btn"
      style={{
        position: 'fixed',
        bottom: 28,
        left: 28, // RTL = bottom left
        zIndex: 200,
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'linear-gradient(135deg, #1B5E3B, #2D7A52)',
        color: '#fff',
        padding: '14px 20px',
        borderRadius: 50,
        boxShadow: '0 8px 32px rgba(27,94,59,0.4)',
        textDecoration: 'none',
        fontWeight: 700, fontSize: 15,
        transition: 'transform 0.2s, box-shadow 0.2s',
        animation: 'basketPop 0.3s ease',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(27,94,59,0.5)'
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(27,94,59,0.4)'
      }}
    >
      <ShoppingBasket size={20} />
      <span>سلة المقارنة</span>
      <span style={{
        background: '#C9A84C',
        color: '#1a1a1a',
        borderRadius: '50%',
        width: 24, height: 24,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: 900,
        flexShrink: 0,
      }}>
        {totalItems}
      </span>
      <style>{`
        @keyframes basketPop {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </Link>
  )
}
