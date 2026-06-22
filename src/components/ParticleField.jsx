import { useRef, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function generateTargets(arrangement, count) {
  const t = new Float32Array(count * 3)

  switch (arrangement) {
    case 'cloud':
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = 3 + Math.random() * 2
        t[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        t[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        t[i * 3 + 2] = r * Math.cos(phi)
      }
      break

    case 'clusters':
      for (let i = 0; i < count; i++) {
        const group = i % 3
        const cx = [-2.5, 0, 2.5][group]
        const cy = [0, 2, -0.5][group]
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = Math.random() * 1.2
        t[i * 3] = cx + r * Math.sin(phi) * Math.cos(theta)
        t[i * 3 + 1] = cy + r * Math.sin(phi) * Math.sin(theta)
        t[i * 3 + 2] = r * Math.cos(phi)
      }
      break

    case 'constellation': {
      const nodes = 6
      const nodePositions = []
      for (let n = 0; n < nodes; n++) {
        const angle = (n / nodes) * Math.PI * 2
        nodePositions.push([Math.cos(angle) * 3, Math.sin(angle) * 3, 0])
      }
      for (let i = 0; i < count; i++) {
        if (i < nodes) {
          // Node particles
          t[i * 3] = nodePositions[i][0]
          t[i * 3 + 1] = nodePositions[i][1]
          t[i * 3 + 2] = nodePositions[i][2]
        } else {
          // Connect between random node pairs
          const a = Math.floor(Math.random() * nodes)
          const b = (a + 1 + Math.floor(Math.random() * (nodes - 1))) % nodes
          const lerp = Math.random()
          t[i * 3] = nodePositions[a][0] + (nodePositions[b][0] - nodePositions[a][0]) * lerp
          t[i * 3 + 1] = nodePositions[a][1] + (nodePositions[b][1] - nodePositions[a][1]) * lerp
          t[i * 3 + 2] = (Math.random() - 0.5) * 0.3
        }
      }
      break
    }

    case 'waveform':
      for (let i = 0; i < count; i++) {
        const row = i % 3
        const x = (i / count) * 8 - 4
        const freq = 1.2 + row * 0.4
        const y = Math.sin(x * freq) * 2
        const z = (row - 1) * 1.5
        t[i * 3] = x
        t[i * 3 + 1] = y + (Math.random() - 0.5) * 0.2
        t[i * 3 + 2] = z
      }
      break

    case 'scatter':
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = 2 + Math.random() * 4
        t[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        t[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        t[i * 3 + 2] = r * Math.cos(phi)
      }
      break

    case 'converge':
      for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = Math.random() * 0.3
        t[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        t[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        t[i * 3 + 2] = r * Math.cos(phi)
      }
      break

    default:
      break
  }

  return t
}

export default function ParticleField({ arrangement = 'cloud', count = 2000 }) {
  const pointsRef = useRef()
  const positions = useRef(new Float32Array(count * 3))
  const targets = useRef(new Float32Array(count * 3))
  const velocities = useRef(new Float32Array(count * 3))
  const lerpFactors = useRef(new Float32Array(count))

  // Per-particle lerp factors for organic feel
  const initialized = useRef(false)

  const colors = useMemo(() => {
    const c = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const mix = Math.random()
      // Mix between accent blue (0.231, 0.51, 0.965) and white (0.83, 0.83, 0.85)
      c[i * 3] = 0.231 + (0.83 - 0.231) * mix * 0.5
      c[i * 3 + 1] = 0.51 + (0.83 - 0.51) * mix * 0.5
      c[i * 3 + 2] = 0.965 + (0.85 - 0.965) * mix * 0.5
    }
    return c
  }, [count])

  // Initialize positions
  useEffect(() => {
    if (!initialized.current) {
      const initial = generateTargets('cloud', count)
      positions.current.set(initial)
      initialized.current = true
    }

    // Generate per-particle lerp factors
    for (let i = 0; i < count; i++) {
      lerpFactors.current[i] = 0.012 + Math.random() * 0.018
    }
  }, [count])

  // Update targets when arrangement changes
  useEffect(() => {
    const newTargets = generateTargets(arrangement, count)
    targets.current.set(newTargets)

    // Reset velocities for spring effect
    velocities.current.fill(0)
  }, [arrangement, count])

  useFrame(({ clock }) => {
    if (!pointsRef.current) return

    const p = positions.current
    const t = targets.current
    const v = velocities.current
    const time = clock.getElapsedTime()

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const spring = lerpFactors.current[i]
      const damping = 0.92

      for (let j = 0; j < 3; j++) {
        v[i3 + j] = v[i3 + j] * damping + (t[i3 + j] - p[i3 + j]) * spring
        p[i3 + j] += v[i3 + j]
      }

      // Subtle ambient drift
      p[i3 + 1] += Math.sin(time * 0.3 + i * 0.01) * 0.0008
      p[i3] += Math.cos(time * 0.2 + i * 0.007) * 0.0005
    }

    const attr = pointsRef.current.geometry.attributes.position
    attr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions.current}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.6}
        vertexColors
        transparent
        opacity={0.2}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
