import assert from 'node:assert/strict'
import {early} from '../early.js'
import {middle} from '../middle.js'
import {late} from '../late.js'
import {inferProgress, updateProgress} from '../progress.js'

const acts = [...early,...middle,...late]
const zones = acts.flat()
assert.equal(acts.length,6)
assert.equal(new Set(zones.map(z=>z.id)).size,zones.length)
for (const act of acts) {
  const seen = new Set()
  for (const z of act) {
    assert.ok(z.name && z.hint && z.tasks.length && z.tasks.every(Boolean),z.id)
    assert.ok(['Rush','Explore','Required','Optional'].includes(z.type),z.id)
    if (z.branch) assert.ok(seen.has(z.branch),z.id)
    if (z.returnTo) assert.ok(act.some(other=>other.id===z.returnTo),z.id)
    seen.add(z.id)
  }
  assert.equal(act.filter(z=>z.reward==='+2 Passive Skill Points').length,2)
}
assert.equal(zones.filter(z=>/Spirit/.test(z.reward)).reduce((n,z)=>n+parseInt(z.reward),0),100)
assert.equal(zones.find(z=>z.id==='freythorn').branch,'hunting-grounds')
assert.deepEqual(zones.filter(z=>z.beacon).map(z=>z.id), [
  'jungle-ruins', 'venom-crypts', 'infested-barrens', 'chimeral-wetlands', 'jiquani-sanctum', 'matlan-waterways'
])
const city = zones.find(z=>z.id==='drowned-city')
assert.match(city.tasks[0], /Apex of Filth/)
assert.match(city.tasks[1], /Molten Vault/)

// Viewing a later act, empty checks and Expedition boons are not campaign progress.
const run = {
  act: 5, position: {5: 'corrupted-expanse'},
  checks: {'boon-uhtred': [true], 'drowned-city': [false]}, picks: {}, beacons: {}
}
assert.equal(inferProgress(run,zones), 'riverbank')
run.checks['jungle-ruins'] = [true, true]
assert.equal(inferProgress(run,zones), 'jungle-ruins')
run.checks['jungle-ruins'].push(true)
run.progress = inferProgress(run,zones)
assert.equal(run.progress, 'venom-crypts')
updateProgress(run,zones,'drowned-city','skip')
assert.equal(run.progress, 'venom-crypts')
updateProgress(run,zones,'venom-crypts','skip')
assert.equal(run.progress, 'infested-barrens')
assert.equal(run.checks['venom-crypts'], undefined)
// Setting a marker intentionally can go backward. Advancing skips finished stops.
updateProgress(run,zones,'ziggurat-camp','set')
assert.equal(run.progress, 'ziggurat-camp')
run.checks['ziggurat-camp'] = [true]
updateProgress(run,zones,'ziggurat-camp')
assert.equal(run.progress, 'venom-crypts')
const last = zones.at(-1)
run.checks[last.id] = last.tasks.map(()=>true)
updateProgress(run,zones,last.id)
assert.equal(run.progress, last.id)
console.log('Validated',zones.length,'stops across six acts')
