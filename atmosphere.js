const colors = ['#ff904f', '#ffc773', '#b9ff89', '#b8dafa', '#ff6934', '#d09aff']

// Reuse soft light sprites for both airborne sparks and low banks of mist.
function glow(color, size) {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = size
  const ctx = sprite.getContext('2d')
  const r = size / 2
  const gradient = ctx.createRadialGradient(r, r, 0, r, r, r)
  gradient.addColorStop(0, color)
  gradient.addColorStop(0.4, color + '68')
  gradient.addColorStop(1, color + '00')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  return sprite
}

export function atmosphere(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const lights = colors.map(color => glow(color, 32))
  const mist = glow('#dce7ed', 256)
  const motes = Array.from({ length: 84 }, () => ({
    x: 0.42 + Math.random() * 0.57,
    phase: Math.random(),
    speed: 0.6 + Math.random() * 0.8,
    size: 0.5 + Math.random() ** 3 * 1.2
  }))
  let timer

  function draw() {
    const act = Number(canvas.dataset.act)
    const rain = act === 4
    const t = performance.now() / 1000
    const w = canvas.width
    const h = canvas.height
    ctx.clearRect(0, 0, w, h)
    ctx.globalAlpha = 0.09
    for (let i = 0; i < 6; i++) {
      const x = 0.30 + i * 0.09 + 0.08 * Math.sin(t * 0.13 + i * 2)
      const y = 0.57 + i * 0.026 + 0.02 * Math.cos(t * 0.21 + i)
      ctx.drawImage(mist, x * w, y * h, w * 0.37, h * 0.1)
    }

    ctx.strokeStyle = '#cce7ff'
    ctx.fillStyle = colors[act - 1] || colors[0]
    const count = rain ? motes.length : 36
    for (let i = 0; i < count; i++) {
      const { x, phase, speed, size } = motes[i]
      const p = (phase + t * speed * (rain ? 0.65 : 0.043)) % 1
      const fade = Math.sin(p * Math.PI)
      if (rain) {
        const px = (x - p * 0.08) * w
        ctx.globalAlpha = fade * 0.19
        ctx.beginPath()
        ctx.moveTo(px, p * h)
        ctx.lineTo(px - size * 2, p * h + size * 14)
        ctx.stroke()
      } else {
        const px = w * x + 16 * Math.sin(t * 0.5 + i) + 45 * p
        const py = h * (0.92 - p * speed * 0.52)
        ctx.globalAlpha = fade * (0.64 + 0.3 * Math.sin(t * 2 * speed + i))
        ctx.drawImage(lights[act - 1] || lights[0], px - size * 5, py - size * 5, size * 10, size * 10)
        ctx.beginPath()
        ctx.ellipse(px, py, size * 0.7, size * 1.4, 0.6, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    timer = setTimeout(draw, 40)
  }

  function refresh() {
    clearTimeout(timer)
    // Limit the backing store on ultrawide and high-density screens.
    const scale = Math.min(1, 1600 / canvas.clientWidth, 1200 / canvas.clientHeight)
    canvas.width = Math.round(canvas.clientWidth * scale)
    canvas.height = Math.round(canvas.clientHeight * scale)
    if (canvas.width && canvas.height && !document.hidden && !reduced.matches) draw()
  }

  const resize = new ResizeObserver(refresh)
  resize.observe(canvas)
  reduced.addEventListener('change', refresh)
  document.addEventListener('visibilitychange', refresh)
  refresh()
}
