import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import ParticleField from './ParticleField'
import { metrics } from '../data/content'

export default function DataPanel({ activeView, arrangement }) {
  const currentMetrics = metrics[activeView] || []

  return (
    <div className="h-full flex flex-col bg-surface">
      {/* Three.js canvas area */}
      <div className="flex-1 min-h-0">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 55 }}
          dpr={[1, 2]}
          style={{ background: 'transparent' }}
          gl={{ alpha: true, antialias: true }}
        >
          <Suspense fallback={null}>
            <ParticleField arrangement={arrangement} count={1500} />
          </Suspense>
        </Canvas>
      </div>

      {/* Metrics */}
      <div className="border-t border-border p-4 flex-shrink-0">
        <div className="grid grid-cols-2 gap-3">
          {currentMetrics.map((m, i) => (
            <div key={`${activeView}-${i}`} className="flex flex-col">
              <span
                className="text-text-muted uppercase"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  letterSpacing: '0.08em',
                }}
              >
                {m.label}
              </span>
              <span
                className="text-text mt-0.5"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '14px',
                  fontWeight: 400,
                }}
              >
                {m.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
