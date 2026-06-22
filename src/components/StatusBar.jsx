import { useState, useEffect } from 'react'

export default function StatusBar() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(
        now.toUTCString().slice(17, 25) + ' UTC'
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="h-8 flex items-center justify-between px-4 bg-surface border-b border-border flex-shrink-0">
      <span
        className="font-mono text-[11px] uppercase tracking-[0.08em] text-text"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        Cipher Meridian
      </span>
      <div className="flex items-center gap-6">
        <span
          className="font-mono text-[11px] uppercase tracking-[0.08em] text-text-dim"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Sys Active
        </span>
        <span
          className="font-mono text-[11px] tracking-[0.04em] text-text-dim hidden sm:inline"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {time}
        </span>
      </div>
    </div>
  )
}
