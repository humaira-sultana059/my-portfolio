"use client"

// Big, slowly spinning network globe (three.js) on a transparent background, after the
// reference picture:
//  - glossy dark-metal wires (latitude / longitude) with a soft red glow along them
//  - a bundle of thin metal rings around the outline
//  - continents as a halftone of dark-gray dots, their coasts glowing red / orange
//  - bright red / orange / warm-white lights on the wire crossings that twinkle and spark like stars
//  - faint glowing arcs between some lights
//  - inside the globe, lines of code typing and scrolling
// three.js loads only on the client, after the page is up. Rendering pauses when the globe is
// off screen or the tab is hidden; with "reduce motion" it draws one still frame. On devices
// without a real GPU (software WebGL) the globe is skipped, and on slow GPUs it lowers its
// resolution automatically, so the page never hangs.

import { useEffect, useRef } from "react"

// Land mask: 180 × 90 cells of 2° (row 0 = 90°N, col 0 = 180°W), 1 bit per cell, from Natural Earth
const LAND = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAPgP8DAAAAAAAAAAAAAAAAAAAAAACM+/3//wcAAAAgBQACAAAAAAAAAAAAhPfw//8PAPAAAAAAwAMAAAAAAAAAwADEw////wEABAAAAADgAAAAAAAAAABQQT8A/v8PAAAAAAwA/D8AOAEAAAAAcBHvD8D/XwAAAAAgAP7/PwMAAOB//v8HPAH4DwD6/////32EAACAAOR/AP9ff2479QD/HwAAOPB7yAEAAAAAAIAfAAAAAODDB+D//x8AKAAEAAAAAAAAjP////+/+AEfgAcAn9f//////////w/w/////wEs4AEAAHz+////////////gL////8HeAAcAADA5///////////9ADgAf7/f4AnAAAAEHb8////////H0AAAAhA//8f8AcAAIAB4////////38ABwAAAOj//5//AQAAHAT+////////B3AAAAAA/v//+z8AAGDj//////////8CAQAAAMD/////AwAA8P//////////LwAAAAAA4P///2MAAAD+//////////8AAAAAAAD///8/CAAA4P//ff//////JwAAAAAA8P///wYAAAD+/unz/////z8AAAAAAAD///8HAAAA/pgPPP//////MQAAAAAA8P//HwAAAMBD9v7n/////wcAAAAAAAD///8AAAAAPkD6P/7///8hEAAAAAAA4P//DwAAAIDBov/n////f8YAAAAAAAD8//8AAAAA+AdE//////8jDwAAAAAAgP//AwAAAMD/APD/////PxgAAAAAAADw/x8AAAAA/n/v//////8HAAAAAAAAAPwDAgAAAOD///v7////fwAAAAAAAACgHyAAAACA//9/f/7///8DAAAAAAAAAPQBAAAAAPj//+cP+P//HwAAAAAAAAAAHjAAAADA/////g////8EAAAAAAAAAOBhCAAAAPz//99/4B//AAAAAAAAAAAAPAMMAADA////+Qf44BcAAAAAAAAAAAA/AAAAAPz//78fgAf6QAAAAAAAAAAAAA8AAADg////ewA4gA8EAAAAAAAAAADAAAAAAPz//38BgAP4QQAAAAAAAAAAAAgOAADA////zwAwgAwQAAAAAAAAAAAA9Q8AAPj///8HAAFIAAAAAAAAAAAAAID/AQAA////fwBAAAAQAAAAAAAAAAAA+P8AAGDg//8DAAA0GAAAAAAAAAAAAID/HwAAAPj/HwAAgMIBAAAAAAAAAAAA/P8BAACA//8AAAA4XwAAAAAAAAAAAMD/fwAAAPz/BwAAAOOBAQAAAAAAAAAA/P8/AACA/z8AAABgLtQBAAAAAAAAAOD//w8AAPD/AwAAAAQAeAAAAAAAAAAA/P//AQAA/z8AAACAB4APAQAAAAAAAID//w8AAPD/AwAAAAARsEAAAAAAAAAA+P9/AAAA/j8AAAAAAAAAAAAAAAAAAAD//wcAAPD/QwAAAACAIwAAAAAAAAAA8P8/AAAA/z8EAAAAAD4GIAAAAAAAAAD8/wMAAPD/cQAAAAD4fwAAAAAAAAAAgP8/AAAA/w8HAAAAgP8HAAAAAAAAAAD4/wMAAOD/MAAAAAD//wEBAAAAAAAAgP8PAAAA/g8DAAAA+P8fAAAAAAAAAAD4PwAAAOB/MAAAAID//wMAAAAAAAAAgP8DAAAA/AMAAAAA+P9/AAAAAAAAAAD8HwAAAMA/AAAAAID//wcAAAAAAAAAwP8AAAAA+AEAAAAA8P9/AAAAAAAAAAD8DwAAAIAPAAAAAAAP/gMAAAAAAAAAwB8AAAAAAAAAAAAAEMAfAAAAAAAAAAD+AwAAAAAAAAAAAAAA8AEgAAAAAAAA4AcAAAAAAAAAAAAAAAAAAAYAAAAAAABeAAAAAAAAAAAAAAAAwAAwAAAAAAAAwAMAAAAAAAAAAAAAAAAIgAEAAAAAAAAeAAAAAAAAAAAAAAAAAAAMAAAAAAAA4AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAABAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
const MW = 180
const MH = 90

const CODE = [
  "// humaira — web & mobile, end to end",
  'import { Server } from "socket.io"',
  "const io = new Server(server, { cors })",
  'io.on("connection", (socket) => {',
  '  socket.on("message", (m) => io.emit("chat", m))',
  "})",
  "export default async function handler(req, res) {",
  "  const user = await db.users.findById(req.query.id)",
  "  return res.status(200).json({ ok: true, user })",
  "}",
  "const app = initializeApp(firebaseConfig)",
  "function useRealtime(room) {",
  "  const [data, setData] = useState([])",
  "  useEffect(() => subscribe(room, setData), [room])",
  "  return data",
  "}",
  '<Dashboard role="admin" analytics live />',
  'await deploy({ provider: "aws", region: "ap-south-1" })',
  "// docker build -t app . && docker run -p 3000:3000 app",
  "const ship = (idea) => build(idea).then(test).then(launch)",
]
const KEYWORDS = /^(const|let|await|async|export|default|function|return|import|from|new|true)$/

export default function Earth({ ready = true, className = "" }) {
  const wrap = useRef(null)

  useEffect(() => {
    let disposed = false
    let cleanup = () => {}
    import("three")
      .then((THREE) => {
        if (disposed || !wrap.current) return
        try {
          cleanup = build(THREE, wrap.current)
        } catch {
          // no WebGL, or only a slow software renderer: skip the globe rather than hang the page
        }
      })
      .catch(() => {})
    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return (
    <div
      ref={wrap}
      className={`pointer-events-none transition-opacity duration-[1800ms] ${ready ? "opacity-100" : "opacity-0"} ${className}`}
    />
  )
}

function build(THREE, el) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const small = window.matchMedia("(max-width: 1023px)").matches
  const D = Math.PI / 180

  // failIfMajorPerformanceCaveat: refuse software (CPU) WebGL, which would make the hero crawl
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  })
  {
    // some browsers don't flag software WebGL as slow: check the renderer's name too
    const gl = renderer.getContext()
    const info = gl.getExtension("WEBGL_debug_renderer_info")
    const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ""
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name)) {
      renderer.dispose()
      throw new Error("software WebGL")
    }
  }
  let pixelRatio = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5)
  renderer.setPixelRatio(pixelRatio)
  renderer.setClearColor(0x000000, 0)
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%"
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  // the far side of the globe fades into the black page
  scene.fog = new THREE.Fog(0x060607, 3.7, 5.7)
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20)
  camera.position.z = 4.6

  const globe = new THREE.Group()
  globe.rotation.set(0.3, 0, 0.14) // tilted axis
  scene.add(globe)
  const spin = new THREE.Group()
  globe.add(spin)

  // additive light that doesn't fill in the canvas alpha, so the page still shows through
  const glow = {
    transparent: true,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.SrcAlphaFactor,
    blendDst: THREE.OneFactor,
    blendSrcAlpha: THREE.ZeroFactor,
    blendDstAlpha: THREE.OneFactor,
  }

  const onSphere = (lat, lon, r = 1) => {
    const phi = (90 - lat) * D
    const th = (lon + 180) * D
    return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th))
  }

  // ---- materials ----
  // dark chrome "matcap": dark body, a bright glint, a red reflection on the rim
  const mc = document.createElement("canvas")
  mc.width = mc.height = 128
  {
    const c = mc.getContext("2d")
    const g = c.createRadialGradient(46, 40, 2, 64, 64, 64)
    g.addColorStop(0, "#e6e6ee")
    g.addColorStop(0.1, "#7c7c86")
    g.addColorStop(0.4, "#2a2a30")
    g.addColorStop(0.78, "#141417")
    g.addColorStop(0.92, "#5a1820")
    g.addColorStop(1, "#c0303c")
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  }
  const matcap = new THREE.CanvasTexture(mc)
  matcap.colorSpace = THREE.SRGBColorSpace
  const metal = new THREE.MeshMatcapMaterial({ matcap, fog: true })

  // soft red glow around a wire: brightest along the middle, fading to its sides; dimmer far away
  const wireGlow = new THREE.ShaderMaterial({
    ...glow,
    uniforms: { uColor: { value: new THREE.Color(0xd8202f) }, uStrength: { value: 0.32 } },
    vertexShader: `
      varying vec3 vN; varying vec3 vV; varying float vFade;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
        vFade = mix(0.15, 1.0, smoothstep(5.6, 3.8, -mv.z));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uColor; uniform float uStrength;
      varying vec3 vN; varying vec3 vV; varying float vFade;
      void main() {
        float i = pow(abs(dot(normalize(vN), normalize(vV))), 4.0);
        gl_FragColor = vec4(uColor * i * uStrength * vFade, 1.0);
      }`,
  })

  const circle = (fn, n = 128) => new THREE.CatmullRomCurve3(Array.from({ length: n }, (_, k) => fn(k / n)), true)
  const wire = (curve, parent, r = 0.0038, glowR = 0.01) => {
    const seg = small ? 96 : 160
    parent.add(new THREE.Mesh(new THREE.TubeGeometry(curve, seg, r, 6, true), metal))
    if (glowR) parent.add(new THREE.Mesh(new THREE.TubeGeometry(curve, seg, glowR, 8, true), wireGlow))
  }

  // ---- wire grid ----
  const LATS = [-62, -38, -14, 12, 36, 60]
  const LONS = [0, 30, 60, 90, 120, 150]
  for (const lat of LATS) wire(circle((u) => onSphere(lat, u * 360, 1.0)), spin)
  for (const lon of LONS) wire(circle((u) => onSphere(90 - u * 360, lon, 1.0)), spin) // full great circle

  // ---- continents: halftone dots, coasts glow ----
  const bits = Uint8Array.from(atob(LAND), (c) => c.charCodeAt(0))
  const isLand = (x, y) => {
    if (y < 0 || y >= MH) return 0
    const k = y * MW + ((x + MW) % MW)
    return (bits[k >> 3] >> (k & 7)) & 1
  }
  const landCells = []
  const coastCells = []
  const dotTex = (soft) => {
    const c = document.createElement("canvas")
    c.width = c.height = 64
    const x = c.getContext("2d")
    if (soft) {
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32)
      g.addColorStop(0, "rgba(255,255,255,1)")
      g.addColorStop(0.35, "rgba(255,255,255,0.35)")
      g.addColorStop(1, "rgba(255,255,255,0)")
      x.fillStyle = g
      x.fillRect(0, 0, 64, 64)
    } else {
      x.fillStyle = "#fff"
      x.beginPath()
      x.arc(32, 32, 28, 0, Math.PI * 2)
      x.fill()
    }
    return new THREE.CanvasTexture(c)
  }
  {
    const sub = small ? 1 : 2
    const step = 2 / sub
    const pos = []
    const col = []
    const c = new THREE.Color()
    for (let y = 0; y < MH; y++)
      for (let x = 0; x < MW; x++) {
        if (!isLand(x, y)) continue
        const water = 4 - (isLand(x - 1, y) + isLand(x + 1, y) + isLand(x, y - 1) + isLand(x, y + 1))
        const ll = [90 - (y + 0.5) * 2, -180 + (x + 0.5) * 2]
        landCells.push(ll)
        if (water) coastCells.push(ll)
        for (let i = 0; i < sub; i++)
          for (let j = 0; j < sub; j++) {
            const p = onSphere(90 - y * 2 - (i + 0.5) * step, -180 + x * 2 + (j + 0.5) * step, 1.0)
            pos.push(p.x, p.y, p.z)
            if (water && Math.random() < 0.75) c.set(Math.random() < 0.8 ? 0xb3202f : 0x9a5530) // red / brown coast
            else c.setHSL(0.67, 0.05, 0.08 + Math.random() * 0.06, THREE.SRGBColorSpace) // dark black inland
            col.push(c.r, c.g, c.b)
          }
      }
    const g = new THREE.BufferGeometry()
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3))
    spin.add(
      new THREE.Points(
        g,
        new THREE.PointsMaterial({ size: step * D * 2.3, vertexColors: true, map: dotTex(false), alphaTest: 0.5, transparent: true })
      )
    )

    // red haze along the coasts
    const hp = []
    for (const [lat, lon] of coastCells) {
      const p = onSphere(lat, lon, 1.004)
      hp.push(p.x, p.y, p.z)
    }
    const hg = new THREE.BufferGeometry()
    hg.setAttribute("position", new THREE.Float32BufferAttribute(hp, 3))
    spin.add(
      new THREE.Points(hg, new THREE.PointsMaterial({ ...glow, size: 0.17, map: dotTex(true), color: 0xc01a2a, opacity: 0.2 }))
    )
  }

  // ---- outer ring bundle (doesn't spin with the globe, sways a little) ----
  const rings = new THREE.Group()
  scene.add(rings)
  const ringParts = []
  ;[
    [1.005, 0, 0],
    [1.018, 0.06, 0.1],
    [1.03, -0.07, 0.05],
    [1.042, 0.1, -0.08],
    [1.055, -0.04, -0.12],
  ].forEach(([r, rx, ry], k) => {
    const g = new THREE.Group()
    g.rotation.set(rx, ry, 0)
    wire(circle((u) => new THREE.Vector3(Math.cos(u * Math.PI * 2) * r, Math.sin(u * Math.PI * 2) * r, 0), 160), g, k ? 0.0045 : 0.007, k === 0 ? 0.02 : 0)
    rings.add(g)
    ringParts.push(g)
  })

  // ---- glowing lights ----
  const nodeMat = new THREE.ShaderMaterial({
    ...glow,
    uniforms: { uTime: { value: 0 }, uScale: { value: 400 } },
    vertexShader: `
      attribute float aSize; attribute float aPhase; attribute float aSpeed; attribute vec3 aColor;
      uniform float uTime; uniform float uScale;
      varying vec3 vColor; varying float vGlow; varying float vFlash;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float tw = sin(uTime * aSpeed + aPhase);
        float flash = pow(max(sin(uTime * aSpeed * 0.37 + aPhase * 1.7), 0.0), 40.0); // rare star spark
        float fade = mix(0.1, 1.0, smoothstep(5.6, 3.8, -mv.z)); // far side dimmer
        vGlow = (0.7 + 0.5 * (tw * 0.5 + 0.5) + flash * 0.9) * fade;
        vFlash = flash * fade;
        vColor = aColor;
        gl_PointSize = aSize * uScale * (0.9 + 0.12 * tw + flash * 0.5) / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vColor; varying float vGlow; varying float vFlash;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float bloom = exp(-d * d * 5.0) * (1.0 - d);      // wide red bloom
        float mid = exp(-d * d * 30.0);                   // orange glow
        float core = smoothstep(0.12, 0.03, d);           // white-hot bead
        vec3 col = vColor * bloom * 1.5 + mix(vColor, vec3(1.0, 0.55, 0.2), 0.5) * mid * 1.6 + vec3(1.0, 0.9, 0.72) * core * 2.0;
        gl_FragColor = vec4(col * vGlow * (1.0 + vFlash * 0.6), 1.0);
      }`,
  })
  const palette = [0xff2a2a, 0xff2a2a, 0xff3a30, 0xff6a24, 0xff8a30, 0xd06a38]
  const makeLights = (points, parent, sMin, sMax) => {
    const pos = []
    const size = []
    const phase = []
    const speed = []
    const color = []
    const c = new THREE.Color()
    for (const p of points) {
      pos.push(p.x, p.y, p.z)
      size.push(sMin + Math.random() * (sMax - sMin))
      phase.push(Math.random() * Math.PI * 2)
      speed.push(0.6 + Math.random() * 1.6)
      c.set(palette[(Math.random() * palette.length) | 0])
      color.push(c.r, c.g, c.b)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute("aSize", new THREE.Float32BufferAttribute(size, 1))
    g.setAttribute("aPhase", new THREE.Float32BufferAttribute(phase, 1))
    g.setAttribute("aSpeed", new THREE.Float32BufferAttribute(speed, 1))
    g.setAttribute("aColor", new THREE.Float32BufferAttribute(color, 3))
    const m = new THREE.Points(g, nodeMat)
    m.renderOrder = 3
    parent.add(m)
  }
  // on the wire crossings (most of them) + a few on land
  const crossings = []
  const beads = []
  for (const lat of LATS)
    for (const lon of LONS)
      for (const l of [lon, lon + 180]) (Math.random() < 0.55 ? crossings : beads).push(onSphere(lat, l, 1.008))
  // small dark-metal beads where there's no light
  {
    const m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.016, 12, 8), metal, beads.length)
    const t = new THREE.Matrix4()
    beads.forEach((p, k) => m.setMatrixAt(k, t.makeTranslation(p.x, p.y, p.z)))
    spin.add(m)
  }
  for (let k = 0; k < (small ? 8 : 14); k++) crossings.push(onSphere(...landCells[(Math.random() * landCells.length) | 0], 1.008))
  makeLights(crossings, spin, 0.3, 0.62)
  // around the outline ring
  const ringLights = []
  for (let k = 0; k < 22; k++) {
    const a = Math.random() * Math.PI * 2
    ringLights.push(new THREE.Vector3(Math.cos(a) * 1.03, Math.sin(a) * 1.03, 0))
  }
  makeLights(ringLights, rings, 0.24, 0.5)

  // ---- faint glowing arcs between some lights ----
  {
    const pts = []
    for (let k = 0; k < (small ? 8 : 14); k++) {
      const a = crossings[(Math.random() * crossings.length) | 0]
      const b = crossings[(Math.random() * crossings.length) | 0]
      const dist = a.distanceTo(b)
      if (dist < 0.4 || dist > 1.3) continue
      const mid = a.clone().add(b).normalize().multiplyScalar(1 + dist * 0.2)
      const cp = new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(40)
      for (let i = 0; i < cp.length - 1; i++) pts.push(cp[i], cp[i + 1])
    }
    spin.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ ...glow, color: 0xb02030, opacity: 0.6 })
      )
    )
  }

  // ---- soft red rim glow, just outside the edge ----
  scene.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(1.08, 48, 32),
      new THREE.ShaderMaterial({
        ...glow,
        side: THREE.BackSide,
        vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `varying vec3 vN; void main(){ float d = dot(vN, vec3(0.0,0.0,1.0)); float i = smoothstep(-0.45, -0.02, d); i *= i; gl_FragColor = vec4(vec3(0.7,0.1,0.14) * i * 0.22, 1.0); }`,
      })
    )
  )

  // ---- code inside the globe (canvas texture on a plane facing the camera) ----
  const cv = document.createElement("canvas")
  cv.width = cv.height = small ? 384 : 512
  const cx = cv.getContext("2d")
  const codeTex = new THREE.CanvasTexture(cv)
  codeTex.colorSpace = THREE.SRGBColorSpace
  const codePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.0, 1.0),
    new THREE.MeshBasicMaterial({ map: codeTex, transparent: true, depthWrite: false, fog: false })
  )
  // a little left of centre, so it peeks out beside the portrait
  codePlane.position.set(-0.5, 0.08, 0)
  codePlane.renderOrder = -1
  scene.add(codePlane)

  const S = cv.width / 512
  const FONT = 26 * S
  const LH = 36 * S
  const ROWS = 8
  const shown = []
  let line = 0
  let chars = 0
  const drawLine = (text, x, y) => {
    // tiny highlighter: comments gray, strings brown, keywords red, rest light gray
    if (text.trimStart().startsWith("//")) {
      cx.fillStyle = "#7a7a84"
      cx.fillText(text, x, y)
      return
    }
    for (const tok of text.split(/("[^"]*"?|\w+|\s+|[^\w\s"]+)/).filter(Boolean)) {
      cx.fillStyle = tok[0] === '"' ? "#c98a52" : KEYWORDS.test(tok) ? "#e3204f" : /^[A-Z]/.test(tok) ? "#dcae86" : "#c4c4cc"
      cx.fillText(tok, x, y)
      x += cx.measureText(tok).width
    }
  }
  const drawCode = (caretOn) => {
    cx.clearRect(0, 0, cv.width, cv.height)
    cx.globalCompositeOperation = "source-over"
    cx.font = `500 ${FONT}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
    cx.textBaseline = "middle"
    const typing = CODE[line].slice(0, chars)
    const rows = [...shown.slice(-(ROWS - 1)), typing]
    const x0 = cv.width * 0.2
    const y0 = cv.height / 2 - ((rows.length - 1) * LH) / 2
    rows.forEach((t, k) => drawLine(t, x0, y0 + k * LH))
    if (caretOn) {
      const w = cx.measureText(typing).width
      cx.fillStyle = "#e3204f"
      cx.fillRect(x0 + w + 2 * S, y0 + (rows.length - 1) * LH - FONT * 0.55, 8 * S, FONT * 1.1)
    }
    // fade the edges out in a circle, so it sits inside the globe
    cx.globalCompositeOperation = "destination-in"
    const g = cx.createRadialGradient(cv.width / 2, cv.height / 2, cv.width * 0.26, cv.width / 2, cv.height / 2, cv.width * 0.5)
    g.addColorStop(0, "rgba(0,0,0,1)")
    g.addColorStop(1, "rgba(0,0,0,0)")
    cx.fillStyle = g
    cx.fillRect(0, 0, cv.width, cv.height)
    codeTex.needsUpdate = true
  }
  // start with a few lines already written (all of them, still, with reduced motion)
  const pre = reduce ? ROWS - 1 : 4
  for (let k = 0; k < pre; k++) shown.push(CODE[k])
  line = pre
  if (reduce) chars = CODE[line].length
  drawCode(false)

  // ---- size, visibility, loop ----
  const resize = () => {
    const w = el.clientWidth || 1
    const h = el.clientHeight || 1
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    nodeMat.uniforms.uScale.value = renderer.domElement.height / 2
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(el)

  let visible = true
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible) start()
  })
  io.observe(el)
  const onVis = () => !document.hidden && start()
  document.addEventListener("visibilitychange", onVis)

  let raf = 0
  let last = 0
  let typeAcc = 0
  let caretAcc = 0
  let caret = true
  let time = 0
  // adaptive quality: if frames run slow (weak GPU), lower the resolution step by step
  let slowSum = 0
  let slowN = 0
  const frame = (now) => {
    raf = 0
    if (!visible || document.hidden) return
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
    last = now
    time += dt
    if (dt) {
      slowSum += dt
      if (++slowN === 60) {
        if (slowSum / slowN > 0.026 && pixelRatio > 0.75) {
          pixelRatio = Math.max(0.75, pixelRatio - 0.25)
          renderer.setPixelRatio(pixelRatio)
          resize()
        }
        slowSum = 0
        slowN = 0
      }
    }
    spin.rotation.y += dt * 0.05 // very slow spin
    ringParts.forEach((g, k) => (g.rotation.z += dt * (k % 2 ? -0.012 : 0.016)))
    nodeMat.uniforms.uTime.value = time

    // type the code
    typeAcc += dt
    caretAcc += dt
    let changed = false
    while (typeAcc > 0.045) {
      typeAcc -= 0.045
      if (chars < CODE[line].length) chars++
      else if (chars++ > CODE[line].length + 12) {
        // short pause at the end of each line, then the next line
        shown.push(CODE[line])
        if (shown.length > 40) shown.shift()
        line = (line + 1) % CODE.length
        chars = 0
      }
      changed = true
    }
    if (caretAcc > 0.5) {
      caretAcc = 0
      caret = !caret
      changed = true
    }
    if (changed) drawCode(caret)

    renderer.render(scene, camera)
    raf = requestAnimationFrame(frame)
  }
  function start() {
    if (reduce) {
      renderer.render(scene, camera)
      return
    }
    if (!raf) {
      last = 0
      raf = requestAnimationFrame(frame)
    }
  }
  start()

  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    document.removeEventListener("visibilitychange", onVis)
    const textures = new Set()
    scene.traverse((o) => {
      o.geometry?.dispose()
      if (o.material) {
        if (o.material.map) textures.add(o.material.map)
        if (o.material.matcap) textures.add(o.material.matcap)
        o.material.dispose()
      }
    })
    textures.forEach((t) => t.dispose())
    renderer.dispose()
    renderer.domElement.remove()
  }
}
