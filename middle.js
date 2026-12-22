const act3 = [
  {
    id: 'sandswept-marsh', name: 'Sandswept Marsh', type: 'Rush',
    tasks: ['Speak to the Hooded One and find the Ziggurat Encampment'],
    hint: 'Take the narrow path out of the settlement. If you pass the Orok Campfire, check the basket for a Lesser Jeweller’s Orb.'
  },
  {
    id: 'ziggurat-camp', name: 'Ziggurat Encampment', type: 'Required',
    tasks: ['Meet Alva and Oswald, then ask the Hooded One about the flooded city'],
    hint: 'Take the upper exit to the Jungle Ruins. The stairs down to the city are still flooded.'
  },
  {
    id: 'jungle-ruins', name: 'Jungle Ruins', type: 'Explore', beacon: true,
    tasks: ['Defeat Mighty Silverfist', 'Read the Book of Specialisation', 'Activate the Jungle Ruins waypoint near the Venom Crypts'],
    reward: '+2 Weapon Set Passive Skill Points',
    hint: 'Look for Silverfist among broken pillars. Step into the Venom Crypts for the waypoint, then return if you’re still exploring. The explorers can mark the exit to the Infested Barrens.'
  },
  {
    id: 'venom-crypts', name: 'The Venom Crypts', type: 'Explore', branch: 'jungle-ruins', beacon: true,
    tasks: ['Search the corpse for Corpse-snake Venom', 'Give Servi the venom and drink your chosen Venom Draught'],
    reward: 'Venom Draught',
    choices: ['25% increased Stun Threshold', '30% increased Elemental Ailment Threshold', '25% increased Mana Regeneration Rate'],
    hint: 'Search the Den of the Serpent Priestess. Portal to town with the venom and ask Servi about the Large Soul Core. Travel to the Infested Barrens waypoint if unlocked, or return to the Jungle Ruins.'
  },
  {
    id: 'infested-barrens', name: 'Infested Barrens', type: 'Rush', beacon: true,
    tasks: ['Activate the Infested Barrens waypoint', 'Enter the Chimeral Wetlands'],
    hint: 'Help the explorers at the Troubled Camp to reveal the exit, or follow the outer edge of the hive to a wide passage.'
  },
  {
    id: 'chimeral-wetlands', name: 'Chimeral Wetlands', type: 'Explore', beacon: true,
    tasks: ['Enter the Temple of Chaos, activate its waypoint and step back out', 'Defeat Xyclucian and take the Inscribed Ultimatum'],
    reward: 'Trial of Chaos access',
    hint: 'The Lost Temple Logbook at the Ravaged Camp reveals the Temple. After the fight, enter the Machinarium behind the Chimera and activate its waypoint before travelling to the trial.'
  },
  {
    id: 'temple-of-chaos', name: 'Temple of Chaos', type: 'Explore', branch: 'chimeral-wetlands', returnTo: 'machinarium',
    tasks: ['Place the Inscribed Ultimatum in the Temple Offering', 'Complete the Trial of Chaos and claim two Ascendancy points'],
    reward: 'Ascendancy points',
    hint: 'If you fail, ask the Trialmaster at the entrance for another attempt. Use the Machinarium waypoint to resume the campaign.'
  },
  {
    id: 'machinarium', name: "Jiquani’s Machinarium", type: 'Explore',
    tasks: ['Summon Alva and put a Small Soul Core in the first Stone Altar', 'Use Small Soul Cores to open Blackjaw’s door', 'Defeat Blackjaw and consume the Flame Core', 'Open the door to Jiquani’s Sanctum'],
    reward: '+10% Fire Resistance',
    hint: 'Follow the central corridor and detour through side rooms around rubble. Save cores for Blackjaw and the Sanctum before opening treasure rooms.'
  },
  {
    id: 'jiquani-sanctum', name: "Jiquani’s Sanctum", type: 'Required', beacon: true,
    tasks: ['Summon Alva near the entrance', 'Power both generators with two Medium Soul Cores', 'Activate the Large Soul Core and defeat Zicoatl', 'Take the Large Soul Core'],
    hint: 'Follow the square floor markings to a generator, then cross to the opposite wing. Return to Alva for the fight and waypoint back to the Jungle Ruins with the core.'
  },
  {
    id: 'jungle-altar', name: 'Jungle Ruins · Return', type: 'Required',
    tasks: ['Place the Large Soul Core on the Stone Altar'],
    hint: 'Look by the flooded entrance near the waypoint. The core raises the path into the Matlan Waterways.'
  },
  {
    id: 'matlan-waterways', name: 'The Matlan Waterways', type: 'Required', beacon: true,
    tasks: ['Walk over the pressure pads to drain the canals', 'Pull the Canal Lever at the end to lower the lake'],
    hint: 'When you find the Azak Bog exit, step inside and activate its waypoint. Return to finish the canals, then travel back to the Bog via town.'
  },
  {
    id: 'azak-bog', name: 'Azak Bog', type: 'Explore', branch: 'matlan-waterways', returnTo: 'ziggurat-lower',
    tasks: ['Defeat Ignagduk, the Bog Witch', 'Consume the Gemrot Skull'],
    reward: '+30 Spirit',
    hint: 'Search the far edge opposite your entrance. Pick up Ignagduk’s Ghastly Spear and bring it to Servi in town for a charm.'
  },
  {
    id: 'ziggurat-lower', name: 'Ziggurat Encampment · Lower level', type: 'Rush',
    tasks: ['Speak to Alva downstairs and enter the Drowned City'],
    hint: 'Use the southwestern stairs. If the way is still flooded, check the Canal Lever in the Matlan Waterways.'
  },
  {
    id: 'drowned-city', name: 'The Drowned City', type: 'Rush',
    summary: 'Find the Apex of Filth and Molten Vault waypoints',
    tasks: ['Activate the waypoint inside the Apex of Filth', 'For the bench, unlock the Molten Vault waypoint'],
    hint: 'Summon Oswald at the monkey statues. If you find the Vault first, step inside, activate its waypoint and walk back out. Find the Apex waypoint, then travel straight back to the Vault.'
  },
  {
    id: 'molten-vault', name: 'The Molten Vault', type: 'Optional', branch: 'drowned-city', returnTo: 'apex-of-filth',
    tasks: ['Defeat Mektul, the Forgemaster, and take the Hammer of Kamasa', 'Bring the hammer to Oswald in town'],
    reward: 'Forgemaster’s Bench',
    hint: 'Skip this trip if you have the bench. Pull the sluice lever to reach Mektul and stay ahead of the molten flood. After the hand-in, waypoint to the Apex of Filth.'
  },
  {
    id: 'apex-of-filth', name: 'Apex of Filth', type: 'Required',
    tasks: ['Defeat the Queen of Filth', 'Take the Temple Door Idol back to Alva'],
    hint: 'Look beyond the arch near the central platform for the Queen. In town, take the stairs down and use the idol on the door behind Alva.'
  },
  {
    id: 'temple-kopec', name: 'Temple of Kopec', type: 'Required',
    tasks: ['Climb to the third floor and defeat Ketzuli', 'Summon Alva and ride the elevator to the Ziggurat'],
    hint: 'Check the corners of each triangular floor for stairs. Stand in the pillars’ shadows to avoid the burning sunlight.'
  },
  {
    id: 'ziggurat-gateway', name: 'Ziggurat Encampment · Gateway', type: 'Rush',
    tasks: ['Cross the Gateway into the past and head downstairs to Utzaal'],
    hint: 'In the past, activate the camp waypoint before descending. You’ll return here with Doryani.'
  },
  {
    id: 'utzaal', name: 'Utzaal', type: 'Required',
    tasks: ['Follow the paved road and defeat Viper Napuatzi'],
    hint: 'Kill Vaal Goliaths with shoulder canisters for the Sacrificial Heart. If it hasn’t dropped by the stairs to Aggorat, keep hunting there.'
  },
  {
    id: 'aggorat', name: 'Aggorat', type: 'Explore',
    tasks: ['Collect a Sacrificial Heart in Utzaal or Aggorat', 'Take the Sacrificial Dagger, place the heart on the dais and stab it'],
    reward: '+2 Weapon Set Passive Skill Points',
    hint: 'Follow the chanting toward the Worship Platform. Check the side passage near the arch for the Sacrificial Dais before climbing to the Black Chambers.'
  },
  {
    id: 'black-chambers', name: 'The Black Chambers', type: 'Required',
    tasks: ['Defeat Doryani and his machine, Doryani’s Triumph'],
    hint: 'Cross both bridges and head through the middle to the last checkpoint. Wait for the loot, then return to the Ziggurat in the past.'
  },
  {
    id: 'ziggurat-departure', name: 'Ziggurat Encampment · Departure', type: 'Required',
    tasks: ['Speak to Doryani and return through the Gateway after the Cataclysm', 'Speak to Alva to travel to Kingsmarch'],
    hint: 'Stay in the past until the Cataclysm ends. Back in the present, speak to Doryani again before leaving with Alva.'
  }
]

const act4 = [
  {
    id: 'kingsmarch', name: 'Kingsmarch', type: 'Required',
    tasks: ['Meet Doryani, Alva and Rog', 'Take the Boat Charter from Rog', 'Ask Tujen about Dark Mists and Farrow about The Runeseeker', 'Give Makoru the charter and sail to Whakapanu'],
    hint: 'The Search needs three weapon pieces. Follow the ship’s quest markers if your islands differ. The four Treasure Map pieces unlock a separate trip to Plunder’s Point.'
  },
  {
    id: 'whakapanu', name: 'Whakapanu Island', type: 'Explore',
    map: 'Search the Petrified Pirate on the coast for the Frayed Map Piece',
    tasks: ['Defeat the Great White One in the Shark Pit', 'Pick up its Shark Fin'],
    hint: 'Follow the coast to the hook-shaped beach. Continue into the Singing Caverns. Later, give the fin to Kaimana on Ngakanu for a Karui Lesson.'
  },
  {
    id: 'singing-caverns', name: 'Singing Caverns', type: 'Required',
    tasks: ['Defeat Diamora, Song of Death', 'Summon the Hooded One to collect the weapon piece, then return to Kingsmarch'],
    hint: 'Circle the lake to approach Diamora from the far side. The optional Beckoning Clam holds a Humming Pearl you can trade to Rog for an amulet.'
  },
  {
    id: 'kingsmarch-docks', name: 'Kingsmarch · Docks', type: 'Rush',
    tasks: ['Find Makoru at the Kingsmarch docks'],
    hint: 'Talk to Ange about the Singing Caverns if you need a hideout. Otherwise sail straight to Shrike Island.'
  },
  {
    id: 'shoreline-hideout', name: 'Shoreline Hideout', type: 'Optional', branch: 'kingsmarch-docks',
    tasks: ['Ask Ange to take you to the Shoreline Hideout', 'Clear the Shoreline and speak to Ange again'],
    reward: 'Hideout access',
    hint: 'Skip if you already have a hideout. Return to the Kingsmarch docks to sail for Shrike Island.'
  },
  {
    id: 'shrike-island', name: 'Shrike Island', type: 'Required',
    map: 'Search the Impaled Karui at the Corpse Nest for the Ragged Map Piece',
    tasks: ['Defeat the Scourge of the Skies', 'Summon the Hooded One to collect the weapon piece'],
    hint: 'Stay on the winding cliff path. The short branches rejoin it. Return to the ship and sail to the Abandoned Prison.'
  },
  {
    id: 'abandoned-prison', name: 'Abandoned Prison', type: 'Explore',
    tasks: ['Kill enemies in the prison for the Chapel Key', 'Unlock the chapel and defeat Forael', 'Choose a flask blessing at the Goddess of Justice'],
    reward: 'Goddess of Justice',
    choices: ['30% increased Life Recovery from Flasks', '30% increased Mana Recovery from Flasks'],
    hint: 'Only the chapel grants a blessing. Fight the Armoury guard for a jewel or pull the Forgotten Cells lever for extra fights and loot. Skip both to reach Solitary Confinement sooner.'
  },
  {
    id: 'solitary-confinement', name: 'Solitary Confinement', type: 'Required',
    tasks: ['Open the Fortified Door and defeat the Prisoner', 'Summon the Hooded One for the weapon piece and meet him in Kingsmarch'],
    hint: 'When the Prisoner starts healing, fire a ballista at the edge of the arena to interrupt him. Sail to the Isle of Kin for Matiki.'
  },
  {
    id: 'isle-of-kin', name: 'Isle of Kin', type: 'Required',
    map: 'Search the Flayed Sailor in a coastal recess for the Torn Map Piece',
    tasks: ['Cross the quarry and enter the Volcanic Warrens'],
    hint: 'Look for the exit along the far wall. Optional stops include Mimok in the Beast Pen for a support gem, the Blind Beast for a Greater Blank Rune and the Doomed Mine for a Lesser Jeweller’s Orb.'
  },
  {
    id: 'volcanic-warrens', name: 'Volcanic Warrens', type: 'Required',
    tasks: ['Defeat Krutog, Lord of Kin', 'Open Matiki’s cage', 'Speak to Matiki to reveal the Eye of Hinekora'],
    hint: 'Follow the widest passages to the Tyrant Throne, even when they double back. Speak to Matiki after freeing him and check the ship if he has moved.'
  },
  {
    id: 'eye-hinekora', name: 'Eye of Hinekora', type: 'Explore',
    tasks: ['Meet Matiki and peer into the Well of Passing', 'Pass the Tests of Mettle for Kaom, Maata and Rakiata', 'Pay respects at Navali’s Rest and speak to Navali'],
    reward: '5% increased Maximum Mana',
    hint: 'At the fork after the third test, take the Silent Hall branch for the mana bonus before entering the Halls of the Dead.'
  },
  {
    id: 'halls-dead', name: 'Halls of the Dead', type: 'Explore',
    tasks: ['Complete Tawhoa’s Test and use the tattoo', 'Complete Tasalio’s Test and use the tattoo', 'Complete Ngamahu’s Test and use the tattoo', 'Defeat Yama the White and take the Silver Coin'],
    reward: 'Three tattoos',
    choiceNames: ['Tawhoa’s tattoo', 'Tasalio’s tattoo', 'Ngamahu’s tattoo'],
    choices: [
      ['+5 Dexterity', '+5% Lightning Resistance'],
      ['+5 Intelligence', '+5% Cold Resistance'],
      ['+5 Strength', '+5% Fire Resistance']
    ],
    hint: 'Follow the perimeter to the three tests. Exchange each Blank Tattoo at a Hinekora Totem or with Navali. Past Yama, take the portal to the Trial of the Ancestors.'
  },
  {
    id: 'trial-ancestors', name: 'Trial of the Ancestors', type: 'Explore',
    tasks: ['Give Navali the Silver Coin and use the Tattoo of Hinekora'],
    reward: '+2 Weapon Set Passive Skill Points',
    hint: 'This tattoo grants two points in addition to the three choices in the Halls. Return to the ship and sail to Kedge Bay.'
  },
  {
    id: 'kedge-bay', name: 'Kedge Bay', type: 'Required',
    map: 'Search the Dead Man’s Chest or Smuggler’s Stash for the Ripped Map Piece',
    tasks: ['Follow the coast to Journey’s End'],
    hint: 'Watch for the Smuggler’s Stash by a checkpoint. The Abandoned Ship and Tidal Cay are optional loot detours.'
  },
  {
    id: 'journeys-end', name: 'Journey’s End', type: 'Explore',
    tasks: ['Summon Tujen, defeat Captain Hartlin and take the Verisium Ingots', 'Trade the ingots to Dannig in Kingsmarch for Verisium Spikes', 'Use the spikes to free Freya Hartlin and defeat Omniphobia', 'Return to Tujen in town and use the Mist-shrouded Tome'],
    reward: '+2 Weapon Set Passive Skill Points',
    hint: 'Activate the waypoint on arrival so you can return to Freya’s totems with the spikes. Look for the captain at the far end of the winding passages.'
  },
  {
    id: 'kingsmarch-maps', name: 'Kingsmarch · Map turn-in', type: 'Rush',
    tasks: ['Return to the docks via Dannig if you have all four map pieces'],
    hint: 'Ask Makoru or Rhodri for passage to Plunder’s Point to unlock the Verisium Anvil. If you’re skipping the detour, sail to Arastas.'
  },
  {
    id: 'plunders-point', name: 'Plunder’s Point', type: 'Optional', branch: 'kingsmarch-maps',
    tasks: ['Sail to Plunder’s Point with the completed Treasure Map', 'Summon Dannig, place and detonate explosives and survive the Expedition', 'Enter the Deserted Post and summon Farrow', 'Finish The Runeseeker with Farrow to unlock the Verisium Anvil'],
    reward: 'Verisium Anvil',
    hint: 'After Farrow examines the tome, follow the quest prompt. In Kingsmarch, take her Verisium, reforge a piece of armour at the anvil and speak to her again.'
  },
  {
    id: 'arastas', name: 'Arastas', type: 'Required',
    tasks: ['Follow Lorandis into the church, break the forcefield and survive the ambush', 'Defeat Torvian and enter the Excavation'],
    hint: 'Draw Torvian’s boulders toward the priests’ platforms. For optional currency, try the Evening Bell for Exalted Orbs and the Morning Bell for Regal Orbs.'
  },
  {
    id: 'excavation', name: 'The Excavation', type: 'Required',
    tasks: ['Defeat Benedictus and enter the Precursor Forge', 'Wait for the Hooded One to reforge the weapon and speak to him'],
    hint: 'Cross the central hub and search the outer edge of the second section. Return to Kingsmarch and ask Rhodri to sail to Ngakanu.'
  },
  {
    id: 'ngakanu', name: 'Ngakanu', type: 'Explore',
    tasks: ['Give Kaimana the Shark Fin from Whakapanu', 'Choose and use a Karui Lesson'],
    reward: 'Karui Lesson',
    choices: [
      'Kaom’s Lesson · 30% increased Armour, Evasion and Energy Shield',
      'Rakiata’s Lesson · 15% of Armour applies to Elemental Damage, gain 12% of Evasion as Deflection, 12% faster start of Energy Shield Recharge'
    ],
    hint: 'If Kaimana has left, find her in Kingsmarch after Tavakai. Go through the first large building and follow the outer fence to the Heart of the Tribe.'
  },
  {
    id: 'heart-of-tribe', name: 'Heart of the Tribe', type: 'Required',
    tasks: ['Follow Tavakai through the fight and defeat him', 'Wait for the cure, then speak to the Hooded One in Kingsmarch'],
    hint: 'Keep heading north toward Tavakai. The Meeting House is a loot detour. Ask Makoru at the docks for passage to Oriath.'
  }
]

export const middle = [act3, act4]
