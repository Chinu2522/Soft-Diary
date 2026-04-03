'use client'
import { useState } from 'react'
import { ENVELOPES, EnvelopeKey, DEFAULT_ALLOCATIONS } from '@/lib/types'

interface Props {
  diary: {
    data: { allocations: Record<EnvelopeKey, number>; transactions: any[] }
    getSpent: (k: EnvelopeKey) => number
    updateAllocations: (a: Record<EnvelopeKey, number>) => void
  }
}

export default function ResetBanner({ diary }: Props) {
  const [expanded, setExpanded] = useState(false)

  const totalLost = ENVELOPES.reduce((sum, env) => {
    const spent = diary.getSpent(env.key)
    const over = spent - diary.data.allocations[env.key]
    return sum + (over > 0 ? over : 0)
  }, 0)

  if (!expanded) return (
    <div
      onClick={() => setExpanded(true)}
      style={{ background: '#fff0f5', border: '1px solid #f5c8d4', borderRadius: 18, padding: '12px 14px', marginBottom: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}
    >
      <div style={{ fontSize: 24 }}>🌷</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'var(--font-playfair)', fontSize: 14, color: '#3a1a28' }}>Month ending soon</div>
        <div style={{ fontSize: 11, color: '#c090a0', fontFamily: 'var(--font-dm)' }}>tap to review & reset 🌸</div>
      </div>
      <div style={{ fontSize: 11, color: '#e07090', fontFamily: 'var(--font-dm)' }}>→</div>
    </div>
  )

  return (
    <div style={{ background: '#fff8fa', border: '1px solid #f5c8d4', borderRadius: 20, padding: 16, marginBottom: 14 }}>
      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 32, marginBottom: 6 }}>🌷</div>
        <div style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic', fontSize: 11, color: '#e0a0b0', marginBottom: 3 }}>the month is over, dear</div>
        <div style={{ fontFamily: 'var(--font-playfair)', fontSize: 20, color: '#3a1a28' }}>Time to let go 🎀</div>
        <div style={{ fontSize: 11, color: '#c090a0', fontFamily: 'var(--font-dm)', marginTop: 4, lineHeight: 1.6 }}>
          Unspent money floats away 🍃<br />Let's start fresh with a new heart.
        </div>
      </div>

      {totalLost > 0 && (
        <div style={{ background: 'white', border: '1px solid #f5c8c8', borderRadius: 14, padding: 12, textAlign: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 10, color: '#e09090', textTransform: 'uppercase', letterSpacing: '0.07em', fontFamily: 'var(--font-dm)', marginBottom: 4 }}>🕳 slipped away</div>
          <div style={{ fontFamily: 'var(--font-playfair)', fontSize: 24, color: '#cc4466' }}>₹{totalLost.toLocaleString()}</div>
          <div style={{ fontSize: 10, color: '#e0a0a0', fontFamily: 'var(--font-dm)', marginTop: 2 }}>it happens — be kinder next month 🌸</div>
        </div>
      )}

      <div className="section-label" style={{ marginBottom: 8 }}>next month's envelopes 🌼</div>
      {ENVELOPES.map(env => (
        <div key={env.key} className="alloc-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 10, background: env.bgLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{env.icon}</div>
            <div style={{ fontFamily: 'var(--font-dm)', fontSize: 13, fontWeight: 500, color: '#3a1a28' }}>{env.label}</div>
          </div>
          <div style={{ fontFamily: 'var(--font-dm)', fontSize: 13, fontWeight: 500, color: '#c06080' }}>₹{diary.data.allocations[env.key].toLocaleString()}</div>
        </div>
      ))}

      <button className="confirm-btn" style={{ marginTop: 12 }} onClick={() => {
        diary.updateAllocations({ ...diary.data.allocations })
        setExpanded(false)
      }}>
        begin fresh 🌸
      </button>
      <div onClick={() => setExpanded(false)} style={{ textAlign: 'center', fontSize: 11, color: '#d0a8b4', fontFamily: 'var(--font-dm)', marginTop: 8, cursor: 'pointer' }}>
        not yet ✏️
      </div>
    </div>
  )
}
