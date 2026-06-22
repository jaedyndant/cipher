import { signalDomains } from '../data/content'
import DetailView from '../components/DetailView'

export default function SignalView({ detailItem, onDetailOpen, onDetailClose }) {
  if (detailItem) {
    const item = signalDomains.find((d) => d.id === detailItem)
    if (item) {
      return (
        <DetailView onBack={onDetailClose} title={item.title}>
          <p>{item.body}</p>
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
        Signal Domains
      </h2>

      <div className="space-y-3">
        {signalDomains.map((domain) => (
          <button
            key={domain.id}
            onClick={() => onDetailOpen(domain.id)}
            className="w-full text-left p-4 bg-surface-2 border border-border hover:border-border-hover transition-colors group"
            style={{ borderRadius: '2px' }}
          >
            <h3 className="text-text text-sm mb-1 group-hover:text-accent transition-colors">
              {domain.title}
            </h3>
            <p
              className="text-text-dim"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: 1.5 }}
            >
              {domain.brief}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
