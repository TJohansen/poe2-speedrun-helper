import { boons } from './expedition.js'
import { early } from './early.js'
import { middle } from './middle.js'
import { late } from './late.js'
import { updateProgress } from './progress.js'
import { beaconTracker } from './beacons.js'
import { rewards as showRewards, hasMissing } from './rewards.js'
import { profiles } from './profiles.js'
import { icon, reward } from './icons.js'
import { renderTimeline } from './timeline.js'
import { atmosphere } from './atmosphere.js'
import { scenery } from './scene.js'

const acts = [...early, ...middle, ...late]
const all = acts.flatMap((zones, act) => zones.map(zone => ({...zone, act})))
const byId = new Map(all.map(z => [z.id, z]))
const regions = ['Ogham', 'The Vastiri Desert', 'The Vaal Jungle', 'The Karui Archipelago', 'Oriath', 'The Corrupted Expanse']
const numerals = ['I','II','III','IV','V','VI']
const colors = ['#81f5e7','#ffc580','#89efbc','#94daff','#ffac91','#e4afff']
const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
const showAct = scenery($('#land'), $('#weather'), $('#cloth'))

// Backdrop events target the dialog as well. Require both ends outside so
// selecting text or dragging a scrollbar out of the panel never dismisses it.
function onBackdrop(event) {
  if (event.target !== dialog) return false
  const rect = dialog.getBoundingClientRect()
  return event.clientX < rect.left || event.clientX > rect.right ||
    event.clientY < rect.top || event.clientY > rect.bottom
}
let startedOutside = false
dialog.addEventListener('pointerdown', event => { startedOutside = onBackdrop(event) })
dialog.addEventListener('click', event => {
  if (startedOutside && onBackdrop(event)) dialog.close()
  startedOutside = false
})
const store = profiles([...all,...boons], () => { resetView(); render(); window.scrollTo(0,0) })
const player = () => store.current
const marker = () => byId.get(player().progress)
const route = () => acts[player().act]
const current = () => route().find(z => z.id === player().position[player().act]) || route()[0]
const checked = (id,i) => !!player().checks[id]?.[i]
const done = id => byId.get(id).tasks.every((_, i) => checked(id,i))
const strip = text => text.replace(/\.$/,'')
let filter = 'All', hide = false, expanded, hintOpen = false, messageTimer
function resetView() {
  filter = 'All'
  expanded = null
  hide = hintOpen = false
}
function notify(text) {
  $('#notice').textContent = text
  clearTimeout(messageTimer)
  messageTimer = setTimeout(() => $('#notice').textContent = '', 4000)
}
async function saveProgress() {
  const error = await store.save()
  const status = dialog.open && dialog.querySelector('#expedition-status')
  if (status) {
    status.textContent = error
    if (error) status.scrollIntoView({block:'nearest'})
  } else if (error) notify(error)
}
function update(top = false) {
  saveProgress()
  render()
  if (top) window.scrollTo(0,0)
}
function go(id, focus = true) {
  const dest = byId.get(id)
  if (!dest) return
  if (player().act !== dest.act) resetView()
  player().act = dest.act
  player().position[dest.act] = id
  player().focus = focus
  expanded = null
  hintOpen = false
  update(true)
}
function toggleMode() {
  if (player().focus) resetView()
  go(current().id,!player().focus)
}
function navigate(offset) {
  const next = all[all.findIndex(z => z.id === current().id) + offset]
  if (next) go(next.id)
  else if (offset > 0) { toggleMode(); rewards() }
}
function recordWork(id) {
  const before = player().progress
  updateProgress(player(), all, id)
  // The last visited stop and the campaign marker have different purposes.
  // In Overview, follow new progress within the act unless backfilling a gap.
  if (!player().focus && before !== player().progress && marker().act === player().act) {
    player().position[player().act] = player().progress
  }
}
function advanceOverview(id) {
  if (player().focus || current().id !== id || !done(id)) return
  const zones = route()
  const index = zones.findIndex(z => z.id === id)
  const next = zones.slice(index+1).find(z => !done(z.id)) || zones.find(z => !done(z.id))
  if (next) player().position[player().act] = next.id
}
function toggleZone(id, finish = false) {
  const z = byId.get(id)
  const value = finish || !done(id)
  player().checks[id] = z.tasks.map(() => value)
  if (value) recordWork(id)
  if (finish) return navigate(1)
  advanceOverview(id)
  if (value && expanded === id) expanded = null
  update()
}
function box(label, active, data) {
  return `<button class="box" role="checkbox" aria-label="${label}" aria-checked="${active}" ${data}>${icon('check')}</button>`
}
function pinControl(z) {
  return marker().id === z.id
    ? `<span class="saved-place">${icon('bookmark')} Current area</span>`
    : `<button data-set-progress="${z.id}" title="Move your campaign marker here">${icon('bookmark')} Set as current area</button>`
}
function resumeControl() {
  const target = marker()
  if (target.id === current().id) return ''
  const act = numerals[target.act]
  const label = `Resume Act ${act} · ${target.name}`
  return `<button data-resume aria-label="${label}" title="${label}">${icon('resume')}<span>Resume</span> <b>Act ${act}</b></button>`
}
function objectives(z, beacons) {
  const choices = z.choices ? (Array.isArray(z.choices[0]) ? z.choices : [z.choices]) : []
  return `<div class="objectives">${z.tasks.map((text,i) => `
    <label><input type="checkbox" data-zone="${z.id}" data-task="${i}" ${checked(z.id,i)?'checked':''}>
    <span class="square">${icon('check')}</span><span>${strip(text)}</span></label>`).join('')}
    ${z.beacon ? beacons.objective(z.id) : ''}
    ${choices.map((options,i) => `<label class="choice"><span>${choices.length > 1 ? z.tasks[i] : 'Reward choice'}</span>
      <select data-zone="${z.id}" data-pick="${i}"><option value="">Choose a bonus…</option>
      ${options.map(option => `<option ${player().picks[z.id]?.[i]===option?'selected':''}>${option}</option>`).join('')}</select>
      <small>${player().picks[z.id]?.[i] || ''}</small></label>`).join('')}</div>`
}
function detour(z) {
  if (!z.branch) return ''
  const parent = byId.get(z.branch)
  const target = byId.get(z.returnTo || z.branch)
  const leadsOn = route().some(other => other.branch === z.id)
  if (leadsOn) return `<p class="return">${icon('side')} From <button data-go="${parent.id}">${parent.name}</button></p>`
  return `<p class="return">${icon('side')} From <button data-go="${parent.id}">${parent.name}</button> · Return to <button data-go="${target.id}">${target.name}</button></p>`
}
function focusView(z, beacons) {
  const next = all[all.findIndex(zone => zone.id === z.id)+1]
  return `<div class="chapter">
    <div class="focus-info">
      <div class="eyebrow">Act ${numerals[player().act]} <span>/</span> ${z.type}</div>
      <h1 class="${z.name.length > 21 ? 'long' : z.name.length > 12 ? 'medium' : ''}">${z.name}</h1>
      ${objectives(z, beacons)}
      ${reward(z)}
      ${detour(z)}
      <div class="area-actions">
        <details ${hintOpen?'open':''}><summary>${icon('hint')} Area hint ${icon('down')}</summary><p>${z.hint}</p></details>
        ${pinControl(z)}
      </div>
    </div>
    <div class="steps"><button class="primary" data-finish="${z.id}">${done(z.id) ? (next?'Next area':'View rewards') : 'Complete area'} ${icon('arrow')}</button>
    ${!done(z.id) && next ? '<button class="skip" data-next>Skip for now</button>' : ''}</div></div>`
}
function overviewView(beacons) {
  const count = route().filter(z => done(z.id)).length
  return `<div class="chapter"><div class="eyebrow">Act ${numerals[player().act]} <i class="rule"></i></div>
    <h1 class="${regions[player().act].length>15?'long':''}">${regions[player().act]}</h1>
    <div class="progress"><progress max="${route().length}" value="${count}" aria-label="Areas completed"></progress><span><b>${count}</b> / ${route().length} areas</span></div>
    <button class="primary" data-mode>${icon('focus')} Focus mode</button>
    ${route().some(z => z.beacon) ? `<button data-beacons class="beacon-count">${icon('crystal')} Vaal Beacons <b>${beacons.total}</b></button>` : ''}</div>`
}
function list(beacons = beaconTracker(all, player().beacons)) {
  $('#filters').innerHTML = `<div class="tabs">${['All','Explore','Required','Rush','Optional'].map(f =>
    `<button data-filter="${f}" aria-pressed="${filter===f}">${icon(f)}${f==='All'?'All areas':f}</button>`).join('')}</div>
    <button id="hide" role="switch" aria-checked="${hide}">Hide completed <i></i></button>`
  const visible = route().filter(z => (filter === 'All' || filter === z.type) && (!hide || !done(z.id)))
  $('#list').innerHTML = visible.length ? `
    <div class="labels"><span>Area</span><span>Route</span><span>Objective</span><span>Reward</span></div>
    ${visible.map(z => {
      const open = expanded === z.id
      const task = z.summary || z.tasks.find(t => /^Defeat|^Find |^Use |^Read /.test(t)) || z.tasks[0]
      return `<article class="${done(z.id)?'done':''} ${marker().id===z.id?'active':''}">
        <div class="row">
          ${box(z.name,done(z.id),'data-all="'+z.id+'"')}
          <button class="area" data-expand="${z.id}" aria-expanded="${open}">
            <span class="name">${z.branch?icon('side'):''}${z.name}${z.beacon ? beacons.crystal(z.id) : ''}</span>
            <span class="type ${z.type}">${icon(z.type)}${z.type}</span>
            <span class="task">${strip(task)}${!z.summary && z.tasks.length>1?` <small>+${z.tasks.length-1}</small>`:''}</span>
            ${reward(z)||'<span class="empty">—</span>'}
            ${icon('down')}
          </button>
        </div>
        ${open?`<div class="extra">${objectives(z, beacons)}<div>${detour(z)}<p>${z.hint}</p>
          <button class="link" data-go="${z.id}">${icon('focus')} Open in focus mode ${icon('arrow')}</button>
          ${pinControl(z)}</div></div>`:''}
      </article>`
    }).join('')}` : '<p class="nothing">No areas match these filters. <button class="link" data-reset>Show all areas</button></p>'
}
function render() {
  const {act, focus, name} = player()
  const missing = hasMissing(all, player(), done, checked)
  document.body.classList.toggle('focus',focus)
  document.body.style.setProperty('--accent',colors[act])
  document.body.style.setProperty('--progress-color',colors[marker().act])
  showAct(act+1)
  $('#acts').innerHTML = '<span>Act</span>'+ numerals.map((n,i) =>
    `<button data-act="${i}" aria-label="Act ${n}"
        ${i===marker().act ? `class="has-progress" title="Your progress · ${marker().name}" aria-description="Your progress · ${marker().name}"` : ''} ${i===act?'aria-current="page"':''}>${n}</button>`).join('')
  $('#tools').innerHTML = `
    ${resumeControl()}
    ${focus ? `<button id="overviewMode" data-mode aria-label="Overview">${icon('All')} <span>Overview</span></button>` : ''}
    <button id="summary" aria-label="Rewards" ${missing?'data-missing title="Missing permanent upgrades" aria-description="Missing permanent upgrades"':''}>${icon('rewards')} <span>Rewards</span></button>
    <button id="profile" aria-label="Character profiles" aria-haspopup="menu" aria-expanded="false">${icon('profile')} <span></span>${icon('down')}</button>`
  $('#profile span').textContent = name
  const beacons = beaconTracker(all, player().beacons)
  const previous = $('.focus-info')
  const scroll = previous && $('[data-finish]').dataset.finish === current().id ? previous.scrollTop : 0
  $('#hero').innerHTML = focus ? focusView(current(), beacons) : overviewView(beacons)
  if (focus) {
    $('#list').replaceChildren()
    $('.focus-info').scrollTop = scroll
    $('details').ontoggle = e => {
      if (e.target.open && !hintOpen) e.target.querySelector('p').scrollIntoView({block:'nearest'})
      hintOpen = e.target.open
    }
    renderTimeline($('#timeline'),route(),current().id,done,go,player().progress)
  } else list(beacons)
}
function popup(title,body) {
  dialog.innerHTML = `<button aria-label="Close" class="close">×</button><h2>${title}</h2>${body}`
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.showModal()
}
function rewards(initialTab = 'bonuses') {
  showRewards({
    acts, all, regions, numerals, player: player(), done, checked, popup, dialog, initialTab,
    beaconSection: beaconTracker(all, player().beacons).summary()
  })
}
$('#privacy').onclick = () => popup('Privacy', `
  <p>Exile’s Path keeps character names, progress, choices and preferences in this browser. The app has no analytics, tracking cookies or account sign-in. It never uploads your saves.</p>
  <p>Use a nickname. Anyone sharing this browser profile and other pages on the same web origin can access these unencrypted saves. JSON exports also include your character name in the filename.</p>
  <p>Delete a profile under <b>Edit profile</b>. If the app repairs incompatible data, you can download or discard the recovery copy from the character menu. Clearing site data removes local saves and preferences, but leaves downloaded files on your device.</p>
  <p>GitHub Pages logs visitors’ IP addresses for security when hosting this site. <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" rel="noreferrer">GitHub’s data collection notice</a></p>`)
$('#help').onclick = () => popup('About the route',`
  <p>Expand an area to check individual tasks, or tick its square to complete the area. Vaal Beacons have separate checks. A bent arrow marks a side trip. The timeline shows a suggested travel order, including returns and waypoint travel.</p>
  <p><b>Explore</b> for a character bonus or unlock. <b>Required</b> marks story steps. <b>Rush</b> through transit areas and skip <b>Optional</b> detours if you like. Some upgrade areas also contain required story objectives.</p>
  <p>In focus mode use ← and → to browse without checking anything. Press F to switch views. Progress is local to this browser. Export a backup under your character name.</p>
  <p>The diamond below an act marks your progress. Its color matches the Resume arrow. Browse freely and choose <b>Resume</b> to return. Checking new objectives or skipping your current stop advances the marker. Choose <b>Set as current area</b> to move it manually.</p>
  <p>Rewards shows bonuses through your marked area. The amber dot flags earlier upgrades you may have missed. Open All rewards for the full route and Vaal Beacon locations.</p>
  <p>Community 1.0 route, pending in-game verification. Track Expedition boons under Rewards. More details and sources for <a href="early-sources.md">Acts I–II</a>, <a href="middle-sources.md">III–IV</a> and <a href="late-sources.md">V–VI</a>.</p>`)
document.addEventListener('click', e => {
  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset
  if (d.go) { dialog.close(); go(d.go) }
  else if (b.id==='profile') store.menu(b,dialog)
  else if (b.id==='summary') rewards()
  else if ('beacons' in d) rewards('all')
  else if ('resume' in d) go(player().progress)
  else if (d.setProgress) {
    updateProgress(player(), all, d.setProgress, 'set')
    player().position[player().act] = d.setProgress
    update()
    notify('Progress set to ' + marker().name)
  }
  else if ('act' in d) {
    resetView()
    player().act = Number(d.act)
    update(true)
  } else if ('mode' in d || b.id==='brand' && player().focus) toggleMode()
  else if (b.id==='brand' || 'reset' in d) { resetView(); render(); window.scrollTo(0,0) }
  else if (d.filter) { filter=d.filter; list() }
  else if (b.id==='hide') { hide=!hide; list() }
  else if (d.expand) { expanded=expanded===d.expand ? null : d.expand; list() }
  else if (d.all) toggleZone(d.all)
  else if (d.finish) toggleZone(d.finish,true)
  else if ('next' in d) {
    updateProgress(player(), all, current().id, 'skip')
    navigate(1)
  }
  if (e.detail===0 && !b.isConnected && !dialog.open) {
    const key = ['expand','filter','all','act'].find(k => k in d)
    const target = key ? $(`button[data-${key}="${d[key]}"]`) : b.id ? document.getElementById(b.id) : null
    target?.focus({preventScroll:true})
  }
})
document.addEventListener('change',e => {
  const {zone,task,pick,boon,beacon} = e.target.dataset
  if (beacon) {
    player().beacons[beacon] = e.target.checked
    if (e.target.checked) recordWork(beacon)
    update()
    $(`[data-beacon="${beacon}"]`)?.focus({preventScroll:true})
    $('#hero .beacon-guidance, #list .beacon-guidance')?.scrollIntoView({block:'nearest'})
    return
  }
  if (boon) {
    player().checks[boon] = [e.target.checked]
    saveProgress()
    return
  }
  if (!zone) return
  if (task!==undefined) {
    (player().checks[zone] ??= [])[task] = e.target.checked
    if (e.target.checked) recordWork(zone)
    advanceOverview(zone)
  }
  if (pick!==undefined) {
    (player().picks[zone] ??= [])[pick] = e.target.value
    if (e.target.value) recordWork(zone)
  }
  if (!player().focus && hide && done(zone)) expanded = null
  update()
  $(`[data-zone="${zone}"][data-${task!==undefined?'task':'pick'}="${task??pick}"]`)?.focus({preventScroll:true})
})
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || dialog.open || e.target.closest('select,input:not([type="checkbox"]),textarea,[contenteditable="true"]')) return
  if (e.key.toLowerCase()==='f') toggleMode()
  if (player().focus && ['ArrowRight','ArrowLeft'].includes(e.key)) {
    e.preventDefault()
    navigate(e.key==='ArrowRight'?1:-1)
  }
})
render()
atmosphere($('#weather'))
