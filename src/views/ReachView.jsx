import { useState } from 'react'

export default function ReachView() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General', message: '' })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  const inputStyle = {
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    background: 'var(--color-surface-2)',
    border: '1px solid var(--color-border)',
    color: 'var(--color-text)',
    padding: '10px 12px',
    width: '100%',
    outline: 'none',
    borderRadius: '2px',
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
        Contact
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4 mb-10" style={{ maxWidth: '480px' }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          style={inputStyle}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={inputStyle}
        />
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
        >
          <option value="General">General</option>
          <option value="Research">Research</option>
          <option value="Careers">Careers</option>
          <option value="Press">Press</option>
        </select>
        <textarea
          name="message"
          placeholder="Message"
          rows={5}
          value={form.message}
          onChange={handleChange}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
        <button
          type="submit"
          className="hover:bg-accent transition-colors"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            background: 'var(--color-accent-dim)',
            color: 'var(--color-text)',
            border: '1px solid var(--color-accent)',
            padding: '10px 24px',
            cursor: 'pointer',
            borderRadius: '2px',
          }}
        >
          Submit
        </button>
      </form>

      <div className="border-t border-border pt-6 space-y-6" style={{ maxWidth: '480px' }}>
        <div>
          <h4
            className="text-text-muted mb-2 uppercase"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.08em' }}
          >
            Bergen
          </h4>
          <p className="text-text-dim text-sm">
            Nygardsgaten 112, 5008 Bergen, Norway
          </p>
          <p
            className="text-text-muted mt-1"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
          >
            60.3913&#176;N, 5.3221&#176;E
          </p>
        </div>

        <div>
          <h4
            className="text-text-muted mb-2 uppercase"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.08em' }}
          >
            New York
          </h4>
          <p className="text-text-dim text-sm">
            55 Hudson Yards, Floor 34, New York, NY 10001
          </p>
          <p
            className="text-text-muted mt-1"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
          >
            40.7536&#176;N, 74.0003&#176;W
          </p>
        </div>

        <div>
          <h4
            className="text-text-muted mb-2 uppercase"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.08em' }}
          >
            Email
          </h4>
          <p
            className="text-text-dim"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '13px' }}
          >
            research@ciphermeridian.com
          </p>
        </div>
      </div>
    </div>
  )
}
