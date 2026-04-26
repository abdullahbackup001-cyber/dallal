'use client'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { History, Search, Trash2, LogIn } from 'lucide-react'
import { useAuthStore } from '@/store/auth.store'
import Link from 'next/link'

const CAT_LABELS: Record<string, string> = {
  all: 'الكل', electronics: 'إلكترونيات', grocery: 'بقالة',
  food: 'مطاعم', pharmacy: 'صيدليات', fashion: 'أزياء', books: 'كتب', home: 'منزل',
}

export default function HistoryPage() {
  const { searchHistory, clearHistory, isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return (
      <>
        <Navbar />
        <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--dalal-offwhite)' }}>
          <div style={{ textAlign: 'center' }}>
            <History size={56} color="rgba(27,94,59,0.2)" style={{ marginBottom: 16 }} />
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1B5E3B', marginBottom: 8 }}>سجل البحث</h1>
            <p style={{ color: '#888', marginBottom: 24 }}>سجّل دخولك لحفظ تاريخ بحثك</p>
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
        <div className="container" style={{ maxWidth: 680 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
            <div>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1B5E3B', marginBottom: 4 }}>سجل البحث</h1>
              <p style={{ color: '#888', fontSize: 13 }}>{searchHistory.length} عملية بحث</p>
            </div>
            {searchHistory.length > 0 && (
              <button onClick={clearHistory} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 16px', borderRadius: 10, border: '1px solid rgba(220,38,38,0.2)',
                background: 'rgba(220,38,38,0.06)', color: '#dc2626', cursor: 'pointer',
                fontFamily: 'inherit', fontSize: 13,
              }}>
                <Trash2 size={14} /> مسح السجل
              </button>
            )}
          </div>

          {searchHistory.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <History size={56} color="rgba(27,94,59,0.15)" style={{ marginBottom: 16 }} />
              <p style={{ color: '#aaa', fontSize: 15 }}>لا يوجد سجل بحث بعد</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {searchHistory.map((item, i) => (
                <div key={i} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Search size={16} color="#1B5E3B" />
                    <div>
                      <p style={{ fontWeight: 600, fontSize: 15, color: '#2D2D2D' }}>{item.query}</p>
                      <p style={{ fontSize: 11, color: '#aaa' }}>
                        {CAT_LABELS[item.category] ?? item.category} • {new Date(item.timestamp).toLocaleString('ar-SA')}
                      </p>
                    </div>
                  </div>
                  <Link href={`/search?q=${encodeURIComponent(item.query)}&cat=${item.category}`} style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '8px 14px', borderRadius: 10,
                    background: 'rgba(27,94,59,0.08)', color: '#1B5E3B',
                    textDecoration: 'none', fontSize: 13, fontWeight: 600, flexShrink: 0,
                  }}>
                    <Search size={13} /> بحث مجدداً
                  </Link>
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
