import { positions } from '../data/content'
import DetailView from '../components/DetailView'

export default function JoinView({ detailItem, onDetailOpen, onDetailClose }) {
  if (detailItem) {
    const item = positions.find((d) => d.id === detailItem)
    if (item) {
      return (
        <DetailView onBack={onDetailClose} title={item.title} meta={item.location}>
          <p>{item.full}</p>
        </DetailView>
      )
    }
  }

  return (
    <div>
      <h2
        className="text-text mb-6"
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 300,
          fontSize: '1.5rem',
          letterSpacing: '-0.02em',
        }}
      >
        Build systems that move markets.
      </h2>

      <div className="space-y-3 mb-8">
        {positions.map((pos) => (
          <button
            key={pos.id}
            onClick={() => onDetailOpen(pos.id)}
            className="w-full text-left p-4 bg-surface-2 border border-border hover:border-border-hover transition-colors group"
            style={{ borderRadius: '2px' }}
          >
            <div className="flex items-start justify-between mb-1">
              <h3 className="text-text text-sm group-hover:text-accent transition-colors">
                {pos.title}
              </h3>
              <span
                className="text-text-muted flex-shrink-0 ml-3"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}
              >
                {pos.location}
              </span>
            </div>
            <p
              className="text-text-dim"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: 1.5 }}
            >
              {pos.brief}
            </p>
          </button>
        ))}
      </div>

      <p className="text-text-dim" style={{ fontSize: '0.9rem', lineHeight: 1.75, maxWidth: '600px' }}>
        We do not hire for culture fit. We hire for intellectual honesty, technical depth,
        and the ability to be wrong productively.
      </p>
    </div>
  )
}
