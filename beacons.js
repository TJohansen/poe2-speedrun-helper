import { icon } from './icons.js'

// A beacon can be cleared independently of its area's campaign objectives.
export function beaconTracker(zones, lit) {
  const stops = zones.filter(z => z.beacon)
  const count = stops.filter(z => lit[z.id]).length
  const total = count + ' / ' + stops.length
  const guidance = count === stops.length
    ? '<p class="beacon-guidance" role="status">All six lit. Enter the portal to the Vaal Ruins at the last beacon you activated.</p>'
    : ''

  function crystal(id) {
    return `<span class="crystal${lit[id]?' lit':''}" title="Vaal Beacon · ${lit[id]?'Lit':'Unlit'}">${icon('crystal')}</span>`
  }
  function objective(id) {
    return `<div class="beacon-task">
      <label><input type="checkbox" data-beacon="${id}" ${lit[id]?'checked':''}>
        <span class="square">${icon('check')}</span>
        <span>Light the Vaal Beacon</span>
      </label>
      <button data-beacons title="View all six Vaal Beacons" aria-label="Vaal Beacons, ${total} lit. View locations">${crystal(id)} ${total}</button>
    </div>${guidance}`
  }
  function summary() {
    return `<section class="beacon-summary">
      <h3>${icon('crystal')} Vaal Beacons <span>${total}</span></h3>
      ${guidance || '<p>Optional. Clear the enemies around each red stone ring to light its crystal. Six open the Vaal Ruins portal.</p>'}
      <div>${stops.map(z => `<button data-go="${z.id}" aria-label="${z.name}, beacon ${lit[z.id]?'lit':'unlit'}">
        ${crystal(z.id)}${z.name}${lit[z.id]?icon('check'):icon('arrow')}</button>`).join('')}</div>
    </section>`
  }
  return { crystal, objective, summary, total }
}
