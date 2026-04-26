'use client'
import { useState } from 'react'
import { Phone, Mail, ArrowRight, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useAuthStore } from '@/store/auth.store'
import { useRouter } from 'next/navigation'

type Tab = 'phone' | 'email'
type Step = 'input' | 'otp'

const TEST_OTP = '000000'

export default function LoginPage() {
  const [tab, setTab] = useState<Tab>('phone')
  const [step, setStep] = useState<Step>('input')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const { login } = useAuthStore()
  const router = useRouter()

  async function handleSendOTP(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const val = tab === 'phone' ? phone : email
    if (!val.trim()) {
      setError(tab === 'phone' ? 'أدخل رقم الجوال' : 'أدخل البريد الإلكتروني')
      return
    }
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1200)) // simulate API
    setIsLoading(false)
    setStep('otp')
    setSuccess('تم إرسال رمز التحقق — رمز الاختبار: 000000')
  }

  async function handleVerifyOTP(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (otp !== TEST_OTP) {
      setError('رمز التحقق غير صحيح. رمز الاختبار: 000000')
      return
    }
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    login({
      id: `user_${Date.now()}`,
      phone: tab === 'phone' ? phone : undefined,
      email: tab === 'email' ? email : undefined,
    })
    router.push('/')
  }

  return (
    <main style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--gradient-hero)', padding: 24,
    }}>
      <div style={{
        background: '#fff', borderRadius: 24, padding: '40px 40px 48px',
        width: '100%', maxWidth: 440,
        boxShadow: '0 24px 80px rgba(0,0,0,0.2)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Image src="/logo.png" alt="دلال" width={56} height={56}
            style={{ borderRadius: 14, objectFit: 'contain', marginBottom: 12 }} />
          <h1 style={{ fontWeight: 900, fontSize: 24, color: '#1B5E3B' }}>أهلاً بك في دلال</h1>
          <p style={{ fontSize: 14, color: '#888', marginTop: 4 }}>
            {step === 'input' ? 'سجّل دخولك لحفظ مفضلتك وتاريخ بحثك' : 'أدخل رمز التحقق المُرسل'}
          </p>
        </div>

        {/* Tabs */}
        {step === 'input' && (
          <div style={{ display: 'flex', background: 'rgba(27,94,59,0.06)', borderRadius: 12, padding: 4, marginBottom: 24 }}>
            {(['phone', 'email'] as Tab[]).map((t) => (
              <button key={t} onClick={() => { setTab(t); setError('') }} style={{
                flex: 1, padding: '10px', borderRadius: 10, border: 'none', cursor: 'pointer',
                fontFamily: 'inherit', fontSize: 14, fontWeight: 600,
                background: tab === t ? '#1B5E3B' : 'transparent',
                color: tab === t ? '#fff' : '#666',
                transition: 'all 0.2s',
              }}>
                {t === 'phone' ? 'رقم الجوال' : 'البريد الإلكتروني'}
              </button>
            ))}
          </div>
        )}

        {/* Step 1: Input */}
        {step === 'input' && (
          <form onSubmit={handleSendOTP} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ position: 'relative' }}>
              {tab === 'phone' ? (
                <Phone size={18} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: '#1B5E3B' }} />
              ) : (
                <Mail size={18} style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: '#1B5E3B' }} />
              )}
              <input
                id="auth-input"
                type={tab === 'phone' ? 'tel' : 'email'}
                value={tab === 'phone' ? phone : email}
                onChange={(e) => tab === 'phone' ? setPhone(e.target.value) : setEmail(e.target.value)}
                placeholder={tab === 'phone' ? '05XXXXXXXX' : 'example@email.com'}
                className="input-base"
                style={{ paddingRight: 44, direction: 'ltr', textAlign: 'right' }}
              />
            </div>

            {error && (
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', color: '#dc2626', fontSize: 13 }}>
                <AlertCircle size={14} /> {error}
              </div>
            )}

            <button id="send-otp-btn" type="submit" className="btn-primary" disabled={isLoading}
              style={{ width: '100%', justifyContent: 'center', opacity: isLoading ? 0.7 : 1 }}>
              {isLoading ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : null}
              {isLoading ? 'جاري الإرسال...' : 'إرسال رمز التحقق'}
            </button>

            {/* Divider */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '4px 0' }}>
              <div style={{ flex: 1, height: 1, background: 'rgba(0,0,0,0.08)' }} />
              <span style={{ fontSize: 12, color: '#aaa' }}>أو</span>
              <div style={{ flex: 1, height: 1, background: 'rgba(0,0,0,0.08)' }} />
            </div>

            {/* OAuth stubs */}
            {[
              { label: 'تسجيل بـ Google', emoji: 'G' },
              { label: 'تسجيل بـ Apple', emoji: '🍎' },
            ].map((o) => (
              <button key={o.label} type="button" className="btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
                <span style={{ fontWeight: 700 }}>{o.emoji}</span>
                {o.label}
              </button>
            ))}
          </form>
        )}

        {/* Step 2: OTP */}
        {step === 'otp' && (
          <form onSubmit={handleVerifyOTP} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {success && (
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', color: '#1B5E3B', fontSize: 13, background: 'rgba(27,94,59,0.06)', borderRadius: 10, padding: '10px 14px' }}>
                <CheckCircle size={14} style={{ flexShrink: 0, marginTop: 2 }} /> {success}
              </div>
            )}
            <input
              id="otp-input"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              placeholder="------"
              className="input-base"
              style={{ textAlign: 'center', fontSize: 28, letterSpacing: 12, direction: 'ltr', fontWeight: 800, color: '#1B5E3B' }}
            />
            {error && (
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', color: '#dc2626', fontSize: 13 }}>
                <AlertCircle size={14} /> {error}
              </div>
            )}
            <button id="verify-otp-btn" type="submit" className="btn-primary" disabled={isLoading || otp.length < 6}
              style={{ width: '100%', justifyContent: 'center', opacity: (isLoading || otp.length < 6) ? 0.7 : 1 }}>
              {isLoading ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : null}
              {isLoading ? 'جاري التحقق...' : 'تحقق من الرمز'}
            </button>
            <button type="button" onClick={() => { setStep('input'); setOtp(''); setError(''); setSuccess('') }}
              className="btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
              <ArrowRight size={16} style={{ transform: 'scaleX(-1)' }} />
              تغيير الرقم
            </button>
          </form>
        )}

        <p style={{ textAlign: 'center', marginTop: 24, fontSize: 12, color: '#bbb' }}>
          بالمتابعة، أنت توافق على{' '}
          <Link href="/terms" style={{ color: '#1B5E3B' }}>الشروط والأحكام</Link>
          {' '}و{' '}
          <Link href="/privacy" style={{ color: '#1B5E3B' }}>سياسة الخصوصية</Link>
        </p>
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </main>
  )
}
