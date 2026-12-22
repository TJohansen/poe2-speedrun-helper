// Track these separately from campaign totals. Source notes in late-sources.md.
export const boons = [
  ['medved', 'Medved', '5% increased maximum Life and Mana', 'Makoru’s Logbook at the Ruins of Kingsmarch'],
  ['vorana', 'Vorana', '+5% to all Elemental Resistances', 'Vorana’s Logbook'],
  ['uhtred', 'Uhtred', '+10 Spirit', 'Uhtred’s Logbook'],
  ['olroth', 'Olroth', '+1 Weapon Set Passive Skill Point', 'Olroth’s Logbook']
].map(([id, name, bonus, logbook]) => ({
  id: 'boon-' + id, name: name + '’s Boon',
  tasks: [`${bonus}. Use ${logbook} to reveal islands on the Atlas, then defeat ${name} and use the boon.`]
}))
