// Track these separately from campaign totals. Source notes in late-sources.md.
export const boons = [
  ['medved', 'Medved', '5% increased maximum Life and Mana'],
  ['vorana', 'Vorana', '+5% to all Elemental Resistances'],
  ['uhtred', 'Uhtred', '+10 Spirit'],
  ['olroth', 'Olroth', '+1 Weapon Set Passive Skill Point (unverified)']
].map(([id,name,bonus]) => ({
  id: 'boon-' + id, name: name + '’s Boon', tasks: [bonus]
}))
