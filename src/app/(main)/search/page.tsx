'use client'
import { useEffect, useState, Suspense, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SearchBar from '@/components/search/SearchBar'
import ResultCard from '@/components/search/ResultCard'
import SkeletonCard from '@/components/search/SkeletonCard'
import { SlidersHorizontal, Loader2, SearchX, AlertCircle, Lightbulb } from 'lucide-react'
import type { SearchResult, SortOption } from '@/types'
import axios from 'axios'
import { useAuthStore } from '@/store/auth.store'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'cheapest', label: 'الأرخص' },
  { value: 'fastest', label: 'الأسرع' },
  { value: 'rated', label: 'الأعلى تقييمًا' },
]

type MatchQuality = 'exact' | 'fuzzy' | 'redirect_only' | 'none'

function SearchPageInner() {
  const params = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = params.get('cat') ?? 'all'
  const cityParam = params.get('city') ?? 'riyadh'

  const [results, setResults] = useState<SearchResult[]>([])
  const [alternatives, setAlternatives] = useState<SearchResult[]>([])
  const [matchQuality, setMatchQuality] = useState<MatchQuality>('none')
  const [isLoading, setIsLoading] = useState(false)
  const [sort, setSort] = useState<SortOption>('cheapest')
  const [error, setError] = useState<string | null>(null)
  const { addToHistory } = useAuthStore()

  const fetchResults = useCallback(async () => {
    if (!q) return
    setIsLoading(true)
    setError(null)
    addToHistory(q, cat)
    try {
      const res = await axios.get('/api/search', {
        params: { q, category: cat, city: cityParam, sort },
      })
      setResults(res.data.results ?? [])
      setAlternatives(res.data.alternatives ?? [])
      setMatchQuality(res.data.match_quality ?? 'none')
    } catch {
      setError('حدث خطأ أثناء البحث. حاول مجدداً.')
    } finally {
      setIsLoading(false)
    }
  }, [q, cat, cityParam, sort])

  useEffect(() => { fetchResults() }, [fetchResults])

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh', background: 'var(--dalal-offwhite)' }}>
        {/* Search header */}
        <div style={{ background: 'var(--gradient-hero)', padding: '28px 0' }}>
          <div className="container">
            <SearchBar initialQuery={q} initialCategory={cat} size="compact" />
          </div>
        </div>

        <div className="container" style={{ paddingTop: 28, paddingBottom: 64 }}>
          {/* Results header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 20, flexWrap: 'wrap', gap: 12,
          }}>
            <div>
              {q && (
                <h1 style={{ fontSize: 20, fontWeight: 700, color: '#1B5E3B', margin: 0 }}>
                  نتائج: <span style={{ color: '#C9A84C' }}>{q}</span>
                </h1>
              )}
              {!isLoading && results.length > 0 && (
                <p style={{ fontSize: 12, color: '#888', marginTop: 4 }}>
                  {results.length} نتيجة
                  {matchQuality === 'fuzzy' && (
                    <span style={{ color: '#A07830', marginRight: 8, fontWeight: 600 }}>
                      · تطابق تقريبي
                    </span>
                  )}
                </p>
              )}
            </div>

            {/* Sort */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <SlidersHorizontal size={15} color="#1B5E3B" />
              <span style={{ fontSize: 12, color: '#888' }}>ترتيب:</span>
              <div style={{ display: 'flex', gap: 6 }}>
                {SORT_OPTIONS.map((opt) => (
                  <button key={opt.value} id={`sort-${opt.value}`} onClick={() => setSort(opt.value)} style={{
                    padding: '7px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                    border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                    background: sort === opt.value ? '#1B5E3B' : 'rgba(27,94,59,0.08)',
                    color: sort === opt.value ? '#fff' : '#1B5E3B', transition: 'all 0.2s',
                  }}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Fuzzy match notice */}
          {matchQuality === 'fuzzy' && results.length > 0 && (
            <div style={{
              display: 'flex', gap: 8, alignItems: 'flex-start',
              background: 'rgba(160,120,48,0.06)', border: '1px solid rgba(160,120,48,0.2)',
              borderRadius: 12, padding: '10px 16px', marginBottom: 20, fontSize: 13, color: '#A07830',
            }}>
              <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
              <p style={{ margin: 0 }}>
                لم نجد تطابقاً مثالياً لـ «{q}». النتائج أدناه هي الأقرب — السعر مؤكد عند زيارة المتجر.
              </p>
            </div>
          )}

          {/* Loading skeletons */}
          {isLoading && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: 20,
            }}>
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Error */}
          {error && !isLoading && (
            <div style={{
              background: 'rgba(220,38,38,0.05)', border: '1px solid rgba(220,38,38,0.15)',
              borderRadius: 12, padding: '16px 20px', marginBottom: 24,
            }}>
              <p style={{ color: '#dc2626', fontWeight: 600, margin: 0 }}>{error}</p>
            </div>
          )}

          {/* Results grid */}
          {!isLoading && results.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: 20,
            }}>
              {results.map((result) => (
                <ResultCard key={result.id} result={result} query={q} />
              ))}
            </div>
          )}

          {/* Alternatives section */}
          {!isLoading && alternatives.length > 0 && (
            <div style={{ marginTop: 40 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <Lightbulb size={18} color="#C9A84C" />
                <h2 style={{ fontSize: 17, fontWeight: 700, color: '#2D2D2D', margin: 0 }}>
                  {results.length === 0
                    ? `لم نجد "${q}" — هل تقصد:`
                    : 'منتجات مشابهة'}
                </h2>
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 16,
              }}>
                {alternatives.slice(0, 6).map((result) => (
                  <ResultCard key={`alt-${result.id}`} result={result} query={q} />
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {!isLoading && !error && q && results.length === 0 && alternatives.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <SearchX size={64} color="rgba(27,94,59,0.15)" style={{ margin: '0 auto 20px' }} />
              <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2D2D2D', marginBottom: 8 }}>
                لم نجد نتائج لبحثك
              </h2>
              <p style={{ color: '#888', fontSize: 14, marginBottom: 24 }}>
                جرب كلمة بحث مختلفة أو تصفح الفئات
              </p>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                {['آيفون 15 برو', 'سامسونج S25', 'أرز بسمتي', 'فيتامين د', 'نايكي'].map((s) => (
                  <a key={s} href={`/search?q=${encodeURIComponent(s)}`} style={{
                    padding: '8px 14px', borderRadius: 20,
                    background: 'rgba(27,94,59,0.08)', color: '#1B5E3B',
                    textDecoration: 'none', fontSize: 13, fontWeight: 600,
                  }}>{s}</a>
                ))}
              </div>
            </div>
          )}

          {/* No query prompt */}
          {!q && !isLoading && (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <p style={{ color: '#888', fontSize: 16 }}>أدخل كلمة بحث للبدء</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader2 size={40} color="#1B5E3B" />
      </div>
    }>
      <SearchPageInner />
    </Suspense>
  )
}
