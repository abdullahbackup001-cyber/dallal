import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SearchBar from '@/components/search/SearchBar'
import Link from 'next/link'
import {
  Smartphone, ShoppingCart, Utensils, Pill, Shirt, BookOpen, Home, Search,
  ArrowLeft, Star, Zap, Shield, TrendingDown, CheckCircle,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'دلال | قارن أسعار السوق السعودي',
  description: 'خبير السوق الذي يجد لك الأفضل. قارن أسعار أمازون ونون وجرير وإكسترا وغيرها في مكان واحد.',
}

const CATEGORIES = [
  { icon: Smartphone, label: 'إلكترونيات', cat: 'electronics', color: '#1B5E3B', bg: 'rgba(27,94,59,0.08)' },
  { icon: ShoppingCart, label: 'بقالة', cat: 'grocery', color: '#2D7A52', bg: 'rgba(45,122,82,0.08)' },
  { icon: Utensils, label: 'مطاعم', cat: 'food', color: '#A07830', bg: 'rgba(160,120,48,0.08)' },
  { icon: Pill, label: 'صيدليات', cat: 'pharmacy', color: '#1B5E3B', bg: 'rgba(27,94,59,0.08)' },
  { icon: Shirt, label: 'أزياء', cat: 'fashion', color: '#C9A84C', bg: 'rgba(201,168,76,0.08)' },
  { icon: BookOpen, label: 'كتب', cat: 'books', color: '#2D7A52', bg: 'rgba(45,122,82,0.08)' },
  { icon: Home, label: 'منزل', cat: 'home', color: '#A07830', bg: 'rgba(160,120,48,0.08)' },
  { icon: Search, label: 'كل الفئات', cat: 'all', color: '#2D2D2D', bg: 'rgba(45,45,45,0.06)' },
]

const PLATFORMS = [
  { name_ar: 'أمازون', id: 'amazon_sa', color: '#FF9900' },
  { name_ar: 'نون', id: 'noon_sa', color: '#FEEE00' },
  { name_ar: 'جرير', id: 'jarir', color: '#005BAA' },
  { name_ar: 'إكسترا', id: 'extra', color: '#E31837' },
  { name_ar: 'لولو', id: 'lulu_sa', color: '#1B5E3B' },
  { name_ar: 'هنقرستيشن', id: 'hungerstation_sa', color: '#FF3008' },
]

const HOW_STEPS = [
  { step: '١', title: 'ابحث', desc: 'أدخل اسم المنتج أو الخدمة بالعربي أو الإنجليزي', icon: Search, color: '#1B5E3B' },
  { step: '٢', title: 'قارن', desc: 'دلال يقارن الأسعار عبر جميع المنصات السعودية الكبرى تلقائياً', icon: TrendingDown, color: '#C9A84C' },
  { step: '٣', title: 'اشترِ', desc: 'اختر العرض الأفضل واضغط للانتقال مباشرة للمتجر الرسمي', icon: CheckCircle, color: '#2D7A52' },
]

const POPULAR = [
  'آيفون 16', 'سامسونج S25', 'لابتوب ديل', 'برجر كنق', 'أرز بسمتي 5 كيلو',
  'ايرباد برو', 'بلاي ستيشن 5', 'فيتامين د',
]

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ===== HERO ===== */}
      <section style={{
        background: 'var(--gradient-hero)',
        minHeight: '85vh', display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden',
        paddingTop: 80, paddingBottom: 80,
      }}>
        {/* Decorative blobs */}
        <div style={{
          position: 'absolute', top: -120, left: -120,
          width: 500, height: 500, borderRadius: '50%',
          background: 'rgba(201,168,76,0.06)', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -80, right: -80,
          width: 400, height: 400, borderRadius: '50%',
          background: 'rgba(201,168,76,0.04)', pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
          {/* Badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)',
              borderRadius: 40, padding: '8px 20px',
              color: '#C9A84C', fontSize: 14, fontWeight: 600,
            }}>
              <Star size={14} fill="#C9A84C" color="#C9A84C" />
              مقارنة أسعار ذكية للسوق السعودي
              <Star size={14} fill="#C9A84C" color="#C9A84C" />
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up" style={{
            textAlign: 'center', color: '#fff',
            fontSize: 'clamp(32px, 5vw, 64px)',
            fontWeight: 900, lineHeight: 1.2,
            marginBottom: 20, letterSpacing: '-0.5px',
          }}>
            خبير السوق الذي{' '}
            <span className="text-gradient-gold">يجد لك الأفضل</span>
          </h1>

          <p className="animate-fade-in-up delay-200" style={{
            textAlign: 'center', color: 'rgba(255,255,255,0.75)',
            fontSize: 'clamp(16px, 2vw, 20px)', maxWidth: 600, margin: '0 auto 48px',
            lineHeight: 1.7,
          }}>
            ابحث مرة واحدة — دلال يقارن أسعار أمازون ونون وجرير وإكسترا ولولو وأكثر من ٢٠ منصة سعودية
          </p>

          {/* Search bar */}
          <div className="animate-fade-in-up delay-300" style={{ maxWidth: 760, margin: '0 auto 32px' }}>
            <SearchBar size="hero" />
          </div>

          {/* Popular searches */}
          <div className="animate-fade-in-up delay-400" style={{
            display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center',
          }}>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, lineHeight: '30px' }}>بحث شائع:</span>
            {POPULAR.map((term) => (
              <Link
                key={term}
                href={`/search?q=${encodeURIComponent(term)}`}
                style={{
                  padding: '6px 14px', borderRadius: 20,
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'rgba(255,255,255,0.8)', fontSize: 13,
                  textDecoration: 'none', transition: 'all 0.2s',
                }}
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section style={{
        background: '#fff', borderBottom: '1px solid rgba(27,94,59,0.08)',
        padding: '24px 0',
      }}>
        <div className="container" style={{
          display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap',
        }}>
          {[
            { value: '+٢٠', label: 'منصة تسوق' },
            { value: 'مجاني', label: 'استخدام دلال' },
            { value: 'فوري', label: 'مقارنة الأسعار' },
            { value: '١٠٠٪', label: 'متاجر رسمية' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 24, fontWeight: 900, color: '#1B5E3B' }}>{stat.value}</p>
              <p style={{ fontSize: 13, color: '#888' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CATEGORY GRID ===== */}
      <section className="section" style={{ background: 'var(--dalal-offwhite)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, color: '#1B5E3B', marginBottom: 8 }}>
            تسوق حسب الفئة
          </h2>
          <p style={{ textAlign: 'center', color: '#888', marginBottom: 40, fontSize: 15 }}>
            اختر الفئة التي تبحث عنها وسنجد لك الأفضل
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
            gap: 16,
          }}>
            {CATEGORIES.map(({ icon: Icon, label, cat, color, bg }) => (
              <Link
                key={cat}
                href={`/search?cat=${cat}`}
                style={{ textDecoration: 'none' }}
              >
                <div className="card" style={{
                  padding: '24px 16px', textAlign: 'center', cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 16,
                    background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={24} color={color} strokeWidth={1.8} />
                  </div>
                  <span style={{ fontWeight: 700, fontSize: 14, color: '#2D2D2D' }}>{label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, color: '#1B5E3B', marginBottom: 8 }}>
            كيف يعمل دلال؟
          </h2>
          <p style={{ textAlign: 'center', color: '#888', marginBottom: 56, fontSize: 15 }}>
            ثلاث خطوات بسيطة للحصول على أفضل سعر
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 32, position: 'relative',
          }}>
            {HOW_STEPS.map(({ step, title, desc, icon: Icon, color }, idx) => (
              <div key={step} style={{ textAlign: 'center', position: 'relative' }}>
                {/* Arrow between steps */}
                {idx < HOW_STEPS.length - 1 && (
                  <div style={{
                    position: 'absolute', left: -16, top: 40,
                    color: '#C9A84C', fontSize: 24,
                    display: 'none', // show on desktop via media query
                  }}>
                    <ArrowLeft size={20} />
                  </div>
                )}
                <div style={{
                  width: 80, height: 80, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${color}15, ${color}25)`,
                  border: `2px solid ${color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                  position: 'relative',
                }}>
                  <Icon size={32} color={color} strokeWidth={1.8} />
                  <span style={{
                    position: 'absolute', top: -10, right: -10,
                    background: color, color: '#fff',
                    width: 28, height: 28, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, fontWeight: 800,
                  }}>{step}</span>
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: '#2D2D2D', marginBottom: 12 }}>{title}</h3>
                <p style={{ fontSize: 14, color: '#888', lineHeight: 1.7, maxWidth: 280, margin: '0 auto' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PLATFORMS STRIP ===== */}
      <section style={{
        background: 'var(--gradient-hero)', padding: '48px 0',
      }}>
        <div className="container">
          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 24 }}>
            نقارن عبر أكبر منصات التسوق في السعودية
          </p>
          <div style={{
            display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap',
          }}>
            {PLATFORMS.map((p) => (
              <div key={p.id} style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 12, padding: '10px 20px',
                color: '#fff', fontWeight: 700, fontSize: 14,
                backdropFilter: 'blur(8px)',
              }}>
                {p.name_ar}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY DALAL ===== */}
      <section className="section" style={{ background: 'var(--dalal-offwhite)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, color: '#1B5E3B', marginBottom: 48 }}>
            لماذا دلال؟
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {[
              { icon: Zap, title: 'مقارنة فورية', desc: 'نقارن عشرات المنصات في ثوانٍ دون الحاجة لزيارة كل موقع', color: '#C9A84C' },
              { icon: Shield, title: 'متاجر رسمية فقط', desc: 'كل نقرة تأخذك للمتجر الرسمي المعتمد — لا وسطاء', color: '#1B5E3B' },
              { icon: TrendingDown, title: 'أفضل سعر دائماً', desc: 'نرتب النتائج بالأرخص أولاً ونحسب تكلفة التوصيل', color: '#2D7A52' },
              { icon: CheckCircle, title: 'مجاني تماماً', desc: 'دلال مجاني للمستخدم. نكسب فقط عند نجاح عملية شرائك', color: '#A07830' },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card" style={{ padding: 28 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: `${color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 16,
                }}>
                  <Icon size={22} color={color} />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, color: '#2D2D2D', marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 13, color: '#888', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section style={{
        background: 'linear-gradient(135deg, #A07830, #C9A84C)',
        padding: '64px 0',
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 32, fontWeight: 900, color: '#fff', marginBottom: 16 }}>
            ابدأ التوفير الآن
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginBottom: 32 }}>
            ابحث عن أي منتج وشاهد الفرق
          </p>
          <div style={{ maxWidth: 600, margin: '0 auto' }}>
            <SearchBar size="hero" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
