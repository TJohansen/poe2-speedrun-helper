// Repeat visits have separate IDs so returning to a hub never clears another stop.
const act1 = [
  {
    id: 'riverbank', name: 'The Riverbank', type: 'Required',
    tasks: ['Speak to the wounded man and equip your starting weapon and skill.', 'Defeat the Bloated Miller.'],
    hint: 'Open the large chests along the shore. After the Miller falls, enter the gate behind him.'
  },
  {
    id: 'clearfell-encampment', name: 'Clearfell Encampment', type: 'Required',
    tasks: ['Speak to Renly and collect your skill gem.', 'Leave for Clearfell.'],
    hint: 'Cut a skill from Renly’s uncut gem and equip it before leaving town.'
  },
  {
    id: 'clearfell', name: 'Clearfell', type: 'Explore',
    tasks: ['Defeat Beira of the Rotten Pack.', 'Use the Head of the Winter Wolf.'],
    reward: '+10% Cold Resistance',
    hint: 'Look for Beira in the icy clearing to the north. The world map shows which side of Clearfell leads to the Grelwood.'
  },
  {
    id: 'mud-burrow', name: 'Mud Burrow', type: 'Optional', branch: 'clearfell',
    tasks: ['Defeat the Devourer.', 'Claim a support gem from Renly.'],
    hint: 'Take the Clearfell waypoint outside the burrow first. Portal to Renly after the kill, then use that waypoint to resume. Skip this detour if you have the support gem you need.'
  },
  {
    id: 'grelwood', name: 'The Grelwood', type: 'Required',
    tasks: ['Find the Tree of Souls and speak to Una.', 'Activate the waypoint at the Tree of Souls.', 'Find the entrance to the Red Vale.'],
    hint: 'Glowing roots lead to the tree, the river upstream to the Red Vale, and mushrooms to the Grim Tangle. As you find each exit, step inside and activate its waypoint before returning to explore. Run the Vale first.'
  },
  {
    id: 'red-vale', name: 'The Red Vale', type: 'Required',
    tasks: ['Activate all three Obelisks of Rust.', 'Defeat the Rust King at the last obelisk.', 'Bring the Runed Girdle, Guard and Skull Cap to Renly for the Rune Spikes.'],
    hint: 'Take one rune from each fight. If the outer loop leaves you one short, check the central island. Portal to Renly after the third.'
  },
  {
    id: 'grelwood-return', name: 'The Grelwood · Return', type: 'Required',
    tasks: ['Take Renly’s Rune Spikes to the Tree of Souls.', 'Break the three seals and talk to Una.'],
    hint: 'Use the Grim Tangle waypoint if you opened it. If Una still prompts you to meet in town, speak to her in Clearfell before clearing the roots.'
  },
  {
    id: 'grim-tangle', name: 'The Grim Tangle', type: 'Rush',
    tasks: ['Summon Una to clear the roots.', 'Reach the Cemetery of the Eternals.'],
    hint: 'The coffins lead toward the cemetery. The Rotten Druid is a side fight for a support gem.'
  },
  {
    id: 'cemetery', name: 'Cemetery of the Eternals', type: 'Required',
    tasks: ['Activate the waypoint and speak to Lachlann.', 'Locate both tomb entrances.'],
    hint: 'Follow the walls to both tombs. If you’re still exploring, step inside each for its waypoint and walk back out. You need both key pieces, in either order.'
  },
  {
    id: 'mausoleum', name: 'Mausoleum of the Praetor', type: 'Required', branch: 'cemetery',
    tasks: ['Defeat Draven, the Eternal Praetor.', 'Take Draven’s Memorial Key Piece.'],
    hint: 'Look beyond the circular room for Draven’s chamber. After taking his key piece, return to the cemetery. The hidden treasure room is a loot detour.'
  },
  {
    id: 'tomb-consort', name: 'Tomb of the Consort', type: 'Required', branch: 'cemetery',
    tasks: ['Defeat Asinia.', 'Take Asinia’s Memorial Key Piece.'],
    hint: 'Take Asinia’s piece back to the cemetery. If you have Draven’s too, head for the Memorial Gate beside Lachlann.'
  },
  {
    id: 'memorial-gate', name: 'Cemetery · Memorial Gate', type: 'Required',
    tasks: ['Open the Memorial Gate with both pieces.', 'Follow Lachlann through the gate, defeat him and take his ring.', 'Activate the Hunting Grounds waypoint.'],
    hint: 'Step into the Hunting Grounds for its waypoint before returning to Una. You can then skip the walk across the cemetery.'
  },
  {
    id: 'hooded-one', name: 'Clearfell Encampment · Return', type: 'Required',
    tasks: ['Bring the ring to Una.', 'Speak to the Hooded One.'],
    reward: 'Item identification',
    hint: 'Wait for Una to revive the Hooded One. Speak to Renly about Finding the Forge if you still need the Salvage Bench, then waypoint to the Hunting Grounds.'
  },
  {
    id: 'hunting-grounds', name: 'Hunting Grounds', type: 'Explore',
    tasks: ['Defeat the Crowbell.', 'Read the Book of Specialisation.'],
    reward: '+2 Weapon Set Passive Skill Points',
    hint: 'Follow blood to the Crowbell and the small ritual’s locusts to Freythorn. Step inside for the waypoint, then return. Follow the sign to Ogham Farmlands and use its waypoint to go back to Freythorn.'
  },
  {
    id: 'freythorn', name: 'Freythorn', type: 'Explore', branch: 'hunting-grounds', returnTo: 'ogham-farmlands',
    tasks: ['Complete three small Ritual Altars.', 'Defeat the King in the Mists at the main altar.', 'Use the Gembloom Skull.'],
    reward: '+30 Spirit',
    hint: 'Follow the smoke from the main altar to each small one. After using the skull, portal to town and waypoint to Ogham Farmlands if unlocked. Otherwise return through the Hunting Grounds.'
  },
  {
    id: 'ogham-farmlands', name: 'Ogham Farmlands', type: 'Explore',
    tasks: ['Find Una’s Lute Box and take the lute.', 'Return the lute to Una in town.', 'Read the Book of Specialisation.'],
    reward: '+2 Weapon Set Passive Skill Points',
    hint: 'Check the house near a checkpoint for the lute box. After visiting Una, take your town portal back to the farm and continue to Ogham Village.'
  },
  {
    id: 'ogham-village', name: 'Ogham Village', type: 'Explore',
    tasks: ['If the Salvage Bench is locked, bring the Smithing Tools to Renly.', 'Defeat the Executioner.', 'Pull the lever upstairs and speak to Leitis.'],
    reward: 'Salvage Bench',
    hint: 'Follow the cobbled road to the smithy for the tools. Once Leitis is free, leave for the Manor Ramparts.'
  },
  {
    id: 'manor-ramparts', name: 'The Manor Ramparts', type: 'Rush',
    tasks: ['Take the waypoint.', 'Reach Ogham Manor.'],
    hint: 'Use the waypoint for Leitis’s skill gem in town. Follow the battlements to the manor. The gallows offer a support gem if you need one.'
  },
  {
    id: 'ogham-manor', name: 'Ogham Manor', type: 'Explore',
    tasks: ['Read the Psalm of Madness on the first floor to awaken and defeat Candlemass.', 'Use Candlemass’ Essence.', 'Descend and defeat Count Geonor.'],
    reward: '+20 Maximum Life',
    hint: 'Look for the candlelit chapel before taking the first stairs. The floors generally run in alternating directions, with Geonor at the bottom.'
  },
  {
    id: 'clearfell-departure', name: 'Clearfell Encampment · Departure', type: 'Required',
    tasks: ['Speak to the Hooded One and follow the Beast’s trail.'],
    hint: 'Choose “Follow the Beast’s Trail” to reach the Vastiri Outskirts.'
  }
]

const act2 = [
  {
    id: 'vastiri-outskirts', name: 'Vastiri Outskirts', type: 'Required',
    tasks: ['Speak to the Hooded One.', 'Defeat Rathbreaker.', 'Return to Zarka and enter the caravan.'],
    hint: 'Look for the raiders and their spears on the way to Rathbreaker’s cliff. After the fight, return to Zarka by the stranded caravan.'
  },
  {
    id: 'ardura-caravan', name: 'The Ardura Caravan', type: 'Required',
    tasks: ['Speak to the Hooded One and Sekhema Asala.', 'Use the Desert Map to reach Mawdun Quarry.'],
    hint: 'Asala offers two leads. You can investigate Mawdun first. If you visit the closed Halani Gates first, speak to her again for the quarry.'
  },
  {
    id: 'mawdun-quarry', name: 'Mawdun Quarry', type: 'Rush',
    tasks: ['Follow the checkpoints to Mawdun Mine.'],
    hint: 'Cross the quarry on bridges marked by checkpoints. The Faridun War Cache holds an Artificer’s Orb if you need one.'
  },
  {
    id: 'mawdun-mine', name: 'Mawdun Mine', type: 'Required',
    tasks: ['Defeat Rudja.', 'Speak to Risu at the cage.', 'Return to the caravan and speak to Risu and Asala.'],
    hint: 'Follow the connected rails to Rudja. If you went to Mawdun first, visit the closed Halani Gates on the Desert Map, then ask Risu and Asala about the way through Traitor’s Passage.'
  },
  {
    id: 'traitors-passage', name: 'Traitor’s Passage', type: 'Explore',
    tasks: ['Open the Ancient Seal on the path to Balbala.', 'Break the seals and defeat Balbala, the Traitor.', 'Collect Balbala’s Barya.'],
    reward: 'Trial of the Sekhemas access',
    hint: 'At the Decree of Imprisonment, yellow paper seals mark Balbala’s side path. Take the other fork and climb the stairs for the Halani Gates, even if you skip Balbala.'
  },
  {
    id: 'halani-gates', name: 'The Halani Gates', type: 'Required',
    tasks: ['Summon Asala and open the gates.', 'Fight Jamanra until he retreats, then descend the stairs to the sandstorm.', 'Return to the caravan and speak to Shambrin, Zarka and Asala.'],
    hint: 'At the sandstorm, portal to the caravan. Ask Zarka and Asala about rebuilding the horn. Take the Desert Map to the Mastodon Badlands for the tusks.'
  },
  {
    id: 'mastodon-badlands', name: 'Mastodon Badlands', type: 'Rush',
    tasks: ['Find the entrance to the Bone Pits.'],
    hint: 'Follow the outer wall for the Bone Pits or the fissures for Lightless Passage. If you want the Well, activate the waypoint inside each branch as you find it. Skip the passage if you only need the tusks.'
  },
  {
    id: 'lightless-passage', name: 'Lightless Passage', type: 'Optional', branch: 'mastodon-badlands',
    tasks: ['Follow the fissures into the passage.', 'Reach the entrance to the Well of Souls.'],
    hint: 'Follow the passage to the Well if you want to reveal Desecrated modifiers on gear. You can continue the horn quest without this detour.'
  },
  {
    id: 'well-souls', name: 'The Well of Souls', type: 'Optional', branch: 'lightless-passage', returnTo: 'bone-pits',
    tasks: ['Activate the waypoint and use the Well of Souls.'],
    reward: 'Well of Souls access',
    hint: 'Waypoint straight to the Bone Pits if you opened it. Otherwise return to the Badlands and follow the outer wall to its entrance.'
  },
  {
    id: 'bone-pits', name: 'The Bone Pits', type: 'Explore',
    tasks: ['Kill hyenas until the Sun Clan Relic drops.', 'Defeat Iktab and Ekbab.', 'Bring the Mastodon Tusks to Zarka.'],
    hint: 'The bone arch near the entrance points toward the bosses. Take the tusks after the fight. Keep the Sun Clan Relic for Ancient Vows, then travel from the caravan to Keth.'
  },
  {
    id: 'keth', name: 'Keth', type: 'Explore',
    tasks: ['Kill snakes for the Kabala Clan Relic.', 'Defeat Kabala, Constrictor Queen.', 'Read the Book of Specialisation.'],
    reward: '+2 Weapon Set Passive Skill Points',
    hint: 'Snakes lead toward Kabala’s Venom Pit. Once you have her book and the relic, look for the paved ruins leading into the Lost City.'
  },
  {
    id: 'lost-city', name: 'The Lost City', type: 'Rush',
    tasks: ['Reach Buried Shrines.'],
    hint: 'Find the bridge at the edge of the first district, then cross the second district to the shrines. The Galleria offers a jewel and the Golden Tomb a Spirit Gem if either is worth the detour.'
  },
  {
    id: 'buried-shrines', name: 'Buried Shrines', type: 'Rush',
    tasks: ['Find the shrine at the heart of Keth inside Buried Shrines.'],
    hint: 'Cross the bridges and look for Azarian’s arena on the far side. The elemental offering is optional and gives a resistance ring.'
  },
  {
    id: 'heart-keth', name: 'Buried Shrines · Heart of Keth', type: 'Required',
    tasks: ['Defeat Azarian, the Forsaken Son, to reach the Water Goddess.', 'Speak to the Water Goddess and use the nearby Everburning Cinders at her request.', 'Return the Essence of Water to Zarka.'],
    hint: 'Pick up the Essence of Water when it appears, then portal to Zarka. Travel to the Valley of the Titans with both clan relics.'
  },
  {
    id: 'valley-titans', name: 'Valley of the Titans', type: 'Explore',
    tasks: ['Activate three Ancient Seals.', 'Place the Sun and Kabala Clan Relics at the altar.', 'Choose an Ancient Vows bonus.'],
    reward: '+1 Charm Slot',
    choices: ['30% increased Charm Charges gained', '30% increased Charm Effect Duration'],
    hint: 'Follow each buried titan head’s canyon to its seal and take the return portal. Look off the canyon routes for the Relic Altar. The three seals open the Titan Grotto.'
  },
  {
    id: 'titan-grotto', name: 'The Titan Grotto', type: 'Required',
    tasks: ['Invoke the Rite of Flame at the cerulean altar and defeat Zalmarath.', 'Take the Flame Ruby back to Zarka.'],
    hint: 'Follow the grotto to the far side for the altar. Loot the Flame Ruby after the fight and portal to Zarka with the final horn component.'
  },
  {
    id: 'vastiri-horn', name: 'The Ardura Caravan · Horn', type: 'Required',
    tasks: ['Collect the Horn of the Vastiri and speak to Asala.', 'Return to the sandstorm on the Desert Map and sound the horn on deck.', 'Speak to Asala and travel to Deshar.'],
    hint: 'Select the sandstorm by Traitor’s Passage on the Desert Map. Stay on the caravan and climb to the top deck to sound the horn.'
  },
  {
    id: 'deshar', name: 'Deshar', type: 'Explore',
    tasks: ['Take the Final Letter from the Fallen Dekhara.', 'Give the letter to Shambrin in the caravan.', 'Read the Book of Specialisation.'],
    reward: '+2 Weapon Set Passive Skill Points',
    hint: 'Check the base of each tower for the Fallen Dekhara. The Watchful Twins are a side fight for a Djinn Barya if you skipped Balbala. Continue to the Path of Mourning.'
  },
  {
    id: 'path-mourning', name: 'Path of Mourning', type: 'Rush',
    tasks: ['Cross to the Spires of Deshar.'],
    hint: 'Cross the narrow bridges between round towers toward the far side. The Hushed Urn is a side encounter for a support gem.'
  },
  {
    id: 'spires-deshar', name: 'The Spires of Deshar', type: 'Explore',
    tasks: ['Interact with the Sisters of Garukhan shrine.', 'Defeat Tor Gul.'],
    reward: '+10% Lightning Resistance',
    hint: 'Look for the Sisters’ statues on a side platform. Touch the shrine for resistance, then cross toward the far side for Tor Gul. Portal to Asala after the fight.'
  },
  {
    id: 'ardura-return', name: 'The Ardura Caravan · Return', type: 'Required',
    tasks: ['Speak to Asala to prepare for the Dreadnought.'],
    hint: 'If you have a Barya, speak to Zarka to unlock the Trial on the Desert Map. You can delay it and select the Dreadnought now.'
  },
  {
    id: 'trial-sekhemas', name: 'Trial of the Sekhemas', type: 'Explore', branch: 'ardura-return',
    tasks: ['Travel to the trial and offer your Barya at the Relic Altar.', 'Clear the first floor and defeat Rattlecage.', 'Use the Altar of Ascendancy to choose your class and claim two points.'],
    reward: 'First Ascendancy',
    hint: 'Speak to Balbala at the altar to start. Hits cost Honour, and reaching zero ends the attempt. After claiming your Ascendancy, return to the caravan.'
  },
  {
    id: 'dreadnought-wake', name: 'Dreadnought · Boarding', type: 'Rush',
    tasks: ['Board the Dreadnought and cross the bridges between its carts.'],
    hint: 'Select Dreadnought on the Desert Map after speaking with Asala. Stay on the connected carts to reach Jamanra’s throne.'
  },
  {
    id: 'dreadnought', name: 'Dreadnought', type: 'Required',
    tasks: ['Defeat Jamanra, the Abomination.', 'Return to the caravan.'],
    hint: 'When Jamanra raises the sandstorm, shelter behind Asala’s shield until it passes.'
  },
  {
    id: 'ardura-departure', name: 'The Ardura Caravan · Departure', type: 'Required',
    tasks: ['Go outside to speak to the Hooded One.', 'Ask Asala to travel to the Sandswept Marsh.'],
    hint: 'From the middle of the caravan, take the northwest ramp and walk to the shrine. After speaking to the Hooded One, reboard and ask Asala to travel south.'
  }
]

export const early = [act1, act2]
