'use client'
import { useState, useEffect } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { MapPin, Loader2, CheckCircle } from 'lucide-react'
import { useLocationStore } from '@/store/location.store'
import type { City } from '@/types'
import axios from 'axios'
import { useRouter } from 'next/navigation'

export default function LocationPage() {
  const [cities, setCities] = useState<City[]>([])
  const [isDetecting, setIsDetecting] = useState(false)
  const [saved, setSaved] = useState(false)
  const { cityId, setCity, setCityId } = useLocationStore()
  const router = useRouter()

  useEffect(() => {
    axios.get('/api/location/cities').then((r) => setCities(r.data.cities ?? []))
  }, [])

  function handleSelect(city: City) {
    setCity(city)
    setSaved(true)
    setTimeout(() => { setSaved(false); router.push('/') }, 1200)
  }

  function detectGPS() {
    setIsDetecting(true)
    navigator.geolocation.getCurrentPosition(
      (_pos) => {
        setIsDetecting(false)
        // Default to Riyadh for MVP when GPS resolves
        const riyadh = cities.find((c) => c.id === 'riyadh')
        if (riyadh) handleSelect(riyadh)
      },
      () => { setIsDetecting(false) }
    )
  }

  return (
    <>
      <Navbar />
      <main style={{ minHeight: '80vh', background: 'var(--dalal-offwhite)', padding: '48px 0' }}>
        <div className="container" style={{ maxWidth: 560 }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{ width: 64, height: 64, borderRadius: 20, background: 'rgba(27,94,59,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <MapPin size={28} color="#1B5E3B" />
            </div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1B5E3B', marginBottom: 8 }}>اختر مدينتك</h1>
            <p style={{ color: '#888', fontSize: 14 }}>نستخدم موقعك لعرض أسعار التوصيل الصحيحة</p>
          </div>

          {/* GPS button */}
          <button onClick={detectGPS} disabled={isDetecting} className="btn-secondary" style={{ width: '100%', justifyContent: 'center', marginBottom: 24 }}>
            {isDetecting ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <MapPin size={18} />}
            {isDetecting ? 'جاري تحديد الموقع...' : 'استخدم موقعي الحالي'}
          </button>

          {/* Cities grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            {cities.map((city) => (
              <button key={city.id} onClick={() => handleSelect(city)} style={{
                padding: '16px 20px', borderRadius: 14, border: `2px solid ${cityId === city.id ? '#1B5E3B' : 'rgba(27,94,59,0.12)'}`,
                background: cityId === city.id ? 'rgba(27,94,59,0.08)' : '#fff',
                cursor: 'pointer', fontFamily: 'inherit', textAlign: 'right',
                transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{ fontWeight: cityId === city.id ? 700 : 500, fontSize: 15, color: cityId === city.id ? '#1B5E3B' : '#2D2D2D' }}>
                  {city.name_ar}
                </span>
                {cityId === city.id && <CheckCircle size={18} color="#1B5E3B" />}
              </button>
            ))}
          </div>

          {saved && (
            <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center', color: '#1B5E3B', fontWeight: 600 }}>
              <CheckCircle size={18} /> تم حفظ الموقع
            </div>
          )}
        </div>
      </main>
      <Footer />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </>
  )
}
