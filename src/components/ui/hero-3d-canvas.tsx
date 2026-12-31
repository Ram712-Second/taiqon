'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

type HeroLayer = {
  n: string
  label: string
  tech: string
  sub?: string
  accent: string
  emissive: number
}

const LAYERS: HeroLayer[] = [
  {
    n: '01',
    label: 'BUILD',
    tech: 'Software Development',
    sub: 'Web · Mobile · APIs · Cloud',
    accent: '#f4c95d',
    emissive: 0x6b4b14,
  },
  {
    n: '02',
    label: 'PROTECT',
    tech: 'Cybersecurity',
    sub: 'Audits · Monitoring · Compliance',
    accent: '#e8dcc3',
    emissive: 0x4a463c,
  },
  {
    n: '03',
    label: 'GROW',
    tech: 'Digital Marketing',
    sub: 'SEO · AEO · Performance · Social',
    accent: '#ff6a45',
    emissive: 0x6e2a17,
  },
  {
    n: '04',
    label: 'TEACH',
    tech: 'Training',
    sub: 'Taiqon Academy',
    accent: '#3ee6c4',
    emissive: 0x0c5c52,
  },
]

// Label canvas aspect matches the plate face aspect (4 : 1)
const LABEL_W = 1024
const LABEL_H = 252

const PLATE_W = 4.6
const PLATE_D = 1.215
const PLATE_H = 0.15
const SPACING = 1.42
// Each slab is tipped back to face the viewer so labels read at rest
const FACING_TILT = 1.08

function drawLayerCanvas(
  canvas: HTMLCanvasElement,
  layer: HeroLayer,
  fonts: { mono: string; display: string }
) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const W = canvas.width
  const H = canvas.height
  ctx.clearRect(0, 0, W, H)

  const pad = 12
  const r = 30

  // Rounded luminous border
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(pad + r, pad)
  ctx.arcTo(W - pad, pad, W - pad, H - pad, r)
  ctx.arcTo(W - pad, H - pad, pad, H - pad, r)
  ctx.arcTo(pad, H - pad, pad, pad, r)
  ctx.arcTo(pad, pad, W - pad, pad, r)
  ctx.closePath()
  // Soft dark glass backing keeps labels legible under any reflection
  ctx.fillStyle = 'rgba(4, 12, 9, 0.58)'
  ctx.fill()
  ctx.strokeStyle = layer.accent
  ctx.globalAlpha = 0.72
  ctx.lineWidth = 3
  ctx.stroke()
  ctx.globalAlpha = 0.16
  ctx.lineWidth = 9
  ctx.stroke()
  ctx.restore()

  // Left accent tick
  ctx.fillStyle = layer.accent
  ctx.fillRect(64, 50, 3, 28)

  // Small label
  ctx.save()
  ctx.fillStyle = layer.accent
  ctx.font = `500 23px ${fonts.mono}`
  if ('letterSpacing' in ctx) {
    ;(ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '3.5px'
  }
  ctx.fillText(`${layer.n} / ${layer.label}`, 84, 73)
  ctx.restore()

  // Main service line — auto-fit so long names stay inside the frame
  ctx.fillStyle = 'rgba(248, 244, 235, 0.98)'
  const maxW = W - 84 - 96
  let fontSize = 76
  ctx.font = `600 ${fontSize}px ${fonts.display}`
  while (ctx.measureText(layer.tech).width > maxW && fontSize > 38) {
    fontSize -= 2
    ctx.font = `600 ${fontSize}px ${fonts.display}`
  }
  ctx.fillText(layer.tech, 82, 164)

  // Optional sub-line (e.g. SEO · AEO under Digital Marketing, Taiqon Academy under Training)
  if (layer.sub) {
    ctx.save()
    ctx.fillStyle = 'rgba(244, 239, 228, 0.68)'
    ctx.font = `500 21px ${fonts.mono}`
    if ('letterSpacing' in ctx) {
      ;(ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '2.6px'
    }
    ctx.fillText(layer.sub.toUpperCase(), 84, H - 37)
    ctx.restore()
  }

  // Right side metadata
  ctx.save()
  ctx.textAlign = 'right'
  ctx.fillStyle = 'rgba(244, 239, 228, 0.33)'
  ctx.font = `500 19px ${fonts.mono}`
  if ('letterSpacing' in ctx) {
    ;(ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '2.5px'
  }
  ctx.fillText('CORE SERVICES', W - 64, 70)
  ctx.fillStyle = 'rgba(244, 239, 228, 0.24)'
  ctx.fillText('TAIQON / 2026', W - 64, H - 38)
  ctx.restore()
}

function createDust() {
  const count = 170
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const a = (i * 137.508) % 360
    const r = 2.9 + ((i * 37) % 100) / 42
    const y = (((i * 53) % 200) / 100 - 1) * 2.9
    positions[i * 3] = Math.cos((a * Math.PI) / 180) * r
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = Math.sin((a * Math.PI) / 180) * r
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  return geo
}

type Hero3DCanvasProps = {
  onReady?: () => void
  onFail?: () => void
}

export default function Hero3DCanvas({ onReady, onFail }: Hero3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const readyRef = useRef(onReady)
  const failRef = useRef(onFail)
  readyRef.current = onReady
  failRef.current = onFail

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      failRef.current?.()
      return
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let disposed = false

    // Reveal only after the first frame has actually been painted
    const reveal = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!disposed) readyRef.current?.()
        })
      })
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.94
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.cursor = 'grab'
    mount.appendChild(renderer.domElement)

    const rootStyle = getComputedStyle(document.documentElement)
    const fonts = {
      mono:
        rootStyle.getPropertyValue('--font-ibm-plex-mono').trim() ||
        'ui-monospace, SFMono-Regular, monospace',
      display: rootStyle.getPropertyValue('--font-instrument-sans').trim() || 'sans-serif',
    }

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(0, 0, 11.2)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = envRT.texture

    // Lighting
    const key = new THREE.DirectionalLight(0xffe8c8, 1.45)
    key.position.set(-3.5, 3.4, 6)
    scene.add(key)

    const rim = new THREE.DirectionalLight(0xf4c95d, 1.15)
    rim.position.set(3.4, 3.2, -4)
    scene.add(rim)

    const tealLight = new THREE.PointLight(0x3ee6c4, 26, 16, 2)
    tealLight.position.set(3.2, -2.2, 3.6)
    scene.add(tealLight)

    const emberLight = new THREE.PointLight(0xff6a45, 16, 14, 2)
    emberLight.position.set(-3.6, -0.4, 3.2)
    scene.add(emberLight)

    scene.add(new THREE.AmbientLight(0xffffff, 0.22))

    const disposables: Array<{ dispose: () => void }> = []

    // Main stack group
    const stackGroup = new THREE.Group()
    scene.add(stackGroup)

    const baseRotX = 0.06
    const baseRotY = -0.2
    stackGroup.rotation.order = 'YXZ'
    stackGroup.rotation.x = baseRotX
    stackGroup.rotation.y = baseRotY

    const layerGroups: THREE.Group[] = []
    const layerHitMeshes: THREE.Mesh[] = []
    const layerPlanes: THREE.Mesh[] = []
    const layerTextures: Array<{ canvas: HTMLCanvasElement; texture: THREE.CanvasTexture }> = []

    const plateGeo = new RoundedBoxGeometry(PLATE_W, PLATE_H, PLATE_D, 7, 0.07)
    disposables.push(plateGeo)

    const planeGeo = new THREE.PlaneGeometry(PLATE_W - 0.14, PLATE_D - 0.12)
    disposables.push(planeGeo)

    const anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8)

    LAYERS.forEach((layer, i) => {
      const group = new THREE.Group()
      const baseY = (1.5 - i) * SPACING
      group.position.y = baseY
      group.userData.baseY = baseY
      // Tilt each slab back so its face points at the viewer — labels stay readable at rest
      group.rotation.x = FACING_TILT
      stackGroup.add(group)
      layerGroups.push(group)

      // Obsidian glass slab
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0x06110d,
        metalness: 0.48,
        roughness: 0.26,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12,
        envMapIntensity: 0.62,
        emissive: layer.emissive,
        emissiveIntensity: 0.2,
      })
      const plate = new THREE.Mesh(plateGeo, mat)
      plate.userData.layerIndex = i
      group.add(plate)
      layerHitMeshes.push(plate)
      disposables.push(mat)

      // Label/border texture plane floating just above slab
      const canvas = document.createElement('canvas')
      canvas.width = LABEL_W
      canvas.height = LABEL_H
      drawLayerCanvas(canvas, layer, fonts)

      const texture = new THREE.CanvasTexture(canvas)
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = anisotropy
      layerTextures.push({ canvas, texture })

      const labelMat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      })
      const labelPlane = new THREE.Mesh(planeGeo, labelMat)
      labelPlane.rotation.x = -Math.PI / 2
      labelPlane.position.y = PLATE_H / 2 + 0.006
      labelPlane.renderOrder = 2
      group.add(labelPlane)
      layerPlanes.push(labelPlane)
      disposables.push(texture, labelMat)

      // Thin edge accent strip
      const stripGeo = new THREE.BoxGeometry(0.03, 0.025, PLATE_D - 0.18)
      const stripMat = new THREE.MeshBasicMaterial({
        color: layer.accent,
        transparent: true,
        opacity: 0.9,
      })
      const strip = new THREE.Mesh(stripGeo, stripMat)
      strip.position.set(-PLATE_W / 2 + 0.03, PLATE_H / 2 + 0.008, 0)
      group.add(strip)
      disposables.push(stripGeo, stripMat)
    })

    // Redraw label textures once web fonts are available
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        layerTextures.forEach(({ canvas, texture }, i) => {
          drawLayerCanvas(canvas, LAYERS[i], fonts)
          texture.needsUpdate = true
        })
      })
    }

    // Floating dust
    const dustGeo = createDust()
    const dustMat = new THREE.PointsMaterial({
      color: 0xe8dcc3,
      size: 0.034,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    const dust = new THREE.Points(dustGeo, dustMat)
    scene.add(dust)
    disposables.push(dustGeo, dustMat)

    // Pointer tracking
    const pointerTarget = new THREE.Vector2(0, 0)
    const pointerCurrent = new THREE.Vector2(0, 0)
    const hoverNDC = new THREE.Vector2(10, 10)
    const raycaster = new THREE.Raycaster()
    const lifts = [0, 0, 0, 0]
    let hovered = -1

    const onPointerMove = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerTarget.y = -((e.clientY / window.innerHeight) * 2 - 1)
      const rect = renderer.domElement.getBoundingClientRect()
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        hoverNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
        hoverNDC.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      } else {
        hoverNDC.set(10, 10)
      }
    }
    const onPointerLeave = () => {
      pointerTarget.set(0, 0)
      hoverNDC.set(10, 10)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onPointerLeave)

    const resize = () => {
      const rect = mount.getBoundingClientRect()
      const w = Math.max(1, Math.round(rect.width))
      const h = Math.max(1, Math.round(rect.height))
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    let visible = true
    let rafId = 0
    let last = performance.now()

    const update = (time: number, delta: number) => {
      const t = time * 0.001

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.07
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.07

      // Stack leans toward cursor
      stackGroup.rotation.y = baseRotY + pointerCurrent.x * 0.3
      stackGroup.rotation.x = baseRotX - pointerCurrent.y * 0.11
      stackGroup.rotation.z = Math.sin(t * 0.35) * 0.012
      stackGroup.position.x = pointerCurrent.x * 0.14
      stackGroup.position.y = Math.sin(t * 0.85) * 0.045 - pointerCurrent.y * 0.06

      // Hover detection on slabs
      scene.updateMatrixWorld(true)
      raycaster.setFromCamera(hoverNDC, camera)
      const hits = raycaster.intersectObjects(layerHitMeshes, false)
      hovered = hits.length ? (hits[0].object.userData.layerIndex as number) : -1

      layerGroups.forEach((group, i) => {
        const targetLift = hovered === i ? 1 : 0
        lifts[i] += (targetLift - lifts[i]) * Math.min(1, delta * 8)
        const baseY = group.userData.baseY as number
        group.position.y = baseY + lifts[i] * 0.16
        const scale = 1 + lifts[i] * 0.022
        group.scale.setScalar(scale)
      })

      layerPlanes.forEach((plane, i) => {
        const mat = plane.material as THREE.MeshBasicMaterial
        mat.opacity = hovered === -1 ? 0.92 : hovered === i ? 1 : 0.62
      })

      dust.rotation.y = t * 0.025
      dust.rotation.x = Math.sin(t * 0.18) * 0.05

      renderer.domElement.style.cursor = hovered >= 0 ? 'pointer' : 'grab'
      renderer.render(scene, camera)
    }

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick)
      if (!visible) return
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      update(now, delta)
    }

    // Compile shaders up front so the first visible frame doesn't hitch
    renderer.compile(scene, camera)

    if (reduce) {
      pointerCurrent.set(0, 0)
      update(0, 0.016)
      reveal()
      // Static: still allow hover raycasts on pointer move via a single update
      const onStaticMove = () => update(performance.now(), 0.016)
      window.addEventListener('pointermove', onStaticMove, { passive: true })
      return () => {
        disposed = true
        cancelAnimationFrame(rafId)
        ro.disconnect()
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointermove', onStaticMove)
        document.documentElement.removeEventListener('mouseleave', onPointerLeave)
        disposables.forEach((d) => d.dispose())
        envRT.dispose()
        pmrem.dispose()
        renderer.dispose()
        if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) last = performance.now()
      },
      { threshold: 0.05 }
    )
    io.observe(mount)

    rafId = requestAnimationFrame(tick)
    update(performance.now(), 0.016)
    reveal()

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('mouseleave', onPointerLeave)
      disposables.forEach((d) => d.dispose())
      envRT.dispose()
      pmrem.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0" />
}
