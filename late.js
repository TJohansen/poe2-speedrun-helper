// Campaign waypoints and permanent upgrades. Varric's league battles are separate.
export const late = [
  [
    {
      id: 'oriath-harbour', name: 'Oriath Harbour', type: 'Required',
      tasks: ['Sail from Kingsmarch with Makoru.', 'Speak to the Hooded One and free Cedrus at Turncoat’s Landing.', 'Defeat Odyg, the Watch Sergeant.'],
      hint: 'Take the stairs past Odyg to The Hideaway.'
    },
    {
      id: 'the-hideaway', name: 'The Hideaway', type: 'Required',
      tasks: ['Speak to Cedrus and the Hooded One.', 'Accept Restoring the Supply from Elwynian.'],
      hint: 'Leave for the Slums. Return to Elwynian after fixing the waterwheel.'
    },
    {
      id: 'slums-of-theopolis', name: 'Slums of Theopolis', type: 'Rush',
      tasks: ['Pass the Orphanage and enter The Cisterns.'],
      hint: 'The Slums have no waypoint. Go just past the Orphanage and activate the waypoint in the Cisterns before returning to town.'
    },
    {
      id: 'cisterns', name: 'The Cisterns', type: 'Explore',
      tasks: ['Destroy the roach nests at the waterwheel.', 'Defeat the Vermin Lord and climb the ladder.', 'Activate the Plaza waypoint and return to Elwynian.', 'Drink the Mysterious Vial.'],
      reward: '5% increased maximum Life',
      hint: 'Use the Plaza waypoint to resume your run after the turn-in.'
    },
    {
      id: 'plaza-of-patrons', name: 'Plaza of Patrons', type: 'Required',
      tasks: ['Summon Cedrus at the Grand Arena gate.', 'Accept Dear Veronica.'],
      hint: 'Take the Arena detour first. The Eternal Pantheon is beside the Reverent Fountain.'
    },
    {
      id: 'grand-arena', name: 'The Grand Arena', type: 'Explore', branch: 'plaza-of-patrons',
      tasks: ['Defeat Thrax at the Dais of Valour.', 'Pick up Veronica and return her to Cedrus in The Hideaway.', 'Read the Book of Specialisation.'],
      reward: '+2 Passive Skill Points',
      hint: 'After giving Veronica to Cedrus, return to the Plaza of Patrons waypoint. The Eternal Pantheon entrance is beside the Reverent Fountain.'
    },
    {
      id: 'eternal-pantheon', name: 'Eternal Pantheon', type: 'Required',
      tasks: ['Summon Cedrus and the Hooded One at the Temple of Innocence.', 'Speak to Innocence.'],
      hint: 'Skip the statue puzzle and head for The Hallowed Tombs.'
    },
    {
      id: 'hallowed-tombs', name: 'The Hallowed Tombs', type: 'Rush',
      tasks: ['Find the root-covered stairs to the Blighted Crypt.'],
      hint: 'Look beside a checkpoint for stairs wrapped in tree roots. After the Crypt, return to the Tombs for the Gardens of Cecilia exit.'
    },
    {
      id: 'blighted-crypt', name: 'Blighted Crypt', type: 'Explore', branch: 'hallowed-tombs',
      tasks: ['Summon Elwynian at the entrance.', 'Destroy the Heart of the Blight in the Plagued Core.', 'Defeat the Blighted Revulsion.', 'Consume the Gemcrust Skull.'],
      reward: '+40 Spirit',
      hint: 'Take the waypoint before fighting. Return to The Hallowed Tombs afterward.'
    },
    {
      id: 'gardens-of-cecilia', name: 'Gardens of Cecilia', type: 'Rush',
      tasks: ['Cross the gardens to the Fallen Estates.'],
      hint: 'Bypass the hedge maze and chessboard for a faster crossing.'
    },
    {
      id: 'fallen-estates', name: 'Fallen Estates', type: 'Required',
      tasks: ['Read Valora’s Diary on the dresser to mark the Den of Pleasure.', 'Locate the Sealed Gate.'],
      hint: 'Visit the Den before opening the gate to the High Templar’s estate.'
    },
    {
      id: 'den-of-pleasure', name: 'Den of Pleasure', type: 'Explore', branch: 'fallen-estates',
      tasks: ['Defeat Armando, the Showman in the Theater of Flesh.', 'Read the Book of Specialisation.'],
      reward: '+2 Passive Skill Points',
      hint: 'Skip Madam’s Quarters. Return to the Sealed Gate in Fallen Estates.'
    },
    {
      id: 'high-templar-estate', name: 'Estate of the High Templar', type: 'Required',
      tasks: ['Summon Cedrus and Elwynian at the Sealed Gate.', 'Speak to Elwynian inside and collect four busts.', 'Place them on the Dining Hall plinths.', 'Defeat Siro, the Tortured Beast.'],
      hint: 'Find two busts per floor. Continue to The Undercroft.'
    },
    {
      id: 'undercroft', name: 'The Undercroft', type: 'Rush',
      tasks: ['Find the entrance to the Cradle of the Nine.'],
      hint: 'Skip the prison and stash. Neither grants a permanent bonus.'
    },
    {
      id: 'cradle-of-the-nine', name: 'Cradle of the Nine', type: 'Required',
      tasks: ['Summon Cedrus and watch the Choosing Ceremony.', 'Speak to Essie and defeat Paulius.', 'Inspect the Ancient Sarcophagus.', 'Speak to Innocence and the Hooded One.'],
      hint: 'Leave through The Procession Hall entrance.'
    },
    {
      id: 'procession-hall', name: 'The Procession Hall', type: 'Required',
      tasks: ['Defeat Nero, Pontifex of Utopia.'],
      hint: 'Head to the Pulpit of Tomorrow, then exit to Noble Terraces.'
    },
    {
      id: 'noble-terraces', name: 'Noble Terraces', type: 'Required',
      tasks: ['Watch Lumerius speak.', 'Defeat Magnus at the Gatehouse.', 'Pull the lever to open the Sea Gate.'],
      hint: 'Skip the bells and cross into the Square of the Saviour.'
    },
    {
      id: 'square-of-the-saviour', name: 'Square of the Saviour', type: 'Required',
      tasks: ['Speak to the Hooded One at the waypoint.', 'Defeat Lumerius, the Saviour.', 'Watch Oriana and the Beast.'],
      hint: 'Collect the boss loot in All That Remains at the start of Act 6.'
    }
  ],
  [
    {
      id: 'all-that-remains', name: 'All That Remains', type: 'Required',
      tasks: ['Open Lumerius’s loot chest.', 'Speak to the Hooded One.'],
      hint: 'Enter the Corrupted Expanse to reach all three Dreams.'
    },
    {
      id: 'corrupted-expanse', name: 'Corrupted Expanse', type: 'Required',
      tasks: ['Activate the waypoint.', 'Speak to the Hooded One.'],
      hint: 'Clear all three Dreams in any order. Return here after each rescue.'
    },
    {
      id: 'asala-dream', name: 'Asala’s Dream', type: 'Required', branch: 'corrupted-expanse',
      tasks: ['Defeat Asala in the Dream of Worship.', 'Open the cocoon and talk to Asala.'],
      reward: 'Gambling vendor',
      hint: 'Look for a waterfall near a checkpoint. The entrance beside it leads to Kaladi, who offers a free Unique.'
    },
    {
      id: 'doryani-dream', name: 'Doryani’s Dream', type: 'Required', branch: 'corrupted-expanse',
      tasks: ['Defeat Doryani in the Dream of Eternity.', 'Open the cocoon and talk to Doryani.'],
      reward: 'Caster gear and jewellery vendor',
      hint: 'Casters can start here to unlock gear in town early.'
    },
    {
      id: 'tavakai-dream', name: 'Tavakai’s Dream', type: 'Required', branch: 'corrupted-expanse',
      tasks: ['Defeat Tavakai in the Dream of Legacy.', 'Open the cocoon and talk to Tavakai.'],
      reward: 'Martial weapon vendor',
      hint: 'Martial builds can start here for weapon upgrades.'
    },
    {
      id: 'oriana-dream', name: 'Oriana’s Dream', type: 'Required',
      tasks: ['After all three rescues, speak to the Hooded One in the Expanse.', 'Hear Oriana’s story.', 'Defeat Oriana in the Church of the Fractured.', 'Wait for her speech to end and read the Book of Specialisation.'],
      reward: '+2 Passive Skill Points',
      hint: 'The entrance is beside the Corrupted Expanse waypoint. Wait for the book to drop after Oriana’s speech, then leave through the broken church wall.'
    },
    {
      id: 'domain-of-the-beast', name: 'Domain of the Beast', type: 'Rush',
      tasks: ['Open the Loose Membrane to reach the Nexus of Nightmare.'],
      hint: 'Run past rares and Essences to the far end.'
    },
    {
      id: 'nexus-of-nightmare', name: 'Nexus of Nightmare', type: 'Required',
      tasks: ['Open the Loose Membrane.', 'Defeat the Beast through all three forms.', 'Open the loot chest and speak to Doryani.'],
      hint: 'Travel to The Ziggurat Refuge from the world map for the final reward.'
    },
    {
      id: 'ziggurat-refuge', name: 'The Ziggurat Refuge', type: 'Required',
      tasks: ['Speak to Doryani and follow him downstairs.', 'Speak to him again and read the Book of Specialisation.'],
      reward: '+2 Passive Skill Points',
      hint: 'Claim the last two points before using the Map Device.'
    }
  ]
]
