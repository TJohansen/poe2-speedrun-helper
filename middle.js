const act3 = [
  {
    id: 'sandswept-marsh', name: 'Sandswept Marsh', type: 'Rush',
    tasks: ['Speak to the Hooded One and reach the Ziggurat'],
    hint: "If you pass the Orok campsite, check the basket for a Lesser Jeweller’s Orb."
  },
  {
    id: 'ziggurat-camp', name: 'Ziggurat Encampment', type: 'Required',
    tasks: ['Speak to Alva, Oswald and the Hooded One'],
    hint: 'Use the upper exit for the Jungle Ruins.'
  },
  {
    id: 'jungle-ruins', name: 'Jungle Ruins', type: 'Explore', beacon: true,
    tasks: ['Defeat Mighty Silverfist', 'Read the Book of Specialisation', 'Activate the waypoint near the Venom Crypts'],
    reward: '+2 Passive Skill Points',
    hint: 'Ask the explorers to mark the Infested Barrens on your minimap. Return here after the Crypts to take that exit.'
  },
  {
    id: 'venom-crypts', name: 'The Venom Crypts', type: 'Explore', branch: 'jungle-ruins', beacon: true,
    tasks: ['Recover the venom from the corpse', 'Return to Servi and drink a Venom Draught'],
    reward: 'Venom Draught',
    choices: ['25% increased Stun Threshold', '30% increased Elemental Ailment Threshold', '25% increased Mana Regeneration Rate'],
    hint: 'After collecting the venom, portal to town from the safe area called A Reprieve. Return via the Jungle Ruins waypoint.'
  },
  {
    id: 'infested-barrens', name: 'Infested Barrens', type: 'Rush', beacon: true,
    tasks: ['Activate the Infested Barrens waypoint', 'Enter the Chimeral Wetlands'],
    hint: 'Speak to Alva if she’s by the waypoint. Try the outer edge for the Wetlands exit, or help the explorers reveal it on your map.'
  },
  {
    id: 'chimeral-wetlands', name: 'Chimeral Wetlands', type: 'Explore', beacon: true,
    tasks: ['Find the Temple of Chaos waypoint', 'Defeat Xyclucian and take the Inscribed Ultimatum'],
    reward: 'Trial of Chaos access',
    hint: 'The Ravaged Camp logbook reveals the temple. The Machinarium entrance is behind the Chimera.'
  },
  {
    id: 'temple-of-chaos', name: 'Temple of Chaos', type: 'Explore', branch: 'chimeral-wetlands',
    tasks: ['Offer the Inscribed Ultimatum', 'Complete the Trial of Chaos and claim your points'],
    reward: 'Ascendancy points',
    hint: 'Return by waypoint if you want to level up before attempting the trial.'
  },
  {
    id: 'machinarium', name: "Jiquani’s Machinarium", type: 'Explore',
    tasks: ['Call Alva and power the first altar', 'Use Small Soul Cores to open Blackjaw’s door', 'Defeat Blackjaw and consume the Flame Core', 'Open the path to the Sanctum'],
    reward: '+10% Fire Resistance',
    hint: 'After powering the first altar, save two Small Soul Cores for Blackjaw’s door and one for the Sanctum.'
  },
  {
    id: 'jiquani-sanctum', name: "Jiquani’s Sanctum", type: 'Required', beacon: true,
    tasks: ['Speak to Alva', 'Power both generators with Medium Soul Cores', 'Activate the Large Soul Core and defeat Zicoatl', 'Take the Large Soul Core'],
    hint: 'Return to the entrance to fight Zicoatl. Take the Large Soul Core back to the Stone Altar in the Jungle Ruins.'
  },
  {
    id: 'jungle-altar', name: 'Jungle Ruins · Return', type: 'Required',
    tasks: ['Place the Large Soul Core on the Stone Altar'],
    hint: 'Take the newly opened entrance to the Matlan Waterways.'
  },
  {
    id: 'matlan-waterways', name: 'The Matlan Waterways', type: 'Required', beacon: true,
    tasks: ['Step on the pressure pads to drain the canals', 'Reach the final canal'],
    hint: 'The last canal is already drained. Look for the Azak Bog exit here in the Waterways before returning to the Ziggurat.'
  },
  {
    id: 'azak-bog', name: 'Azak Bog', type: 'Explore', branch: 'matlan-waterways',
    tasks: ['Defeat Ignagduk, the Bog Witch', 'Consume the Gemrot Skull'],
    reward: '+30 Spirit',
    hint: 'Search the far edge of the bog for Ignagduk’s arena. Bring her spear to Servi in town for a charm.'
  },
  {
    id: 'ziggurat-lower', name: 'Ziggurat Encampment · Lower level', type: 'Rush',
    tasks: ['Speak to Alva downstairs and enter the Drowned City'],
    hint: 'Take the stairs down to Alva. The lower exit leads to the Drowned City.'
  },
  {
    id: 'drowned-city', name: 'The Drowned City', type: 'Rush',
    summary: 'Find the Apex waypoint and the path to the Molten Vault',
    tasks: ['Find the Apex of Filth waypoint', 'Find the path to the Molten Vault'],
    hint: 'Activate the waypoint inside the Apex, then return to the Drowned City for the Vault entrance. The Vault is optional if you already have the Forgemaster’s Bench.'
  },
  {
    id: 'molten-vault', name: 'The Molten Vault', type: 'Optional', branch: 'drowned-city', returnTo: 'apex-of-filth',
    tasks: ['Defeat Mektul, the Forgemaster', 'Return the Hammer of Kamasa to Oswald'],
    reward: 'Forgemaster’s Bench',
    hint: 'Skip if the bench is already unlocked. From town, waypoint to the Apex of Filth.'
  },
  {
    id: 'apex-of-filth', name: 'Apex of Filth', type: 'Required',
    tasks: ['Defeat the Queen of Filth', 'Take the Temple Door Idol back to Alva'],
    hint: 'Open the door behind Alva on the lower level of the Ziggurat.'
  },
  {
    id: 'temple-kopec', name: 'Temple of Kopec', type: 'Required',
    tasks: ['Climb the temple and defeat Ketzuli', 'Speak to Alva and return to the Ziggurat'],
    hint: 'Check the far corner of each floor first. Stay in shade to avoid the sunlight debuff.'
  },
  {
    id: 'ziggurat-gateway', name: 'Ziggurat Encampment · Gateway', type: 'Rush',
    tasks: ['Cross the Gateway and head downstairs to Utzaal'],
    hint: 'Follow the lower path through the past version of the camp.'
  },
  {
    id: 'utzaal', name: 'Utzaal', type: 'Required',
    tasks: ['Follow the paved road and defeat Viper Napuatzi'],
    hint: 'Kill Vaal Goliaths with shoulder canisters for the Sacrificial Heart. It can also drop in Aggorat.'
  },
  {
    id: 'aggorat', name: 'Aggorat', type: 'Explore',
    tasks: ['Collect a Sacrificial Heart in Utzaal or Aggorat', 'Place it on the altar and use the Sacrificial Dagger'],
    reward: '+2 Passive Skill Points',
    hint: 'Follow the chanting toward the Worship Platform. Check the side passage for the Sacrificial Dais before taking the stairs to the Black Chambers.'
  },
  {
    id: 'black-chambers', name: 'The Black Chambers', type: 'Required',
    tasks: ['Defeat Doryani, Royal Thaumaturge'],
    hint: 'Wait for the loot before returning to town.'
  },
  {
    id: 'ziggurat-departure', name: 'Ziggurat Encampment · Departure', type: 'Required',
    tasks: ['Finish the dialogue with Doryani, Alva and the Hooded One', 'Speak to Alva to travel to Kingsmarch'],
    hint: 'Check your passives and Spirit before leaving Act III.'
  }
]

const act4 = [
  {
    id: 'kingsmarch', name: 'Kingsmarch', type: 'Required',
    tasks: ['Meet Doryani, Alva and Rog', 'Take the Boat Charter', 'Accept Tujen’s quest and The Runeseeker from Farrow', 'Give Makoru the charter and sail to Whakapanu'],
    hint: 'Collect four Torn Maps along the way for Plunder’s Point. Check the ship for current fragment locations.'
  },
  {
    id: 'whakapanu', name: 'Whakapanu Island', type: 'Explore',
    tasks: ['Search the Petrified Pirate for a Torn Map', 'Defeat the Great White One in the Shark Pit', 'Keep the Shark Fin for Kaimana'],
    hint: 'Head into the Singing Caverns. Turn in the fin later at Ngakanu.'
  },
  {
    id: 'singing-caverns', name: 'Singing Caverns', type: 'Required',
    tasks: ['Defeat Diamora and take the weapon fragment', 'Speak to the Hooded One and return to Kingsmarch'],
    hint: 'Optional detour for the Beckoning Clam. Bring its Humming Pearl to Rog for an amulet.'
  },
  {
    id: 'kingsmarch-docks', name: 'Kingsmarch · Docks', type: 'Rush',
    tasks: ['Return to the docks and find Makoru'],
    hint: 'Talk to Ange before sailing if you still need a hideout.'
  },
  {
    id: 'shoreline-hideout', name: 'Shoreline Hideout', type: 'Optional', branch: 'kingsmarch-docks',
    tasks: ['Visit the hideout with Ange', 'Clear the area and speak to Ange again'],
    reward: 'Hideout access',
    hint: 'Skip if your hideout is already unlocked.'
  },
  {
    id: 'shrike-island', name: 'Shrike Island', type: 'Required',
    tasks: ['Search the Impaled Karui at the Corpse Nest for a Torn Map', 'Defeat the Scourge of the Skies and take the fragment', 'Speak to the Hooded One'],
    hint: 'Return to the ship and set course for the Abandoned Prison.'
  },
  {
    id: 'abandoned-prison', name: 'Abandoned Prison', type: 'Explore',
    tasks: ['Kill enemies for the Chapel Key', 'Open the chapel and defeat Forael', 'Choose a blessing at the Goddess of Justice'],
    reward: 'Goddess of Justice',
    choices: ['30% increased Life Recovery from Flasks', '30% increased Mana Recovery from Flasks'],
    hint: 'Skip the Armoury and Forgotten Cells. Continue to Solitary Confinement.'
  },
  {
    id: 'solitary-confinement', name: 'Solitary Confinement', type: 'Required',
    tasks: ['Defeat the Prisoner and collect the fragment', 'Speak to the Hooded One'],
    hint: 'Sail to the Isle of Kin with all three fragments.'
  },
  {
    id: 'isle-of-kin', name: 'Isle of Kin', type: 'Required',
    tasks: ['Search the Flayed Sailor on the shore for a Torn Map', 'Defeat Mimok in the Beast Pen and enter the Warrens'],
    hint: 'Optional loot includes a Lesser Jeweller’s Orb in the Doomed Mine and a Greater Blank Rune from the Blind Beast. Check for a Sulphite Potion there too. Its reported lightning bonus is unverified.'
  },
  {
    id: 'volcanic-warrens', name: 'Volcanic Warrens', type: 'Required',
    tasks: ['Defeat Krutog, Lord of Kin', 'Open Matiki’s cage', 'Speak to Matiki aboard the ship'],
    hint: 'Look for Krutog at the Tyrant Throne. Speak to Matiki on the ship after freeing him to unlock the Eye of Hinekora.'
  },
  {
    id: 'eye-hinekora', name: 'Eye of Hinekora', type: 'Explore',
    tasks: ['Speak to Matiki and use the well', 'Complete the Tests of Mettle for Kaom, Maata and Rakiata', 'Pay respects at Navali’s Rest and speak to Navali'],
    reward: '5% increased Maximum Mana',
    hint: 'Find Matiki at the well. After the tests, use the Silent Hall altar and speak to Navali before entering the Halls of the Dead.'
  },
  {
    id: 'halls-dead', name: 'Halls of the Dead', type: 'Explore',
    tasks: ['Claim Tawhoa’s tattoo', 'Claim Tasalio’s tattoo', 'Claim Ngamahu’s tattoo', 'Defeat Yama the White and take the Silver Coin'],
    reward: 'Three tattoos',
    choices: [
      ['+5 Dexterity', '+5% Lightning Resistance'],
      ['+5 Intelligence', '+5% Cold Resistance'],
      ['+5 Strength', '+5% Fire Resistance']
    ],
    hint: 'Complete all three wings before fighting Yama. Carry the coin into the Trial of the Ancestors.'
  },
  {
    id: 'trial-ancestors', name: 'Trial of the Ancestors', type: 'Explore',
    tasks: ['Give Navali the Silver Coin and claim the skill points'],
    reward: '+2 Passive Skill Points',
    hint: 'Return to the ship and sail to Kedge Bay.'
  },
  {
    id: 'kedge-bay', name: 'Kedge Bay', type: 'Required',
    tasks: ['Search the Dead Man’s Chest or Smuggler’s Stash for the final Torn Map', 'Reach Journey’s End'],
    hint: 'Skip the wrecks and Tidal Cay. Keep all four maps for Makoru.'
  },
  {
    id: 'journeys-end', name: 'Journey’s End', type: 'Explore',
    tasks: ['Speak to Tujen, defeat Captain Hartlin and take the Verisium', 'Speak to Freya, then get Verisium Spikes from Dannig in town', 'Return to Freya’s totem and defeat Omniphobia', 'Claim the Dark Mists reward from Tujen in town'],
    reward: '+2 Passive Skill Points',
    hint: 'Activate the waypoint before heading back for the spikes.'
  },
  {
    id: 'kingsmarch-maps', name: 'Kingsmarch · Map turn-in', type: 'Rush',
    tasks: ['Return to Makoru at the docks'],
    hint: 'Give Makoru the Torn Maps from Whakapanu, Shrike, Isle of Kin and Kedge Bay for the Runeseeker detour.'
  },
  {
    id: 'plunders-point', name: 'Plunder’s Point', type: 'Optional', branch: 'kingsmarch-maps',
    tasks: ['Sail with all four map pieces turned in', 'Speak to Dannig and complete the Expedition', 'Find the Deserted Post and summon Farrow', 'Claim Runesmithing of Knowledge'],
    reward: 'Verisium Anvil',
    hint: 'Take The Runeseeker in Kingsmarch first. Prepare before starting the Expedition.'
  },
  {
    id: 'arastas', name: 'Arastas', type: 'Required',
    tasks: ['Follow Lorandis and break the shield', 'Defeat Torvian and enter the Excavation'],
    hint: 'Optional bells give three Exalted Orbs at Evening and three Regal Orbs at Morning.'
  },
  {
    id: 'excavation', name: 'The Excavation', type: 'Required',
    tasks: ['Defeat Benedictus at the Precursor Forge', 'Speak to the Hooded One and return to Kingsmarch'],
    hint: 'Ask Rhodri in town for passage to Ngakanu.'
  },
  {
    id: 'ngakanu', name: 'Ngakanu', type: 'Explore',
    tasks: ['Give Kaimana the Shark Fin from Whakapanu', 'Choose a Karui Lesson'],
    reward: 'Karui Lesson',
    choices: [
      'Kaom’s Lesson · 30% increased Armour, Evasion and Energy Shield',
      'Rakiata’s Lesson · 15% of Armour applies to Elemental Damage, gain 12% of Evasion as Deflection, 12% faster start of Energy Shield Recharge'
    ],
    hint: 'Head to the Heart of the Tribe. If you miss Kaimana, check the Kingsmarch docks after Tavakai.'
  },
  {
    id: 'heart-of-tribe', name: 'Heart of the Tribe', type: 'Required',
    tasks: ['Defeat Tavakai and speak to him', 'Return to the Hooded One to enter Act V'],
    hint: 'Go straight past the Meeting House unless you want the chests.'
  }
]

export const middle = [act3, act4]
