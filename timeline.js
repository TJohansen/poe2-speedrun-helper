const observers = new WeakMap()

// Reserve one column per leaf. Sibling routes get separate tracks and
// their shared point of departure sits halfway between them.
function layout(zones) {
  const nodes = zones.map(zone => ({ zone, children: [] }))
  const byId = new Map(nodes.map(node => [node.zone.id, node]))
  const main = []
  for (const node of nodes) {
    const parent = byId.get(node.zone.branch)
    const route = parent ? parent.children : main
    node.from = parent || main.at(-1)
    route.push(node)
  }

  let columns = 0
  let depth = 0
  function place(node, level) {
    depth = Math.max(depth, level)
    const start = columns
    node.level = level
    for (const child of node.children) place(child, level + 1)
    if (!node.children.length) columns++
    node.x = (start + columns) * 50
  }
  for (const node of main) place(node, 0)
  return { nodes, columns, depth }
}

export function renderTimeline(container, zones, currentId, isDone, select, progressId) {
  const focused = container.contains(document.activeElement)
  observers.get(container)?.disconnect()
  container.replaceChildren()
  if (!zones.length) return
  const { nodes, columns, depth } = layout(zones)
  const width = columns * 100
  // Reserve the same space for nested branches and wrapped labels in every act.
  const base = 120
  const height = base + 72

  container.innerHTML = `
    <nav class="tl" aria-label="Zone timeline">
      <button class="tl-arrow" type="button" aria-label="Scroll to earlier zones"></button>
      <div class="tl-scroll">
        <div class="tl-track">
          <svg aria-hidden="true" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none"></svg>
        </div>
      </div>
      <button class="tl-arrow" type="button" aria-label="Scroll to later zones"></button>
    </nav>`
  const [prev, viewport, next] = container.firstElementChild.children
  container.style.setProperty('--axis', base + 'px')
  const track = viewport.firstElementChild
  const svg = track.firstElementChild
  track.style.setProperty('--columns', columns)
  track.style.height = height + 'px'

  function line(d, active) {
    const path = document.createElementNS(svg.namespaceURI, 'path')
    path.setAttribute('d', d)
    if (active) path.classList.add('tl-lit')
    svg.append(path)
  }
  line(`M0 ${base}H${width}`)
  function axis(node) {
    if (!node.level) return base
    if (!node.children.length) return 54
    return base - node.level * (base - 54) / depth
  }
  let current
  for (const node of nodes) {
    const { zone, level, x, from } = node
    const y = axis(node)
    const active = zone.id === currentId
    const done = isDone(zone.id)
    if (level) {
      const mid = (y + axis(from)) / 2
      line(`M${from.x} ${axis(from)} C${from.x} ${mid} ${x} ${mid} ${x} ${y}`, active)
    } else if (active && from) {
      line(`M${from.x} ${base}H${x}`, true)
    }

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'tl-stop'
    if (level) button.classList.add(node.children.length ? 'tl-mid' : 'tl-side')
    if (active) {
      current = button
      button.setAttribute('aria-current', 'step')
    }
    button.style.left = x / width * 100 + '%'
    button.style.top = y + 'px'
    button.innerHTML = '<i aria-hidden="true"></i><span></span>'
    button.lastElementChild.textContent = zone.name
    button.setAttribute('aria-label', [
      zone.name, level && 'Side trip from ' + from.zone.name, done && 'Completed'
    ].filter(Boolean).join(', '))
    if (zone.id === progressId) {
      button.classList.add('is-progress')
      button.title = 'Your progress · ' + zone.name
      button.setAttribute('aria-description', 'Your campaign progress')
    }
    button.classList.toggle('tl-done', done)
    button.addEventListener('click', () => select(zone.id))
    track.append(button)
  }

  function updateArrows() {
    prev.disabled = viewport.scrollLeft < 1
    next.disabled = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 1
  }
  function center() {
    if (current) viewport.scrollLeft = current.offsetLeft - viewport.clientWidth / 2
    updateArrows()
  }
  for (const arrow of [prev, next]) {
    arrow.onclick = () => viewport.scrollBy({
      left: viewport.clientWidth * (arrow === prev ? -0.8 : 0.8),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
  }
  viewport.addEventListener('scroll', updateArrows)
  const observer = new ResizeObserver(center)
  observer.observe(viewport)
  observers.set(container, observer)
  if (focused) current?.focus({ preventScroll: true })
  center()
}
