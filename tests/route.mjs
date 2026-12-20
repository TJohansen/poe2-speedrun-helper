import assert from 'node:assert/strict'
import {early} from '../early.js'
import {middle} from '../middle.js'
import {late} from '../late.js'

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
console.log('Validated',zones.length,'stops across six acts')
