import { wind } from './wind.js'

export function scenery(land, weather, canvas) {
  wind(canvas)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let requested, visible, warm, current, timer, sequence = 0
  const source = (act,hd) => `art/${act}${hd ? '@2x' : ''}.webp`
  const highRes = () => land.clientWidth * devicePixelRatio > 1700 && !navigator.connection?.saveData
  const image = (url,priority) => {
    const img = new Image()
    img.fetchPriority = priority
    img.alt = ''
    img.src = url
    return img
  }

  // Never clear a visible scene while another image is in flight. Only the
  // latest selection may commit, even when images finish decoding out of order.
  async function show(act) {
    current = act
    const hd = highRes()
    const url = source(act,hd)
    if (url === requested) return
    const request = ++sequence
    requested = url
    clearTimeout(timer)
    land.style.setProperty('--tile', `${(act-1)%3*50}% ${act>3?100:0}%`)
    if (visible?.getAttribute('src') === url) return

    let next = null
    for (const candidate of hd ? [url,source(act,false)] : [url]) {
      const img = warm?.getAttribute('src') === candidate ? warm : image(candidate,'high')
      warm = null
      img.fetchPriority = 'high'
      try {
        await img.decode()
        next = img
        break
      } catch {
        if (request !== sequence) return
      }
    }
    if (request !== sequence) return
    const previous = visible
    visible = next
    weather.dataset.act = act
    land.classList.toggle('preview', !next)
    if (next) land.prepend(next)
    else {
      // The small atlas already contains a preview for the requested act.
      requested = null
      land.querySelectorAll('img').forEach(img => img.remove())
    }
    if (previous && next) {
      if (!reduced.matches && land.dataset.act !== String(act)) {
        land.append(previous)
        const fade = previous.animate([{opacity:1},{opacity:0}],{duration:360,fill:'forwards'})
        fade.onfinish = () => previous.remove()
      } else previous.remove()
    }
    land.dataset.act = act
    // Limit speculation to one neighbouring act, after first paint.
    if (!navigator.connection?.saveData && act < 6) {
      timer = setTimeout(() => { warm = image(source(act+1,highRes()),'low') }, 1400)
    }
  }
  new ResizeObserver(() => { if (current) show(current) }).observe(land)
  return show
}
