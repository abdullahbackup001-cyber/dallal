'use client'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Heart, ExternalLink, Trash2, LogIn } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import Link from 'next/link'

export default function FavoritesPage() {
  const { favorites, removeFavorite, isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return (
      <>
        <Navbar />
        <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--dalal-offwhite)' }}>
          <div style={{ textAlign: 'center' }}>
            <Heart size={56} color="rgba(27,94,59,0.2)" style={{ marginBottom: 16 }} />
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1B5E3B', marginBottom: 8 }}>المفضلة</h1>
            <p style={{ color: '#888', marginBottom: 24 }}>سجّل دخولك لحفظ المنتجات المفضلة</p>
            <Link href="/login" className="btn-primary" style={{ textDecoration: 'none' }}>
              <LogIn size={16} /> تسجيل الدخول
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
      <main style={{ minHeight: '80vh', background: 'var(--dalal-offwhite)', padding: '48px 0' }}>
        <div className="container">
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1B5E3B', marginBottom: 8 }}>المفضلة</h1>
          <p style={{ color: '#888', marginBottom: 32 }}>{favorites.length} منتج محفوظ</p>

          {favorites.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <Heart size={56} color="rgba(27,94,59,0.15)" style={{ marginBottom: 16 }} />
              <p style={{ color: '#aaa', fontSize: 15 }}>لا توجد منتجات محفوظة بعد</p>
              <Link href="/search" style={{ marginTop: 16, display: 'inline-block', color: '#1B5E3B', fontWeight: 600, textDecoration: 'none' }}>
                ابدأ البحث →
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
              {favorites.map((fav) => (
                <div key={fav.id} className="card" style={{ padding: 20 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: '#2D2D2D', marginBottom: 8, lineHeight: 1.4 }}>{fav.product_name}</h3>
                  <p style={{ fontSize: 12, color: '#aaa', marginBottom: 16 }}>
                    {new Date(fav.saved_at).toLocaleDateString('ar-SA')}
                  </p>
                  {fav.last_price && (
                    <p style={{ fontWeight: 800, fontSize: 18, color: '#1B5E3B', marginBottom: 16 }}>
                      <span style={{ direction: 'ltr', display: 'inline-block' }}>{fav.last_price.toFixed(2)}</span> ر.س
                    </p>
                  )}
                  <div style={{ display: 'flex', gap: 8 }}>
                    <a href={fav.product_url} target="_blank" rel="noopener noreferrer" style={{
                      flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                      background: '#1B5E3B', color: '#fff', borderRadius: 10, padding: '10px',
                      textDecoration: 'none', fontSize: 13, fontWeight: 600,
                    }}>
                      <ExternalLink size={14} /> فتح
                    </a>
                    <button onClick={() => removeFavorite(fav.id)} style={{
                      padding: '10px 14px', borderRadius: 10, border: '1px solid rgba(220,38,38,0.2)',
                      background: 'rgba(220,38,38,0.06)', color: '#dc2626', cursor: 'pointer',
                    }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
