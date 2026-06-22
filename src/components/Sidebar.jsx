import { useRef, useEffect } from 'react'
import { views } from '../data/content'
import gsap from 'gsap'

export default function Sidebar({ activeView, onViewChange, mobile = false }) {
  const indicatorRef = useRef(null)
  const itemsRef = useRef({})

  useEffect(() => {
    if (mobile || !indicatorRef.current) return
    const el = itemsRef.current[activeView]
    if (!el) return
    gsap.to(indicatorRef.current, {
      y: el.offsetTop,
      height: el.offsetHeight,
      duration: 0.3,
      ease: 'power3.out',
    })
  }, [activeView, mobile])

  if (mobile) {
    return (
      <div className="h-14 bg-surface border-t border-border flex items-center justify-around px-2 flex-shrink-0">
        {views.map((view) => (
          <button
            key={view}
            onClick={() => onViewChange(view)}
            className={`flex-1 flex items-center justify-center h-full transition-colors ${
              activeView === view ? 'text-accent' : 'text-text-dim hover:text-text'
            }`}
            style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.08em' }}
          >
            {view}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="w-48 h-full bg-surface border-r border-border flex flex-col relative flex-shrink-0">
      {/* Active indicator bar */}
      <div
        ref={indicatorRef}
        className="absolute left-0 w-[2px] bg-accent"
        style={{ height: 40, top: 0 }}
      />

      <div className="flex-1 flex flex-col pt-6">
        {views.map((view) => (
          <button
            key={view}
            ref={(el) => { itemsRef.current[view] = el }}
            onClick={() => onViewChange(view)}
            className={`text-left px-5 py-3 transition-colors ${
              activeView === view
                ? 'text-text'
                : 'text-text-dim hover:text-text-muted'
            }`}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {view}
          </button>
        ))}
      </div>
    </div>
  )
}
