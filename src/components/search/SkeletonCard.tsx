export default function SkeletonCard() {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
        .skel { background: #e8e4dc; border-radius: 8px; animation: pulse 1.5s ease-in-out infinite; }
      `}</style>
      <div style={{ padding: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div className="skel" style={{ width: 36, height: 36, borderRadius: 10 }} />
          <div>
            <div className="skel" style={{ width: 80, height: 13, marginBottom: 5 }} />
            <div className="skel" style={{ width: 50, height: 10 }} />
          </div>
        </div>
        <div className="skel" style={{ width: '80%', height: 14, marginBottom: 16 }} />
        <div style={{ background: 'rgba(0,0,0,0.03)', borderRadius: 12, padding: 14, marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div className="skel" style={{ width: 60, height: 12 }} />
            <div className="skel" style={{ width: 80, height: 18 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <div className="skel" style={{ width: 60, height: 12 }} />
            <div className="skel" style={{ width: 50, height: 12 }} />
          </div>
          <div style={{ height: 1, background: '#e8e4dc', margin: '8px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="skel" style={{ width: 50, height: 14 }} />
            <div className="skel" style={{ width: 100, height: 22 }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <div className="skel" style={{ flex: 1, height: 40, borderRadius: 10 }} />
          <div className="skel" style={{ width: 60, height: 40, borderRadius: 10 }} />
        </div>
      </div>
    </div>
  )
}
