'use client'
import Link from 'next/link'
import Image from 'next/image'
import { X, Share2, Globe, Mail } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer style={{
      background: 'linear-gradient(180deg, #0F3D26 0%, #081f14 100%)',
      borderTop: '1px solid rgba(201,168,76,0.2)',
      color: 'rgba(255,255,255,0.75)',
      paddingTop: 56, paddingBottom: 32,
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 40, marginBottom: 48,
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <Image src="/logo.png" alt="دلال" width={36} height={36}
                style={{ borderRadius: 8, objectFit: 'contain' }} />
              <span style={{ fontWeight: 800, fontSize: 20, color: '#C9A84C' }}>دلال</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: 'rgba(255,255,255,0.6)', maxWidth: 260 }}>
              خبير السوق الذي يجد لك الأفضل. قارن أسعار أكبر منصات التسوق السعودية في مكان واحد.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              {[X, Share2, Globe].map((Icon, i) => (
                <a key={i} href="#" style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: 36, height: 36, borderRadius: 10,
                  background: 'rgba(201,168,76,0.1)',
                  border: '1px solid rgba(201,168,76,0.2)',
                  color: '#C9A84C', transition: 'all 0.2s',
                }}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ color: '#C9A84C', fontWeight: 700, fontSize: 15, marginBottom: 20 }}>روابط سريعة</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { href: '/', label: 'الرئيسية' },
                { href: '/search', label: 'البحث' },
                { href: '/favorites', label: 'المفضلة' },
                { href: '/history', label: 'السجل' },
                { href: '/location', label: 'الموقع' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{
                    color: 'rgba(255,255,255,0.65)', fontSize: 14, textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 style={{ color: '#C9A84C', fontWeight: 700, fontSize: 15, marginBottom: 20 }}>الفئات</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'إلكترونيات', cat: 'electronics' },
                { label: 'بقالة', cat: 'grocery' },
                { label: 'مطاعم', cat: 'food' },
                { label: 'صيدليات', cat: 'pharmacy' },
                { label: 'أزياء', cat: 'fashion' },
              ].map((c) => (
                <li key={c.cat}>
                  <Link href={`/search?cat=${c.cat}`} style={{
                    color: 'rgba(255,255,255,0.65)', fontSize: 14, textDecoration: 'none',
                  }}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h3 style={{ color: '#C9A84C', fontWeight: 700, fontSize: 15, marginBottom: 20 }}>قانوني</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { href: '/privacy', label: 'سياسة الخصوصية' },
                { href: '/terms', label: 'الشروط والأحكام' },
                { href: '/about', label: 'عن دلال' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={{
                    color: 'rgba(255,255,255,0.65)', fontSize: 14, textDecoration: 'none',
                  }}>{l.label}</Link>
                </li>
              ))}
            </ul>
            <a href="mailto:contact@dalal.sa" style={{
              display: 'flex', alignItems: 'center', gap: 8,
              color: 'rgba(255,255,255,0.65)', fontSize: 13, textDecoration: 'none',
              marginTop: 20,
            }}>
              <Mail size={14} color="#C9A84C" />
              contact@dalal.sa
            </a>
          </div>
        </div>

        {/* Divider + copyright */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: 24,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
        }}>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>
            © {year} دلال — جميع الحقوق محفوظة
          </p>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
            دلال لا تبيع — فقط تقارن وتوجه للمتجر الرسمي
          </p>
        </div>
      </div>
    </footer>
  )
}
