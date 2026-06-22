import { publications } from '../data/content'
import DetailView from '../components/DetailView'

export default function WorkView({ detailItem, onDetailOpen, onDetailClose }) {
  if (detailItem) {
    const item = publications.find((d) => d.id === detailItem)
    if (item) {
      return (
        <DetailView onBack={onDetailClose} title={item.title} meta={`${item.year} — ${item.authors}`}>
          <p>{item.abstract}</p>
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
        Research & Publications
      </h2>

      <div className="border-t border-border">
        {publications.map((pub) => (
          <button
            key={pub.id}
            onClick={() => onDetailOpen(pub.id)}
            className="w-full flex items-start py-3 px-2 hover:bg-surface-2 transition-colors group text-left border-b border-border"
          >
            <span
              className="text-text-muted mr-4 flex-shrink-0 mt-0.5"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
            >
              {pub.year}
            </span>
            <div className="flex-1 min-w-0">
              <span className="text-text-dim group-hover:text-text transition-colors text-sm block">
                {pub.title}
              </span>
              <span
                className="text-text-muted text-xs mt-1 block"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {pub.authors}
              </span>
            </div>
            <span className="text-text-muted group-hover:text-text-dim ml-4 flex-shrink-0 mt-0.5" style={{ fontSize: '14px' }}>
              &rarr;
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
