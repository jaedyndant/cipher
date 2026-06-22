export default function DetailView({ onBack, title, meta, children }) {
  return (
    <div className="detail-view">
      <button
        onClick={onBack}
        className="text-text-dim hover:text-text transition-colors mb-4"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          color: 'inherit',
        }}
      >
        &larr; BACK
      </button>

      <div className="border-t border-border pt-6">
        <h2
          className="text-text mb-2"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 300,
            fontSize: '1.5rem',
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </h2>

        {meta && (
          <p
            className="text-text-dim mb-6"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              letterSpacing: '0.04em',
            }}
          >
            {meta}
          </p>
        )}

        <div
          className="text-text-dim"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.95rem',
            lineHeight: 1.75,
            maxWidth: '600px',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
