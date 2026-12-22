import { moving, toggleWind } from './wind.js'
import { collections } from './collections.js'
import { inferProgress } from './progress.js'
const key = 'poe2-speedrun-helper.profiles.v1'
const record = value => value && typeof value === 'object' && !Array.isArray(value)
const validName = name => typeof name === 'string' && name.trim() && name.length <= 32 &&
  !/[<>\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/u.test(name)

export function profiles(zones, onSwitch) {
  const byId = new Map(zones.map(zone => [zone.id, zone]))
  const isAct = value => Number.isInteger(value) && value >= 0 && value < 6
  const route = zones.filter(zone => isAct(zone.act))
  const empty = name => ({
    name, act: 0, position: {}, checks: {}, picks: {}, focus: false,
    progress: route[0].id, beacons: {}, maps: {}, acolytes: {}
  })

  // Rebuild from known fields so a backup cannot introduce arbitrary object keys.
  function decode(data, recover) {
    let damaged = false
    function invalid() {
      if (!recover) throw Error()
      if (!damaged) recover()
      damaged = true
    }
    if (!record(data) || !validName(data.name) || !isAct(data.act) ||
        typeof data.focus !== 'boolean' || !record(data.position) ||
        !record(data.checks) || !record(data.picks)) return invalid()
    const profile = empty(data.name.trim())
    profile.act = data.act
    profile.focus = data.focus
    for (const [act, id] of Object.entries(data.position)) {
      if (!isAct(+act) || String(+act) !== act || byId.get(id)?.act !== +act) { invalid(); continue }
      profile.position[act] = id
    }
    for (const [id, flags] of Object.entries(data.checks)) {
      const zone = byId.get(id)
      if (!zone || !Array.isArray(flags) || flags.some(flag => flag !== null && typeof flag !== 'boolean')) {
        invalid()
        continue
      }
      // In older profiles the map piece was the first checkbox on each island.
      // Split it out exactly once, including on partially completed islands.
      const legacyMap = zone.map && data.maps === undefined
      if (legacyMap && flags[0]) profile.maps[id] = true
      const tasks = legacyMap ? flags.slice(1) : flags
      if (tasks.length > zone.tasks.length) invalid()
      profile.checks[id] = tasks.slice(0,zone.tasks.length).map(Boolean)
    }
    // Before progress markers, the Drowned City waypoint completed the area.
    // Keep that completion, but never infer a beacon from an area check.
    const city = profile.checks['drowned-city']
    if (data.progress === undefined && city?.length === 1 && city[0]) city.push(true)
    for (const [id, values] of Object.entries(data.picks)) {
      const choices = byId.get(id)?.choices
      const groups = !choices ? [] : Array.isArray(choices[0]) ? choices : [choices]
      if (!byId.has(id) || !Array.isArray(values)) { invalid(); continue }
      if (values.length > groups.length) invalid()
      profile.picks[id] = values.slice(0,groups.length).map((v,i) => {
        if (v === null || v === '' || groups[i].includes(v)) return v ?? ''
        invalid()
        return ''
      })
    }
    for (const group of collections) {
      const entries = data[group.key]
      if (entries === undefined) continue
      if (!record(entries)) { invalid(); continue }
      for (const [id, value] of Object.entries(entries)) {
        if (!byId.has(id) || !group.includes(byId.get(id)) || typeof value !== 'boolean') { invalid(); continue }
        profile[group.key][id] = value
      }
    }
    if (isAct(byId.get(data.progress)?.act)) profile.progress = data.progress
    else {
      if (data.progress !== undefined) invalid()
      profile.progress = inferProgress(profile, route)
    }
    return profile
  }

  let all = [empty('Exile')]
  let active = 0
  let dismiss, snapshot = null, repairs = [], dirty = false
  const recoveryKey = key + '.recovery'
  const unavailable = 'Changes are only in this tab. Export your profile before leaving.'
  const conflict = 'Another tab changed your saves. Export this profile before reloading to keep your edits.'
  let warning = ''

  // Decode profiles independently. Recover usable progress from older routes,
  // but keep the affected originals until the user discards them explicitly.
  function load(raw, keepName) {
    let data
    try { data = JSON.parse(raw) } catch { /* handled below */ }
    const valid = []
    const damaged = []
    let selected = 0
    if (Array.isArray(data?.all) && data.all.length) {
      data.all.forEach((entry,i) => {
        const profile = decode(entry, () => damaged.push(entry))
        if (!profile) return
        if (i === data.active) selected = valid.length
        valid.push(profile)
      })
    } else if (raw !== null) damaged.push(raw)

    if (keepName) {
      selected = valid.findIndex(p => p.name === keepName)
      // Never silently switch a tab to someone else's character on deletion.
      if (selected === -1) return
    }
    all = valid.length ? valid : [empty('Exile')]
    active = selected
    snapshot = raw
    repairs = damaged
  }

  try { load(localStorage.getItem(key)) } catch { warning = unavailable }

  // Synchronize clean tabs only. A modal or an in-flight edit may still
  // reference an older profile, so check the snapshot again at write time.
  window.addEventListener('storage', event => {
    if (event.key !== key || dirty || dismiss || document.querySelector('dialog[open]')) return
    if (event.newValue === snapshot || !event.newValue) return
    const before = snapshot
    load(event.newValue, all[active].name)
    if (snapshot !== before) onSwitch()
  })

  function recoveryData() {
    const raw = localStorage.getItem(recoveryKey)
    if (raw === null) return []
    try {
      const entries = JSON.parse(raw)
      if (Array.isArray(entries)) return entries
    } catch { /* Keep unreadable recovery data available for download. */ }
    return [raw]
  }

  function persist() {
    if (localStorage.getItem(key) !== snapshot) return conflict
    if (repairs.length) {
      const previous = recoveryData()
      localStorage.setItem(recoveryKey, JSON.stringify([...previous,...repairs]))
      repairs = []
    }
    const next = JSON.stringify({ active, all })
    localStorage.setItem(key, next)
    snapshot = next
    dirty = false
    return ''
  }

  // A reload can cancel the queued Web Locks callback. Flush a pending edit
  // synchronously on exit, still refusing to replace a changed snapshot.
  window.addEventListener('pagehide', () => {
    if (!dirty) return
    try { warning = persist() } catch { warning = unavailable }
  })

  async function save() {
    dirty = true
    try {
      // Web Locks serialize the read/compare/write across same-origin tabs.
      warning = navigator.locks ? await navigator.locks.request(key, persist) : persist()
    } catch {
      warning = unavailable
    }
    return warning
  }

  const taken = (name, ignore) => all.some((p, i) => i !== ignore && p.name.toLowerCase() === name.toLowerCase())

  function show(dialog, title, body) {
    dialog.innerHTML = `
      <button class="close" aria-label="Close profiles">×</button>
      <h2>${title}</h2>${body}`
    dialog.querySelector('.close').onclick = () => dialog.close()
    if (!dialog.open) dialog.showModal()
  }

  async function select(index, dialog) {
    active = index
    const pending = save()
    if (dialog.open) dialog.close()
    onSwitch()
    document.getElementById('profile')?.focus({ preventScroll: true })
    const error = await pending
    if (error && !dialog.open) show(dialog, 'Progress in memory', `<p>${error}</p>`)
  }

  function edit(dialog, rename) {
    show(dialog, rename ? 'Edit profile' : 'New profile', `
      <form class="profile-form">
        <input type="text" maxlength="32" aria-label="Profile name" placeholder="Profile name" autocomplete="off" required autofocus>
        <button class="primary">${rename ? 'Save name' : 'Create'}</button>
      </form>
      <p class="profile-status" role="status"></p>
      ${rename ? '<button class="plain" data-action="delete">Delete profile</button>' : ''}`)
    const input = dialog.querySelector('input')
    const status = dialog.querySelector('.profile-status')
    const profile = all[active]
    if (rename) {
      input.value = profile.name
      input.select()
      dialog.querySelector('[data-action=delete]').onclick = () => {
        show(dialog, 'Delete profile?', `
          <p class="delete-prompt"></p>
          <div class="profile-actions">
            <button class="plain" data-action="cancel">Cancel</button>
            <button class="plain" data-action="confirm-delete">Confirm delete</button>
          </div>`)
        dialog.querySelector('.delete-prompt').textContent = 'Permanently delete “' + profile.name +
          '” and all its progress?' + (all.length === 1 ? ' A fresh Exile will replace it.' : '')
        const cancel = dialog.querySelector('[data-action=cancel]')
        cancel.focus()
        cancel.onclick = () => edit(dialog, true)
        dialog.querySelector('[data-action=confirm-delete]').onclick = () => {
          all.splice(active, 1)
          if (!all.length) all.push(empty('Exile'))
          select(Math.min(active, all.length - 1), dialog)
        }
      }
    }
    input.focus()
    input.form.onsubmit = event => {
      event.preventDefault()
      const name = input.value.trim()
      if (!validName(name)) status.textContent = 'Enter a name without angle brackets or control characters.'
      else if (taken(name, rename ? active : -1)) status.textContent = 'That profile name is already in use.'
      else {
        if (rename) profile.name = name
        else all.push(empty(name))
        select(rename ? active : all.length - 1, dialog)
      }
    }
  }

  function download(filename, json) {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
    link.download = filename
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }

  async function readBackup(backup) {
    if (backup.size > 1024 * 1024) throw Error()
    const data = JSON.parse(await backup.text())
    if (data.version !== 1) throw Error()
    const copy = decode(data.profile)
    const name = copy.name
    for (let n = 2; taken(copy.name); n++) {
      const suffix = ' (' + n + ')'
      copy.name = name.slice(0, 32 - suffix.length) + suffix
    }
    return copy
  }

  function menu(button, dialog) {
    if (dismiss) return dismiss(true)
    const panel = document.createElement('div')
    panel.className = 'profile-menu'
    panel.id = 'profile-menu'
    panel.setAttribute('role', 'menu')
    panel.setAttribute('aria-label', 'Character profiles')
    panel.innerHTML = `
      <div class="profile-list" role="group" aria-label="Switch profile"></div>
      <button role="menuitem" data-action="new">New profile</button>
      <button role="menuitem" data-action="edit">Edit profile</button>
      <button role="menuitem" data-action="import">Import JSON</button>
      <button role="menuitem" data-action="export">Export JSON</button>
      <button role="menuitemcheckbox" data-action="wind" aria-checked="${moving()}">Animate cloak</button>
      <input type="file" accept=".json,application/json" hidden>
      <p class="profile-status" role="status" hidden></p>`
    const list = panel.querySelector('.profile-list')
    const file = panel.querySelector('input')
    const status = panel.querySelector('.profile-status')
    function message(text) {
      status.hidden = false
      status.textContent = text
    }
    let archived = []
    try { archived = recoveryData() } catch { warning = unavailable }
    if (repairs.length || archived.length) {
      message('Some saved data was incompatible. Download the original entries for recovery.')
      function recoveryAction(label, handler) {
        const item = document.createElement('button')
        item.setAttribute('role','menuitem')
        item.textContent = label
        item.onclick = handler
        panel.insertBefore(item,status)
      }
      recoveryAction('Download recovery data', () => {
        download('poe2-recovery.json', JSON.stringify([...archived,...repairs], null, 2))
        close(true)
      })
      if (archived.length) recoveryAction('Discard recovery copy', () => {
        if (!confirm('Delete archived recovery data from this browser?')) return
        try { localStorage.removeItem(recoveryKey); close(true) }
        catch { message('Could not delete the recovery data.') }
      })
    }
    if (warning) message(warning)
    all.forEach((p, i) => {
      const entry = document.createElement('button')
      entry.setAttribute('role', 'menuitemradio')
      entry.setAttribute('aria-checked', String(i === active))
      entry.innerHTML = '<span></span><small></small>'
      entry.firstChild.textContent = p.name
      entry.lastChild.textContent = 'Act ' + (p.act + 1)
      entry.onclick = () => {
        close(true)
        if (i !== active) select(i, dialog)
      }
      list.append(entry)
    })
    const items = [...panel.querySelectorAll('button')]
    items.forEach(item => { item.tabIndex = -1 })
    const action = name => panel.querySelector('[data-action="' + name + '"]')
    action('new').onclick = () => { close(true); edit(dialog, false) }
    action('edit').onclick = () => { close(true); edit(dialog, true) }
    action('export').onclick = () => {
      close(true)
      const profile = all[active]
      download('poe2-' + profile.name.replace(/[^\p{L}\p{N}_-]+/gu, '-') + '.json', JSON.stringify({ version: 1, profile }, null, 2))
    }
    action('wind').onclick = () => {
      toggleWind()
      action('wind').setAttribute('aria-checked', String(moving()))
    }
    action('import').onclick = () => file.click()
    file.onchange = async () => {
      const backup = file.files[0]
      file.value = ''
      if (!backup) return
      let copy
      try {
        copy = await readBackup(backup)
      } catch {
        message('Choose a valid profile exported by this helper (up to 1 MB).')
        return
      }
      if (!panel.isConnected) return
      close(true)
      all.push(copy)
      select(all.length - 1, dialog)
    }

    function outside(event) {
      if (!panel.contains(event.target) && !button.contains(event.target)) close(false)
    }
    function close(restoreFocus) {
      dismiss = null
      document.removeEventListener('pointerdown', outside, true)
      document.removeEventListener('focusin', outside)
      window.removeEventListener('resize', position)
      panel.remove()
      button.removeAttribute('aria-controls')
      button.setAttribute('aria-expanded', 'false')
      if (restoreFocus) button.focus({ preventScroll: true })
    }
    function position() {
      const rect = button.getBoundingClientRect()
      panel.style.top = scrollY + rect.bottom + 12 + 'px'
      panel.style.right = Math.max(10, document.documentElement.clientWidth - rect.right) + 'px'
      panel.style.maxHeight = Math.max(100, innerHeight - rect.bottom - 24) + 'px'
    }
    panel.onkeydown = event => {
      event.stopPropagation()
      const i = items.indexOf(event.target)
      if (event.key === 'Escape' || event.key === 'Tab') return close(true)
      const target = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[event.key]
      if (typeof target !== 'number') return
      event.preventDefault()
      items[(target + items.length) % items.length].focus()
    }

    dismiss = close
    button.setAttribute('aria-expanded', 'true')
    button.setAttribute('aria-controls', panel.id)
    document.body.append(panel)
    position()
    document.addEventListener('pointerdown', outside, true)
    document.addEventListener('focusin', outside)
    window.addEventListener('resize', position)
    items[active].focus({ preventScroll: true })
    list.scrollTop = items[active].offsetTop - items[0].offsetTop
  }

  return { get current() { return all[active] }, save, menu }
}
