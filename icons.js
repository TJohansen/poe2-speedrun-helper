const icons = {
  bookmark:'<path d="M5 3h14v18l-7-5-7 5z"/><path d="m12 6 2.5 3-2.5 3-2.5-3z" fill="currentColor" stroke="none"/>',
  resume:'<path d="M8 3 3 8l5 5M3 8h11a6 6 0 0 1 0 12H9" stroke-width="1.9"/>',
  map:'<path d="m2 5 6-3 8 3 6-3v17l-6 3-8-3-6 3Z" fill="#644323" stroke="#ffe0a0"/><path d="M8 2v17m8-14v17" stroke="#ddab66"/><path d="M4 16q2-8 9-4" stroke="#f5c67c" stroke-dasharray="1 3"/><path d="m14 8 5 5m0-5-5 5" stroke="#ffe8ae" stroke-width="2"/>',
  blood:'<path d="M12 2C10 8 4 11 5 16a7 7 0 0 0 14 0c1-5-5-8-7-14Z" fill="#711e35" stroke="#ed95a2"/><path d="M9 16q0 2 3 3" stroke="#ffc4c4"/>',
  crystal:'<path d="M12 1 19 9l-7 14L5 9Z" fill="#621e2a" stroke="#ff9986" stroke-width="1"/><path d="M12 1 9 10l3 13 3-13Z" stroke="none" fill="#ff665d"/><path d="m12 1 3 9 4-1ZM12 23 9 10l-4-1Z" stroke="none" fill="#dd3746"/><path d="m12 1 1 9-1 9-1-9Z" stroke="none" fill="#ffe1c6"/>',
  Explore: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z" fill="currentColor"/>',
  Rush: '<path d="m4 6 6 6-6 6m9-12 6 6-6 6" stroke-width="2"/>',
  Optional:'<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>',
  Required:'<path d="m4 2 3 1 12 13-3 3L3 6ZM13 21l8-8m-3 5 4 4M3 14l7 7M6 18l-4 4m3-6 4-4m3 3-4 4M12 8l5-5 4-1-1 4-5 5"/>',
  All:'<path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/>',
  focus:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/><path d="m12 8 4 4-4 4-4-4Z"/>',
  rewards:'<path d="M2 9l5-5h10l5 5-10 12ZM2 9h20M7 4l5 17 5-17M9 9l3-5 3 5"/>',
  profile:'<circle cx="12" cy="7" r="4"/><path d="M4 21c0-11 16-11 16 0Z"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  arrow:'<path d="M2 12h19m-7-7 7 7-7 7"/>',
  side:'<path d="M5 3v8q0 3 3 3h12m-5-5 5 5-5 5"/>',
  check:'<path d="m4 12 5 5L20 6" stroke-width="2.3"/>',
  hint:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3v.2"/>'
}
export const icon = key => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`

export function reward(zone) {
  if (!zone.reward) return ''
  if (zone.reward === 'Goddess of Justice') {
    return `<span class="benefit justice"><i aria-hidden="true"></i>${zone.reward}</span>`
  }
  const index = [/Cold/i, /Passive/i, /Spirit/i, /Life/i, /Mana|Ascendancy/i, /Lightning/i, /Fire/i,
    /access|vendor|bench|identification|Anvil/i, /draught/i].findIndex(pattern => pattern.test(zone.reward))
  const n = index < 0 ? 4 : index
  return `<span class="benefit jewel${n}"><i style="background-position:${n%3*50}% ${Math.floor(n/3)*50}%"></i>${zone.reward}</span>`
}
