import { icon, reward } from './icons.js'
import { boons } from './expedition.js'
import { bonusHelp } from './bonus-help.js'

// Most areas grant the reward on their last task. In these areas, later
// objectives only move the player onward. The three tattoos are independent.
const claimTask = {
  'ogham-village': 0,
  'ogham-manor': 1,
  'spires-deshar': 0,
  'jungle-ruins': 1,
  machinarium: 2
}

function claimed(zone, done, checked) {
  if (zone.id === 'halls-dead') return zone.choices.every((_, i) => checked(zone.id, i))
  return done(zone.id) || checked(zone.id, claimTask[zone.id] ?? zone.tasks.length - 1)
}

// Match only permanent campaign stats. Vendors, benches, trials, and
// post-campaign boons have their own entries in All rewards.
const stats = {
  passives: { label: 'Weapon set passive points', match: /Passive Skill Points/, gem: 1 },
  spirit: { label: 'Spirit', match: /Spirit/, gem: 2 },
  cold: { label: 'Cold resistance', match: /Cold Resistance/, gem: 0, percent: true },
  lightning: { label: 'Lightning resistance', match: /Lightning Resistance/, gem: 5, percent: true },
  fire: { label: 'Fire resistance', match: /Fire Resistance/, gem: 6, percent: true },
  life: { label: 'Maximum life', match: /^\+\d+ Maximum Life$/i, gem: 3 },
  charms: { label: 'Charm slots', match: /Charm Slot/, gem: 7 },
  mana: { label: 'Increased maximum mana', match: /increased maximum mana/i, gem: 4, percent: true },
  lifePercent: { label: 'Increased maximum life', match: /increased maximum life/i, gem: 3, percent: true }
}

const statFor = name => Object.keys(stats).find(key => stats[key].match.test(name))
const amount = text => Number.parseInt(text, 10)
const permanent = zone => zone.reward && (zone.choices || statFor(zone.reward))

export function hasMissing(all, player, done, checked) {
  // Don't alert while the player is still working on the current area.
  return all.slice(0, Math.max(0, all.findIndex(z => z.id === player.progress)))
    .some(z => permanent(z) && !claimed(z, done, checked))
}

function tally(zones, player, done, checked) {
  const totals = Object.fromEntries(Object.keys(stats).map(key => [key, { collected: 0, expected: 0 }]))
  function count(label, obtained) {
    const key = statFor(label)
    if (!key) return
    totals[key].expected += amount(label)
    if (obtained) totals[key].collected += amount(label)
  }
  for (const z of zones) {
    if (!z.reward) continue
    count(z.reward, claimed(z, done, checked))
    // A resistance tattoo can replace an attribute. Never assume a choice.
    if (z.id === 'halls-dead') {
      z.choices.forEach((options, i) => {
        const pick = player.picks[z.id]?.[i]
        if (options.includes(pick)) count(pick, checked(z.id, i))
      })
    }
  }
  return totals
}

function statTable(totals) {
  return `<table class="bonus-stats" aria-label="Campaign bonuses at your progress marker">
    <thead><tr><th scope="col">Bonus</th><th scope="col">Collected</th><th scope="col">Expected</th></tr></thead>
    <tbody>${Object.entries(totals).map(([key, { collected, expected }]) => {
      if (!expected && !['passives', 'spirit'].includes(key)) return ''
      const { label, percent, gem } = stats[key]
      const value = n => (n ? '+' : '') + n + (percent ? '%' : '')
      return `<tr data-stat="${key}" class="${collected < expected ? 'shortfall' : ''}">
        <th scope="row"><span><i aria-hidden="true" style="background-position:${gem%3*50}% ${Math.floor(gem/3)*50}%"></i>${label}</span></th>
        <td data-collected="${collected}">${value(collected)}</td><td data-expected="${expected}">${value(expected)}</td>
      </tr>`
    }).join('')}</tbody>
  </table>`
}

function choiceLinks(zones, player, done, checked) {
  return zones.filter(z => z.choices).map(z => {
    const tattoos = z.id === 'halls-dead'
    const groups = tattoos ? z.choices : [z.choices]
    const choices = groups.map((options, i) => {
      const selected = player.picks[z.id]?.[i]
      const collected = tattoos ? checked(z.id, i) : claimed(z, done, checked)
      if (!selected && !collected) return ''
      const label = tattoos ? z.choiceNames[i] : z.id === 'valley-titans' ? 'Clan Relics' : z.reward
      const value = options.includes(selected) ? selected : 'Record your choice'
      return `<span><strong>${label}</strong>${value}${collected ? '' : ' · Unchecked'}</span>`
    }).join('')
    return choices ? `<button data-go="${z.id}"><span>${choices}</span>${icon('arrow')}</button>` : ''
  }).join('')
}

function missingLink(z, here, checked) {
  let label = z.reward
  if (z.id === 'halls-dead') {
    const count = z.choices.filter((_, i) => !checked(z.id, i)).length
    label = count === 1 ? '1 tattoo remaining' : count + ' tattoos remaining'
  }
  return `<button data-go="${z.id}">
    <span>${label}${z.id === here.id ? '<small>Current area</small>' : ''}</span>
    <span>${z.name}</span>${icon('arrow')}</button>`
}

function characterBonuses({all, numerals, player, done, checked}) {
  const index = Math.max(0, all.findIndex(z => z.id === player.progress))
  const here = all[index]
  const reached = all.slice(0, index + 1)
  const missing = reached.filter(z => permanent(z) && !claimed(z, done, checked))
  const choices = choiceLinks(reached, player, done, checked)
  return `<p class="bonus-through">${icon('focus')}<span>Through Act ${numerals[here.act]} · <b>${here.name}</b></span></p>
    ${statTable(tally(reached, player, done, checked))}
    <p class="bonus-note">Checklist totals include campaign bonuses and recorded choices. Gear, penalties and Expedition boons are excluded.</p>
    ${bonusHelp()}
    ${missing.length ? `<section class="bonus-missing"><h3>Missing upgrades · ${missing.length}</h3>
      ${missing.map(z => missingLink(z, here, checked)).join('')}</section>`
      : `<p class="bonus-complete">${icon('check')} No missing upgrades so far</p>`}
    ${choices ? `<section class="bonus-choices"><h3>Selected bonuses</h3>${choices}</section>` : ''}`
}

function allRewards({acts, all, regions, numerals, player, done, checked, collectionSection}) {
  const { passives, spirit } = tally(all, player, done, checked)
  const expedition = boons.map(z => `
    <label><input type="checkbox" data-boon="${z.id}" ${checked(z.id,0)?'checked':''}>
      <span class="square">${icon('check')}</span><span>${z.name} · ${z.tasks[0]}</span></label>`).join('')
  return `<p class="totals">${passives.collected} / ${passives.expected} weapon set passive points &ensp; · &ensp; ${spirit.collected} / ${spirit.expected} Spirit</p>
    ${collectionSection}
    ${acts.map((zones,i) => `<h3>Act ${numerals[i]} · ${regions[i]}</h3>`+zones.filter(z => z.reward).map(z => `
      <button data-go="${z.id}" class="reward-link">${claimed(z, done, checked)?icon('check'):'<i></i>'}
        <span>${z.name}</span>${reward(z)}<small>${player.picks[z.id]?.filter(Boolean).join(' · ') || ''}</small></button>`).join('')).join('')}
    <h3>Post-campaign · Expedition</h3><p>Tracked separately from campaign totals.</p>
    <div class="objectives">${expedition}</div><p id="expedition-status" class="profile-status" role="alert"></p>`
}

export function rewards(context) {
  const {popup, dialog} = context
  popup('Campaign rewards', `
    <div class="reward-tabs" role="tablist" aria-label="Campaign rewards">
      <button role="tab" id="tab-bonuses" data-reward-tab="bonuses" aria-controls="character-bonuses" aria-selected="true">Character bonuses</button>
      <button role="tab" id="tab-all" data-reward-tab="all" aria-controls="all-rewards" aria-selected="false" tabindex="-1">All rewards</button>
    </div>
    <div role="tabpanel" id="character-bonuses" aria-labelledby="tab-bonuses" tabindex="0">${characterBonuses(context)}</div>
    <div role="tabpanel" id="all-rewards" aria-labelledby="tab-all" tabindex="0" hidden>${allRewards(context)}</div>`)

  const tabs = [...dialog.querySelectorAll('[data-reward-tab]')]
  function select(tab) {
    for (const button of tabs) {
      button.setAttribute('aria-selected', button === tab)
      button.tabIndex = button === tab ? 0 : -1
      dialog.querySelector('#' + button.getAttribute('aria-controls')).hidden = button !== tab
    }
    tab.focus({preventScroll:true})
  }
  for (const tab of tabs) {
    tab.onclick = () => select(tab)
    tab.onkeydown = e => {
      if (e.key === 'Home') select(tabs[0])
      else if (e.key === 'End') select(tabs[1])
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') select(tabs.find(t => t !== tab))
      else return
      e.preventDefault()
    }
  }
  if (context.initialTab === 'all') select(tabs[1])
  dialog.querySelector('.bonus-help').ontoggle = e => {
    if (e.target.open) e.target.scrollIntoView({block:'nearest'})
  }
}
