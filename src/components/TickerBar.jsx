import { tickerItems } from '../data/content'

export default function TickerBar() {
  const items = [...tickerItems, ...tickerItems]

  return (
    <div className="h-7 bg-surface border-t border-border overflow-hidden flex items-center flex-shrink-0">
      <div className="ticker-animate flex items-center whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="flex items-center mx-6">
            <span
              className="text-accent mr-2"
              style={{ fontSize: '6px' }}
            >
              &#x25C6;
            </span>
            <span
              className="text-text-dim"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.04em',
              }}
            >
              {item}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
