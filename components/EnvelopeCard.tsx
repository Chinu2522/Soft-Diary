'use client'
import { EnvelopeConfig } from '@/lib/types'

interface Props {
  config: EnvelopeConfig
  allocated: number
  spent: number
  rollover?: number
  onClick?: () => void
}

export default function EnvelopeCard({ config, allocated, spent, onClick }: Props) {
  const left = allocated - spent
  const pct = Math.min(100, Math.round((spent / allocated) * 100)) 
  const over = left < 0

  return (
    <div
      className={`envelope-card${over ? ' over' : ''}`}
      style={{ borderColor: over ? '#f5c8c8' : config.border }}
      onClick={onClick}
    >
      <div style={{ position: 'absolute', right: -12, top: -12, width: 52, height: 52, borderRadius: '50%', background: config.color, opacity: 0.1 }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <div style={{ width: 34, height: 34, borderRadius: 13, background: config.bgLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>
          {config.icon}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: '#3a1a28', fontFamily: 'var(--font-dm)' }}>{config.label}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: over ? '#cc4466' : config.color, fontFamily: 'var(--font-dm)' }}>
            {over ? `over! −₹${Math.abs(left).toLocaleString()}` : `₹${left.toLocaleString()} left`}
          </div>
        </div>
      </div>

      <div className="progress-bg" style={{ background: over ? '#fde0e0' : `${config.bgLight}` }}>
        <div className="progress-fill" style={{ width: `${pct}%`, background: over ? '#cc4466' : config.barColor }} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}>
        <span style={{ fontSize: 10, color: '#c090a0', fontFamily: 'var(--font-dm)' }}>₹{spent.toLocaleString()} of ₹{allocated.toLocaleString()}</span>
        <span style={{ fontSize: 10, color: over ? '#cc4466' : config.color, fontFamily: 'var(--font-dm)', fontWeight: 500 }}>
          {over ? '🕳 gone' : pct >= 80 ? `🔥 ${pct}%` : pct >= 50 ? `✿ ${pct}%` : `✓ ${pct}%`}
        </span>
      </div>
    </div>
  )
}
