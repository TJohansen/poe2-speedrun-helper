import { icon } from './icons.js'

// Only these encounters belong to the Conquerors league. They never gate the route.
const acolytes = new Map([
  ['mausoleum', 'Rite of Blood'],
  ['mawdun-mine', 'Entombed Acolyte'],
  ['apex-of-filth', 'Gnawing Alcove'],
  ['solitary-confinement', 'Ichor of Isolation'],
  ['hallowed-tombs', 'Sanguar Tomb']
])

export const collections = [
  {
    key: 'beacons', item: 'beacon', name: 'Vaal Beacons', symbol: 'crystal',
    includes: z => z.beacon === true, action: () => 'Activate the Vaal Beacon',
    guide: 'Defeat the monsters around the red stone ring, then activate the beacon. Six open the Vaal Ruins portal.',
    finish: 'All six lit. Enter the Vaal Ruins portal at the last beacon you activated.'
  },
  {
    key: 'maps', item: 'map', name: 'Treasure Map', symbol: 'map',
    includes: z => !!z.map, action: z => z.map,
    guide: 'Search these four islands in any order. Bring the pieces to Dannig in Kingsmarch to reach Plunder’s Point.',
    finish: 'All four pieces found. Visit Dannig in Kingsmarch, then ask Makoru or Rhodri for passage to Plunder’s Point.'
  },
  {
    key: 'acolytes', item: 'acolyte', name: 'Sanguar Acolytes', symbol: 'blood',
    includes: z => acolytes.has(z.id),
    action: z => z.id === 'mausoleum' ? 'Defeat the Sanguar Acolyte and take the Reforging Hammer' : 'Defeat the Sanguar Acolyte',
    guide: 'Conquerors league only. Summon Varric and use the Blood Basin in each area. Bring the Reforging Hammer to Varric in Clearfell Encampment to learn reforging.',
    finish: 'All five Sanguar Acolytes defeated.'
  }
]

export function trackers(zones, player) {
  const groups = collections.map(group => {
    const stops = zones.filter(group.includes)
    const count = stops.filter(z => player[group.key][z.id]).length
    return {...group, stops, total: count + ' / ' + stops.length, complete: count === stops.length}
  })
  function badge(group, z) {
    const found = player[group.key][z.id]
    return `<span class="collection-icon ${group.key} ${found ? 'found' : ''}" title="${group.name} · ${found ? 'Checked' : 'Unchecked'}">${icon(group.symbol)}</span>`
  }
  function objective(group, z) {
    const { key, item, name, total } = group
    const help = item === 'acolyte'
      ? `<p class="league-note">Conquerors only · ${acolytes.get(z.id)}. Summon Varric and use the Blood Basin.${z.id === 'mausoleum' ? ' Return the hammer to Varric in Clearfell Encampment to use his Reforging Bench.' : ''}</p>`
      : ''
    return `<div class="collection-task ${key}">
      <label><input type="checkbox" data-${item}="${z.id}" ${player[key][z.id] ? 'checked' : ''}>
        <span class="square">${icon('check')}</span>
        <span>${group.action(z)}</span>
      </label>
      <button data-tracker="${key}" title="View ${name} locations" aria-label="${name}, ${total}. View locations">${badge(group,z)} ${total}</button>
    </div>
    ${help}
    ${group.complete ? `<p class="collection-guidance ${key}" role="status">${group.finish}</p>` : ''}`
  }
  return {
    badges: z => groups.filter(g => g.includes(z)).map(g => badge(g,z)).join(''),
    objectives: z => groups.filter(g => g.includes(z)).map(g => objective(g,z)).join(''),
    counter(act) {
      const group = groups.find(g => g.item !== 'acolyte' && g.stops.some(z => z.act === act))
      if (!group) return ''
      return `<button data-tracker="${group.key}" class="collection-count ${group.key}">${icon(group.symbol)} ${group.name} <b>${group.total}</b></button>`
    },
    summary(open) {
      return groups.map(g => `<details class="collection-summary ${g.key}" ${open === g.key ? 'open' : ''}>
        <summary>${icon(g.symbol)} ${g.name} <span>${g.total}</span>${icon('down')}</summary>
        <p>${g.complete ? g.finish : g.guide}</p>
        <div>${g.stops.map(z => `<button data-go="${z.id}" aria-label="${z.name}, ${g.name} ${player[g.key][z.id] ? 'checked' : 'unchecked'}">
          ${badge(g,z)}${z.name}${player[g.key][z.id] ? icon('check') : icon('arrow')}</button>`).join('')}</div>
      </details>`).join('')
    }
  }
}
