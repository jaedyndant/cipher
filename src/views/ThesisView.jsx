import { insights } from '../data/content'
import DetailView from '../components/DetailView'

export default function ThesisView({ detailItem, onDetailOpen, onDetailClose }) {
  if (detailItem) {
    const item = insights.find((d) => d.id === detailItem)
    if (item) {
      return (
        <DetailView onBack={onDetailClose} title={item.title} meta={item.date}>
          <p>{item.body}</p>
        </DetailView>
      )
    }
  }

  return (
    <div>
      <h1
        className="text-text mb-8"
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 300,
          fontSize: '2rem',
          letterSpacing: '-0.02em',
          lineHeight: 1.3,
          maxWidth: '580px',
        }}
      >
        We build models that read markets faster than markets price themselves.
      </h1>

      <div className="space-y-4 mb-10" style={{ maxWidth: '600px' }}>
        <p className="text-text-dim" style={{ fontSize: '0.95rem', lineHeight: 1.75 }}>
          Cipher Meridian is a proprietary trading firm based in Bergen, Norway. We develop
          quantitative models that extract signals from market microstructure, cross-asset
          correlations, and macroeconomic factor dynamics. We trade our own capital across
          global equity, fixed income, and volatility markets.
        </p>
        <p className="text-text-dim" style={{ fontSize: '0.95rem', lineHeight: 1.75 }}>
          Founded in 2016, the firm operates at the intersection of applied mathematics,
          systems engineering, and financial theory. Our research-driven approach prioritizes
          signal quality over trading volume, and intellectual honesty over narrative
          convenience. We do not manage external capital.
        </p>
      </div>

      <div className="border-t border-border pt-6">
        {insights.map((insight) => (
          <button
            key={insight.id}
            onClick={() => onDetailOpen(insight.id)}
            className="w-full flex items-center justify-between py-3 border-b border-border hover:bg-surface-2 transition-colors px-2 text-left group"
          >
            <span
              className="text-text-muted mr-4 flex-shrink-0"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
            >
              {insight.date}
            </span>
            <span className="text-text-dim group-hover:text-text transition-colors flex-1" style={{ fontSize: '0.9rem' }}>
              {insight.title}
            </span>
            <span className="text-text-muted group-hover:text-text-dim ml-4 flex-shrink-0" style={{ fontSize: '14px' }}>
              &rarr;
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
