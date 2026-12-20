// Repeat visits have separate IDs so returning to a hub never clears another stop.
const act1 = [
  {
    id: 'riverbank', name: 'The Riverbank', type: 'Required',
    tasks: ['Equip your starting weapon and skill.', 'Defeat the Bloated Miller.'],
    hint: 'Follow the shore to the gate behind the Miller.'
  },
  {
    id: 'clearfell-encampment', name: 'Clearfell Encampment', type: 'Required',
    tasks: ['Speak to Renly and collect your skill gem.', 'Leave for Clearfell.'],
    hint: 'Equip the gem before leaving town.'
  },
  {
    id: 'clearfell', name: 'Clearfell', type: 'Explore',
    tasks: ['Defeat Beira of the Rotten Pack.', 'Use the Head of the Winter Wolf.'],
    reward: '+10% Cold Resistance',
    hint: 'Search north for Beira. Cross the bridge to reach the Grelwood.'
  },
  {
    id: 'mud-burrow', name: 'Mud Burrow', type: 'Optional', branch: 'clearfell',
    tasks: ['Defeat the Devourer.', 'Claim a support gem from Renly.'],
    hint: 'The entrance is near the Clearfell waypoint. Skip if your damage is fine.'
  },
  {
    id: 'grelwood', name: 'The Grelwood', type: 'Required',
    tasks: ['Find the Tree of Souls and speak to Una.', 'Activate the waypoint.', 'Locate the Red Vale.'],
    hint: 'Glowing roots lead to the tree. Follow the river upstream for the Vale.'
  },
  {
    id: 'red-vale', name: 'The Red Vale', type: 'Required',
    tasks: ['Activate all three Obelisks of Rust.', 'Defeat the Rust King at the last obelisk.', 'Bring all three runed pieces to Renly in town.'],
    hint: 'Loot each obelisk before moving on. Portal to town after the last.'
  },
  {
    id: 'grelwood-return', name: 'The Grelwood · Return', type: 'Required',
    tasks: ['Take the Runed Spikes back to the Tree of Souls.', 'Break the three seals and talk to Una.'],
    hint: 'Once the Hooded One is free, go straight to the Grim Tangle. You can summon Una at the roots there.'
  },
  {
    id: 'grim-tangle', name: 'The Grim Tangle', type: 'Rush',
    tasks: ['Summon Una to clear the roots.', 'Reach the Cemetery of the Eternals.'],
    hint: 'Follow the coffins to the cemetery. The mushroom trail leads to an optional druid fight.'
  },
  {
    id: 'cemetery', name: 'Cemetery of the Eternals', type: 'Required',
    tasks: ['Activate the waypoint and speak to Lachlann.', 'Locate both tomb entrances.'],
    hint: 'Both tombs lead back here. Clear them in either order.'
  },
  {
    id: 'mausoleum', name: 'Mausoleum of the Praetor', type: 'Required', branch: 'cemetery',
    tasks: ['Defeat Draven.', 'Take Draven’s Memorial Key Piece.'],
    hint: 'Return to the cemetery. The hidden treasure room is optional.'
  },
  {
    id: 'tomb-consort', name: 'Tomb of the Consort', type: 'Required', branch: 'cemetery',
    tasks: ['Defeat Asinia.', 'Take Asinia’s Memorial Key Piece.'],
    hint: 'Return to the cemetery and check for both key pieces.'
  },
  {
    id: 'memorial-gate', name: 'Cemetery · Memorial Gate', type: 'Required',
    tasks: ['Open the Memorial Gate with both pieces.', 'Defeat Lachlann and collect his ring.', 'Activate the Hunting Grounds waypoint.'],
    hint: 'The gate is beside Lachlann. Take the waypoint back to town.'
  },
  {
    id: 'hooded-one', name: 'Clearfell Encampment · Return', type: 'Required',
    tasks: ['Bring the ring to Una.', 'Speak to the Hooded One.'],
    reward: 'Item identification',
    hint: 'Pick up Finding the Forge from Renly if you need the Salvage Bench.'
  },
  {
    id: 'hunting-grounds', name: 'Hunting Grounds', type: 'Explore',
    tasks: ['Defeat the Crowbell.', 'Read the Book of Specialisation.'],
    reward: '+2 Passive Skill Points',
    hint: 'Blood trails lead to the Crowbell. Complete the small ritual and follow the locusts to Freythorn. A road sign points to Ogham Farmlands.'
  },
  {
    id: 'freythorn', name: 'Freythorn', type: 'Explore', branch: 'hunting-grounds',
    tasks: ['Complete three small Ritual Altars.', 'Defeat the King in the Mists at the main altar.', 'Use the Gembloom Skull.'],
    reward: '+30 Spirit',
    hint: 'Follow smoke trails from the main altar to find the smaller ones.'
  },
  {
    id: 'ogham-farmlands', name: 'Ogham Farmlands', type: 'Explore',
    tasks: ['Find Una’s Lute Box and take the lute.', 'Return the lute to Una in town.', 'Read the Book of Specialisation.'],
    reward: '+2 Passive Skill Points',
    hint: 'Check the house near a checkpoint. Portal back to continue toward the village.'
  },
  {
    id: 'ogham-village', name: 'Ogham Village', type: 'Explore',
    tasks: ['If locked, bring the Smithing Tools to Renly.', 'Defeat the Executioner.', 'Pull the lever upstairs and speak to Leitis.'],
    reward: 'Salvage Bench',
    hint: 'Stay on the cobbled road to find the smithy. Skip the tools on alts.'
  },
  {
    id: 'manor-ramparts', name: 'The Manor Ramparts', type: 'Rush',
    tasks: ['Take the waypoint.', 'Reach Ogham Manor.'],
    hint: 'Skip the gallows. Visit Leitis in town if you need a skill gem.'
  },
  {
    id: 'ogham-manor', name: 'Ogham Manor', type: 'Explore',
    tasks: ['Defeat Candlemass on the first floor.', 'Use Candlemass’ Essence.', 'Descend and defeat Count Geonor.'],
    reward: '+20 Maximum Life',
    hint: 'Find Candlemass before descending. Reverse direction on each lower floor.'
  },
  {
    id: 'clearfell-departure', name: 'Clearfell Encampment · Departure', type: 'Required',
    tasks: ['Speak to the Hooded One and follow the Beast’s trail.'],
    hint: 'Turn in any remaining quests before departing for Vastiri.'
  }
]

const act2 = [
  {
    id: 'vastiri-outskirts', name: 'Vastiri Outskirts', type: 'Required',
    tasks: ['Speak to the Hooded One.', 'Defeat Rathbreaker.', 'Return to Zarka and enter the caravan.'],
    hint: 'Zarka waits near the start of the area.'
  },
  {
    id: 'ardura-caravan', name: 'The Ardura Caravan', type: 'Required',
    tasks: ['Speak to the Hooded One and Sekhema Asala.', 'Use the Desert Map to reach Mawdun Quarry.'],
    hint: 'If the quarry is unavailable, visit the Halani Gates and speak to Asala first.'
  },
  {
    id: 'mawdun-quarry', name: 'Mawdun Quarry', type: 'Rush',
    tasks: ['Follow the checkpoints to Mawdun Mine.'],
    hint: 'Skip the Faridun War Cache unless you need crafting currency.'
  },
  {
    id: 'mawdun-mine', name: 'Mawdun Mine', type: 'Required',
    tasks: ['Defeat Rudja.', 'Speak to Risu at the cage.', 'Return to the caravan and speak to Risu and Asala.'],
    hint: 'Follow connected minecart rails through junctions. Travel to Traitor’s Passage.'
  },
  {
    id: 'traitors-passage', name: 'Traitor’s Passage', type: 'Explore',
    tasks: ['Open the sealed route.', 'Break the seals and defeat Balbala, the Traitor.', 'Collect Balbala’s Barya.'],
    reward: 'Trial of the Sekhemas access',
    hint: 'Parchment marks the Balbala path. Take the other fork for the Halani Gates.'
  },
  {
    id: 'halani-gates', name: 'The Halani Gates', type: 'Required',
    tasks: ['Summon Asala and open the gates.', 'Fight Jamanra until he retreats.', 'Return to the caravan and speak to Shambrin, Zarka and Asala.'],
    hint: 'Use the Desert Map for the Mastodon Badlands. Collect both relics before the Valley.'
  },
  {
    id: 'mastodon-badlands', name: 'Mastodon Badlands', type: 'Rush',
    tasks: ['Find the entrance to the Bone Pits.'],
    hint: 'For the Well of Souls detour, follow cracks in the ground to the Lightless Passage. Otherwise head for the Bone Pits.'
  },
  {
    id: 'lightless-passage', name: 'Lightless Passage', type: 'Optional', branch: 'mastodon-badlands',
    tasks: ['Follow the fissures into the passage.', 'Reach the entrance to the Well of Souls.'],
    hint: 'Take this detour if you want to unlock Abyss crafting.'
  },
  {
    id: 'well-souls', name: 'The Well of Souls', type: 'Optional', branch: 'lightless-passage', returnTo: 'mastodon-badlands',
    tasks: ['Activate the waypoint and inspect the Well of Souls.'],
    reward: 'Well of Souls access',
    hint: 'Return to the Badlands for the Bone Pits.'
  },
  {
    id: 'bone-pits', name: 'The Bone Pits', type: 'Explore',
    tasks: ['Kill hyenas until the Sun Clan Relic drops.', 'Defeat Iktab and Ekbab.', 'Bring the Mastodon Tusks to Zarka.'],
    hint: 'Keep the relic for Ancient Vows. Use the caravan map to travel to Keth.'
  },
  {
    id: 'keth', name: 'Keth', type: 'Explore',
    tasks: ['Kill snakes for the Kabala Clan Relic.', 'Defeat Kabala, Constrictor Queen.', 'Read the Book of Specialisation.'],
    reward: '+2 Passive Skill Points',
    hint: 'Find the Venom Pit for Kabala. Check for both relics before the Valley.'
  },
  {
    id: 'lost-city', name: 'The Lost City', type: 'Rush',
    tasks: ['Reach Buried Shrines.'],
    hint: 'Bypass the Galleria and Golden Tomb to save time.'
  },
  {
    id: 'buried-shrines', name: 'Buried Shrines', type: 'Rush',
    tasks: ['Reach the Heart of Keth.'],
    hint: 'Continue toward the water goddess. The elemental offering is optional.'
  },
  {
    id: 'heart-keth', name: 'The Heart of Keth', type: 'Required',
    tasks: ['Defeat Azarian at the Halani Shrine.', 'Use the Everburning Cinders to free the goddess.', 'Return the Essence of Water to Zarka.'],
    hint: 'Descend through the Vestibule. Travel to the Valley of the Titans after the turn-in.'
  },
  {
    id: 'valley-titans', name: 'Valley of the Titans', type: 'Explore',
    tasks: ['Activate three Ancient Seals.', 'Place the Sun and Kabala Clan Relics at the altar.', 'Choose an Ancient Vows bonus.'],
    reward: '+1 Charm Slot',
    choices: ['30% increased Charm Charges gained', '30% increased Charm Effect Duration'],
    hint: 'Each buried titan head marks a canyon with a seal at the far end. Check side paths off these canyons for the Relic Altar.'
  },
  {
    id: 'titan-grotto', name: 'The Titan Grotto', type: 'Required',
    tasks: ['Defeat Zalmarath, the Colossus.', 'Take the Flame Ruby back to Zarka.'],
    hint: 'Portal to the caravan after looting the ruby.'
  },
  {
    id: 'vastiri-horn', name: 'The Ardura Caravan · Horn', type: 'Required',
    tasks: ['Collect the Horn of the Vastiri and speak to Asala.', 'Travel to Traitor’s Passage and sound the horn on deck.', 'Speak to Asala and travel to Deshar.'],
    hint: 'Select Traitor’s Passage on the Desert Map. Stay aboard and go up to the top deck to sound the horn.'
  },
  {
    id: 'deshar', name: 'Deshar', type: 'Explore',
    tasks: ['Take the Final Letter from the Fallen Dekhara.', 'Give the letter to Shambrin in the caravan.', 'Read the Book of Specialisation.'],
    reward: '+2 Passive Skill Points',
    hint: 'Search around the tower. The Watchful Twins offer a second chance at a Djinn Barya.'
  },
  {
    id: 'path-mourning', name: 'Path of Mourning', type: 'Rush',
    tasks: ['Cross to the Spires of Deshar.'],
    hint: 'Follow the world map toward the spires. Skip the urn encounter.'
  },
  {
    id: 'spires-deshar', name: 'The Spires of Deshar', type: 'Explore',
    tasks: ['Interact with the Sisters of Garukhan shrine.', 'Defeat Tor Gul.'],
    reward: '+10% Lightning Resistance',
    hint: 'Find the shrine before returning to the caravan.'
  },
  {
    id: 'ardura-return', name: 'The Ardura Caravan · Return', type: 'Required',
    tasks: ['Speak to Asala to prepare for the Dreadnought.'],
    hint: 'Run the trial now if you have a Barya. Otherwise board the Dreadnought.'
  },
  {
    id: 'trial-sekhemas', name: 'Trial of the Sekhemas', type: 'Explore', branch: 'ardura-return',
    tasks: ['Travel by caravan and offer a Djinn Barya.', 'Clear the first floor and defeat Rattlecage.', 'Use the Altar of Ascendancy.'],
    reward: 'First Ascendancy',
    hint: 'Protect your Honour. Return to the caravan for the Dreadnought.'
  },
  {
    id: 'dreadnought-wake', name: 'The Dreadnought’s Wake', type: 'Rush',
    tasks: ['Cross the boarding bridges to the Dreadnought.'],
    hint: 'Keep moving across the connected platforms.'
  },
  {
    id: 'dreadnought', name: 'Dreadnought', type: 'Required',
    tasks: ['Defeat Jamanra, the Abomination.', 'Return to the caravan.'],
    hint: 'Follow the main deck to the final fight.'
  },
  {
    id: 'ardura-departure', name: 'The Ardura Caravan · Departure', type: 'Required',
    tasks: ['Go outside to speak to the Hooded One.', 'Ask Asala to travel to the Sandswept Marsh.'],
    hint: 'Finish the conversation outside before reboarding.'
  }
]

export const early = [act1, act2]
