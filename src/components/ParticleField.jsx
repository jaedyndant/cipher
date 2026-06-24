// GPU-driven particle morphing using custom ShaderMaterial
// Technique from Codrops/Phenomenon: aPositionStart + aPositionEnd + uProgress in vertex shader
// ALL morph math happens on GPU — no JS position loops

import { useRef, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'

// ---- Shape generators ----

function generateCloud(count) {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const r = 2.5 + Math.random() * 2.5
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    arr[i * 3 + 2] = r * Math.cos(phi)
  }
  return arr
}

function generateClusters(count) {
  const arr = new Float32Array(count * 3)
  const centers = [[-3, 0.5, 0], [0, 2.5, -0.5], [3, -0.5, 0.5]]
  for (let i = 0; i < count; i++) {
    const c = centers[i % 3]
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const r = Math.random() * 1.0
    arr[i * 3] = c[0] + r * Math.sin(phi) * Math.cos(theta)
    arr[i * 3 + 1] = c[1] + r * Math.sin(phi) * Math.sin(theta)
    arr[i * 3 + 2] = c[2] + r * Math.cos(phi)
  }
  return arr
}

function generateConstellation(count) {
  const arr = new Float32Array(count * 3)
  const nodes = 6
  const nodePos = []
  for (let n = 0; n < nodes; n++) {
    const a = (n / nodes) * Math.PI * 2
    nodePos.push([Math.cos(a) * 3.5, Math.sin(a) * 3.5, 0])
  }
  for (let i = 0; i < count; i++) {
    if (i < nodes * 8) {
      // Dense around nodes
      const ni = Math.floor(i / 8) % nodes
      const spread = 0.3
      arr[i * 3] = nodePos[ni][0] + (Math.random() - 0.5) * spread
      arr[i * 3 + 1] = nodePos[ni][1] + (Math.random() - 0.5) * spread
      arr[i * 3 + 2] = (Math.random() - 0.5) * spread
    } else {
      // Connect between node pairs (along edges)
      const a = Math.floor(Math.random() * nodes)
      const b = (a + 1 + Math.floor(Math.random() * (nodes - 1))) % nodes
      const t = Math.random()
      arr[i * 3] = nodePos[a][0] + (nodePos[b][0] - nodePos[a][0]) * t + (Math.random() - 0.5) * 0.15
      arr[i * 3 + 1] = nodePos[a][1] + (nodePos[b][1] - nodePos[a][1]) * t + (Math.random() - 0.5) * 0.15
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.2
    }
  }
  return arr
}

function generateWaveform(count) {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const row = i % 4
    const x = ((i / count) * 10) - 5
    const freq = 0.8 + row * 0.3
    const amp = 1.5 - row * 0.2
    arr[i * 3] = x
    arr[i * 3 + 1] = Math.sin(x * freq) * amp + (Math.random() - 0.5) * 0.15
    arr[i * 3 + 2] = (row - 1.5) * 1.0
  }
  return arr
}

function generateScatter(count) {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const r = 3 + Math.random() * 4
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    arr[i * 3 + 2] = r * Math.cos(phi)
  }
  return arr
}

function generateConverge(count) {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const r = Math.random() * 0.25
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    arr[i * 3 + 2] = r * Math.cos(phi)
  }
  return arr
}

const GENERATORS = {
  cloud: generateCloud,
  clusters: generateClusters,
  constellation: generateConstellation,
  waveform: generateWaveform,
  scatter: generateScatter,
  converge: generateConverge,
}

// ---- Shaders ----

const vertexShader = `
  attribute vec3 aPositionStart;
  attribute vec3 aPositionEnd;
  attribute float aOffset;
  attribute float aSize;
  
  uniform float uProgress;
  uniform float uTime;
  
  varying float vAlpha;
  varying vec3 vColor;
  
  // Easing in shader — smooth sinusoidal
  float easeInOutSin(float t) {
    return (1.0 + sin(3.14159265 * t - 3.14159265 / 2.0)) / 2.0;
  }
  
  void main() {
    // Per-particle progress with staggered offset (cascade effect)
    float duration = 0.6;
    float t = clamp((uProgress - aOffset) / duration, 0.0, 1.0);
    float easedT = easeInOutSin(t);
    
    // GPU-side position interpolation — NO JavaScript loops
    vec3 pos = mix(aPositionStart, aPositionEnd, easedT);
    
    // Subtle ambient drift (organic, alive feel)
    pos.y += sin(uTime * 0.4 + pos.x * 0.8 + aOffset * 6.28) * 0.03;
    pos.x += cos(uTime * 0.3 + pos.y * 0.6 + aOffset * 3.14) * 0.02;
    
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    
    // Size attenuation (closer = bigger)
    gl_PointSize = aSize * (40.0 / -mvPosition.z);
    
    // Alpha fades slightly during mid-morph for ethereal feel
    float morphPhase = easedT * (1.0 - easedT) * 4.0; // 0→1→0 bell curve
    vAlpha = 0.12 + morphPhase * 0.2;
    
    // Color: blue accent in mid-morph, white-ish at rest
    vColor = mix(
      vec3(0.75, 0.78, 0.85),           // rest: cool white
      vec3(0.231, 0.510, 0.965),         // morph: accent blue
      morphPhase * 0.6
    );
  }
`

const fragmentShader = `
  varying float vAlpha;
  varying vec3 vColor;
  
  void main() {
    // Soft circle point shape (no hard edges)
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float softness = 1.0 - smoothstep(0.3, 0.5, d);
    
    gl_FragColor = vec4(vColor, vAlpha * softness);
  }
`

// ---- Component ----

export default function ParticleField({ arrangement = 'cloud', count = 1500 }) {
  const pointsRef = useRef()
  const materialRef = useRef()
  const prevArrangement = useRef(arrangement)
  
  // Generate initial positions and attributes (ONCE)
  const { positions, sizes, offsets, colors } = useMemo(() => {
    const pos = generateCloud(count)
    const sz = new Float32Array(count)
    const off = new Float32Array(count)
    const col = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      sz[i] = 1.0 + Math.random() * 2.0
      off[i] = (i / count) * 0.4 // stagger: 0.0 → 0.4 spread
      // Initial color (overridden by shader, but needed for attribute)
      col[i * 3] = 0.75
      col[i * 3 + 1] = 0.78
      col[i * 3 + 2] = 0.85
    }
    return { positions: pos, sizes: sz, offsets: off, colors: col }
  }, [count])
  
  // Store start/end position buffers
  const startPositions = useRef(new Float32Array(count * 3))
  const endPositions = useRef(new Float32Array(count * 3))
  
  // Initialize start positions
  useEffect(() => {
    startPositions.current.set(positions)
    endPositions.current.set(positions)
  }, [positions])
  
  // When arrangement changes: current positions become start, generate new end
  useEffect(() => {
    if (!pointsRef.current) return
    
    const geo = pointsRef.current.geometry
    const currentPos = geo.attributes.aPositionEnd?.array
    
    if (currentPos) {
      // Copy current end → new start (seamless chain)
      startPositions.current.set(currentPos)
    }
    
    // Generate new target shape
    const gen = GENERATORS[arrangement] || generateCloud
    const newEnd = gen(count)
    endPositions.current.set(newEnd)
    
    // Update GPU buffers
    geo.attributes.aPositionStart.array.set(startPositions.current)
    geo.attributes.aPositionStart.needsUpdate = true
    geo.attributes.aPositionEnd.array.set(endPositions.current)
    geo.attributes.aPositionEnd.needsUpdate = true
    
    // Reset progress to 0 → animate to 1
    if (materialRef.current) {
      materialRef.current.uniforms.uProgress.value = 0
    }
    
    prevArrangement.current = arrangement
  }, [arrangement, count])
  
  // Animate uProgress 0→1 when arrangement changes (GSAP-driven)
  useEffect(() => {
    if (!materialRef.current) return
    
    gsap.to(materialRef.current.uniforms.uProgress, {
      value: 1,
      duration: 2.0,
      ease: 'power2.inOut',
      overwrite: true,
    })
  }, [arrangement])
  
  // Update time uniform (for ambient drift)
  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime()
    }
  })
  
  // Check reduced motion
  const prefersReduced = typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false
  
  const uniforms = useMemo(() => ({
    uProgress: { value: prefersReduced ? 1 : 0 },
    uTime: { value: 0 },
  }), [])
  
  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aPositionStart"
          count={count}
          array={new Float32Array(startPositions.current)}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aPositionEnd"
          count={count}
          array={new Float32Array(endPositions.current)}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aOffset"
          count={count}
          array={offsets}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aSize"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
