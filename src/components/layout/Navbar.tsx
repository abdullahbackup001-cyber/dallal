'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, MapPin, Heart, History, LogIn, Menu, X, Globe } from 'lucide-react'
import { useLocationStore } from '@/store/location.store'
import { useAuthStore } from '@/store/auth.store'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState<'ar' | 'en'>('ar')
  const [searchVal, setSearchVal] = useState('')
  const { cityId } = useLocationStore()
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()

  const cityLabels: Record<string, string> = {
    riyadh: 'الرياض', jeddah: 'جدة', makkah: 'مكة',
    madinah: 'المدينة', dammam: 'الدمام', khobar: 'الخبر',
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (searchVal.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchVal.trim())}`)
      setSearchVal('')
    }
  }

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(15, 61, 38, 0.97)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(201,168,76,0.2)',
      boxShadow: '0 2px 20px rgba(0,0,0,0.15)',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 16, height: 68 }}>

        {/* Logo */}
        <Link href="/" style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Image src="/logo.png" alt="دلال" width={40} height={40}
            style={{ borderRadius: 10, objectFit: 'contain' }} />
          <span style={{
            fontWeight: 800, fontSize: 22, color: '#C9A84C',
            letterSpacing: '-0.3px',
          }}>دلال</span>
        </Link>

        {/* Mini search — hidden on mobile */}
        <form onSubmit={handleSearch} style={{
          flex: 1, maxWidth: 480, display: 'flex', alignItems: 'center', gap: 8,
        }} className="hidden-mobile">
          <div style={{ position: 'relative', flex: 1 }}>
            <input
              id="navbar-search"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="ابحث..."
              style={{
                width: '100%', padding: '10px 16px 10px 44px',
                borderRadius: 12, border: '1.5px solid rgba(201,168,76,0.3)',
                background: 'rgba(255,255,255,0.08)', color: '#fff',
                fontFamily: 'inherit', fontSize: 14, outline: 'none',
              }}
            />
            <Search size={16} style={{
              position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
              color: '#C9A84C', pointerEvents: 'none',
            }} />
          </div>
          <button type="submit" className="btn-primary" style={{
            padding: '10px 20px', fontSize: 14, borderRadius: 10,
          }}>بحث</button>
        </form>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="hidden-mobile">
          {/* Location */}
          <Link href="/location" style={{
            display: 'flex', alignItems: 'center', gap: 6,
            color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: 500,
            padding: '8px 12px', borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.1)',
            textDecoration: 'none', transition: 'all 0.2s',
          }}>
            <MapPin size={15} color="#C9A84C" />
            {cityLabels[cityId] ?? 'الرياض'}
          </Link>

          {/* Lang toggle */}
          <button
            id="lang-toggle"
            onClick={() => setLang(l => l === 'ar' ? 'en' : 'ar')}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              color: 'rgba(255,255,255,0.7)', fontSize: 13,
              padding: '8px 12px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)',
              background: 'transparent', cursor: 'pointer', fontFamily: 'inherit',
            }}
          >
            <Globe size={15} />
            {lang === 'ar' ? 'EN' : 'عر'}
          </button>

          {isAuthenticated ? (
            <>
              <Link href="/favorites" style={{ color: 'rgba(255,255,255,0.7)', display: 'flex', padding: 8, borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', textDecoration: 'none' }}>
                <Heart size={18} />
              </Link>
              <Link href="/history" style={{ color: 'rgba(255,255,255,0.7)', display: 'flex', padding: 8, borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', textDecoration: 'none' }}>
                <History size={18} />
              </Link>
            </>
          ) : (
            <Link href="/login" style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'linear-gradient(135deg, #A07830, #C9A84C)',
              color: '#1a1a1a', fontSize: 13, fontWeight: 700,
              padding: '9px 18px', borderRadius: 10, textDecoration: 'none',
            }}>
              <LogIn size={15} />
              دخول
            </Link>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none', background: 'none', border: 'none',
            color: '#fff', cursor: 'pointer', padding: 8,
          }}
          className="show-mobile"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(15,61,38,0.99)', padding: '16px 24px 24px',
          borderTop: '1px solid rgba(201,168,76,0.15)',
          display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8 }}>
            <input
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="ابحث..."
              style={{
                flex: 1, padding: '12px 16px', borderRadius: 12,
                border: '1.5px solid rgba(201,168,76,0.3)',
                background: 'rgba(255,255,255,0.08)', color: '#fff',
                fontFamily: 'inherit', fontSize: 15, outline: 'none',
              }}
            />
            <button type="submit" className="btn-primary" style={{ padding: '12px 20px', borderRadius: 12 }}>
              <Search size={18} />
            </button>
          </form>
          <Link href="/location" onClick={() => setMenuOpen(false)} style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <MapPin size={16} color="#C9A84C" /> {cityLabels[cityId] ?? 'الرياض'}
          </Link>
          <Link href="/favorites" onClick={() => setMenuOpen(false)} style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <Heart size={16} color="#C9A84C" /> المفضلة
          </Link>
          <Link href="/login" onClick={() => setMenuOpen(false)} style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 0' }}>
            <LogIn size={16} color="#C9A84C" /> تسجيل الدخول
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
