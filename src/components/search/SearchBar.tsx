'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, ChevronDown } from 'lucide-react'

const CATEGORIES = [
  { value: 'all', label: 'جميع الفئات', emoji: '🛍️' },
  { value: 'electronics', label: 'إلكترونيات', emoji: '📱' },
  { value: 'grocery', label: 'بقالة', emoji: '🛒' },
  { value: 'food', label: 'مطاعم', emoji: '🍽️' },
  { value: 'pharmacy', label: 'صيدليات', emoji: '💊' },
  { value: 'fashion', label: 'أزياء', emoji: '👗' },
  { value: 'books', label: 'كتب', emoji: '📚' },
  { value: 'home', label: 'منزل', emoji: '🏠' },
]

interface Props {
  initialQuery?: string
  initialCategory?: string
  size?: 'hero' | 'compact'
}

export default function SearchBar({ initialQuery = '', initialCategory = 'all', size = 'hero' }: Props) {
  const [query, setQuery] = useState(initialQuery)
  const [category, setCategory] = useState(initialCategory)
  const [catOpen, setCatOpen] = useState(false)
  const router = useRouter()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    router.push(`/search?q=${encodeURIComponent(query.trim())}&cat=${category}`)
  }

  const selectedCat = CATEGORIES.find((c) => c.value === category) ?? CATEGORIES[0]
  const isHero = size === 'hero'

  return (
    <form onSubmit={handleSubmit} style={{
      display: 'flex', alignItems: 'center', gap: 10,
      background: '#fff',
      borderRadius: isHero ? 20 : 14,
      boxShadow: isHero ? '0 8px 40px rgba(27,94,59,0.18), 0 2px 8px rgba(0,0,0,0.08)' : 'var(--shadow-card)',
      border: '2px solid rgba(27,94,59,0.1)',
      padding: isHero ? '8px 8px 8px 20px' : '6px 6px 6px 14px',
      position: 'relative', width: '100%',
    }}>
      {/* Category dropdown */}
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <button
          id="category-dropdown-btn"
          type="button"
          onClick={() => setCatOpen(!catOpen)}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: isHero ? '10px 14px' : '8px 10px',
            borderRadius: isHero ? 14 : 10,
            background: 'rgba(27,94,59,0.06)',
            border: '1.5px solid rgba(27,94,59,0.1)',
            cursor: 'pointer', fontFamily: 'inherit',
            fontSize: isHero ? 15 : 13, fontWeight: 600, color: '#1B5E3B',
            whiteSpace: 'nowrap',
          }}
        >
          <span>{selectedCat.emoji}</span>
          <span>{selectedCat.label}</span>
          <ChevronDown size={14} style={{ transition: '0.2s', transform: catOpen ? 'rotate(180deg)' : 'none' }} />
        </button>

        {catOpen && (
          <div style={{
            position: 'absolute', top: 'calc(100% + 8px)', right: 0,
            background: '#fff', borderRadius: 16,
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)', border: '1px solid rgba(27,94,59,0.1)',
            zIndex: 100, minWidth: 200, overflow: 'hidden',
          }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => { setCategory(cat.value); setCatOpen(false) }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                  padding: '12px 16px', background: category === cat.value ? 'rgba(27,94,59,0.08)' : 'transparent',
                  border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                  fontSize: 14, color: category === cat.value ? '#1B5E3B' : '#333',
                  fontWeight: category === cat.value ? 700 : 400,
                  textAlign: 'right', transition: 'background 0.15s',
                }}
              >
                <span style={{ fontSize: 18 }}>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div style={{ width: 1, height: 32, background: 'rgba(27,94,59,0.12)', flexShrink: 0 }} />

      {/* Text input */}
      <input
        id="main-search-input"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحث عن منتج، وجبة، أو خدمة..."
        style={{
          flex: 1, border: 'none', outline: 'none',
          fontFamily: 'inherit', fontSize: isHero ? 16 : 14,
          color: '#2D2D2D', background: 'transparent',
          padding: '4px 0',
        }}
      />

      {/* Search icon indicator */}
      <Search size={isHero ? 18 : 16} style={{ color: 'rgba(27,94,59,0.3)', flexShrink: 0 }} />

      {/* Submit button */}
      <button
        id="search-submit-btn"
        type="submit"
        className="btn-primary"
        style={{
          padding: isHero ? '14px 28px' : '10px 20px',
          fontSize: isHero ? 16 : 14,
          borderRadius: isHero ? 14 : 10,
          flexShrink: 0,
        }}
      >
        قارن الأسعار
      </button>

      {/* Overlay to close dropdown */}
      {catOpen && (
        <div
          onClick={() => setCatOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 99 }}
        />
      )}
    </form>
  )
}
