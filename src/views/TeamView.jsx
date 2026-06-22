import { teamMembers } from '../data/content'
import DetailView from '../components/DetailView'

export default function TeamView({ detailItem, onDetailOpen, onDetailClose }) {
  if (detailItem) {
    const item = teamMembers.find((d) => d.id === detailItem)
    if (item) {
      return (
        <DetailView onBack={onDetailClose} title={item.name} meta={item.title}>
          <p>{item.bio}</p>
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
        38 researchers and engineers.
      </h2>

      <div className="space-y-1 mb-8">
        {teamMembers.map((member) => (
          <button
            key={member.id}
            onClick={() => onDetailOpen(member.id)}
            className="w-full flex items-center py-3 px-2 hover:bg-surface-2 transition-colors group text-left border-b border-border"
          >
            <div
              className="w-8 h-8 flex items-center justify-center bg-surface-2 mr-4 flex-shrink-0"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11px',
                letterSpacing: '0.04em',
                borderRadius: '2px',
                color: 'var(--color-text-dim)',
              }}
            >
              {member.initials}
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-text text-sm group-hover:text-accent transition-colors">
                {member.name}
              </span>
              <span className="text-text-muted text-xs ml-3" style={{ fontFamily: 'var(--font-mono)' }}>
                {member.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      <p className="text-text-dim" style={{ fontSize: '0.9rem', lineHeight: 1.75 }}>
        No salespeople. No investor relations. We trade our own capital.
      </p>
    </div>
  )
}
