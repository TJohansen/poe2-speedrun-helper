// Campaign waypoints and permanent upgrades. Varric's league battles are separate.
export const late = [
  [
    {
      id: 'oriath-harbour', name: 'Oriath Harbour', type: 'Required',
      tasks: ['Ask Makoru aboard the ship in Kingsmarch to sail to Oriath.', 'At the City Walls, speak to the Hooded One. Free the Stranded Man at Turncoat’s Landing and speak to him.', 'Defeat Odyg, the Watch Sergeant, and climb the stairs to The Hideaway.'],
      hint: 'The Stranded Man is Cedrus. For optional jewels, get the Seafarer’s Key from Admiral Korvan in the Naval Boatshed and use it on the Locked Trunk aboard the Fair Marylene.'
    },
    {
      id: 'the-hideaway', name: 'The Hideaway', type: 'Required',
      tasks: ['Follow Cedrus and speak to him and the Hooded One.', 'Speak to Elwynian at the well to start Restoring the Supply.'],
      hint: 'Leave through the Slums of Theopolis. Elwynian’s optional quest sends you to the Cisterns waterwheel for 5% increased maximum Life.'
    },
    {
      id: 'slums-of-theopolis', name: 'Slums of Theopolis', type: 'Rush',
      tasks: ['Find the Cisterns entrance just past the Orphanage.'],
      hint: 'The Slums have no waypoint. Activate the Cisterns waypoint before going to town. Ursea in the Orphanage is optional and drops a level 4 Uncut Support Gem.'
    },
    {
      id: 'cisterns', name: 'The Cisterns', type: 'Explore',
      summary: 'Restart the waterwheel and defeat the Vermin Lord',
      tasks: ['Destroy the Roach Nests blocking the Waterwheel.', 'Defeat the Vermin Lord and climb the ladder to the Plaza of Patrons.', 'Activate the Plaza waypoint, then return to The Hideaway and take Elwynian’s reward.', 'Drink the Mysterious Vial.'],
      reward: '5% increased maximum Life',
      hint: 'The Vermin Lord blocks the story route. The Waterwheel is for Elwynian’s optional life bonus. Use the Plaza waypoint to resume after the turn-in.'
    },
    {
      id: 'plaza-of-patrons', name: 'Plaza of Patrons', type: 'Required',
      summary: 'Find the Pantheon and the Grand Arena',
      tasks: ['For the skill points, summon Cedrus at the Grand Arena gate.', 'Speak to Cedrus to start Dear Veronica and open the Arena.'],
      hint: 'If you find the Arena first, step inside for its waypoint. Return to the Plaza to locate the main exit. The Eternal Pantheon entrance is beside the Reverent Fountain. The Colossus there is optional.'
    },
    {
      id: 'grand-arena', name: 'The Grand Arena', type: 'Explore', branch: 'plaza-of-patrons',
      tasks: ['Defeat Thrax, Cyclops of Trarthus, at the Dais of Valour.', 'Pick up the weapon named Veronica and take it to Cedrus or Elwynian in The Hideaway.', 'Collect and use the Book of Specialisation.'],
      reward: '+2 Weapon Set Passive Skill Points',
      hint: 'Activate the Arena waypoint if you plan to finish later. Resume at the Plaza waypoint after the turn-in. For a level 13 Uncut Skill Gem, take on Beasts of the Arena.'
    },
    {
      id: 'eternal-pantheon', name: 'Eternal Pantheon', type: 'Required',
      tasks: ['Summon Cedrus and the Hooded One at the Temple of Innocence, then follow them.', 'Speak to Innocence.'],
      hint: 'Continue to The Hallowed Tombs. For an optional Unique accessory, raise all eight staves at the Ring of Statues. Number a lowered staff 1 and flip 1, 3, 4, 6 and 7 clockwise. Repeat for each lowered staff.'
    },
    {
      id: 'hallowed-tombs', name: 'The Hallowed Tombs', type: 'Rush',
      summary: 'Cross to the Gardens of Cecilia',
      tasks: ['Look for the Blighted Crypt stairs on the way to the Gardens of Cecilia.'],
      hint: 'Look near a checkpoint for the Crypt stairs. The Crypt is optional and grants +40 Spirit. Activate the Tombs waypoint and return here for the exit to the Gardens of Cecilia.'
    },
    {
      id: 'blighted-crypt', name: 'Blighted Crypt', type: 'Explore', branch: 'hallowed-tombs',
      tasks: ['Summon Elwynian at the entrance and speak to her.', 'Clear the waves of Blighted monsters at the Plagued Core to destroy the Heart of the Blight.', 'Defeat the Blighted Revulsion.', 'Pick up and consume the Gemcrust Skull.'],
      reward: '+40 Spirit',
      hint: 'Activate the Crypt waypoint to come back if level 58 enemies are too tough. After claiming the skull, talk to Elwynian for a level 14 Uncut Skill Gem and return to the Tombs.'
    },
    {
      id: 'gardens-of-cecilia', name: 'Gardens of Cecilia', type: 'Rush',
      tasks: ['Find the exit to the Fallen Estates.'],
      hint: 'For optional gear, check the Chess Board for Greater Mind and Body Runes or defeat Anatolia, the Dawn Artist, for a Prismatic Ring.'
    },
    {
      id: 'fallen-estates', name: 'Fallen Estates', type: 'Required',
      tasks: ['Read Valora’s Diary on the dresser to mark the Den of Pleasure for Pleasure and Pain.', 'Locate the Sealed Gate to the Estate of the High Templar.'],
      hint: 'The Den is an optional +2 point detour. Activate its waypoint if you want to resume at a higher level. You can also reach it later through The Undercroft.'
    },
    {
      id: 'den-of-pleasure', name: 'Den of Pleasure', type: 'Explore', branch: 'fallen-estates',
      tasks: ['Defeat Armando, the Showman, in the Theater of Flesh.', 'Pick up and use the Book of Specialisation.'],
      reward: '+2 Weapon Set Passive Skill Points',
      hint: 'Keep moving while Armando’s spotlight follows you. He also gives Rogue’s Markers for Heist. Return to the Fallen Estates and head for the Sealed Gate.'
    },
    {
      id: 'high-templar-estate', name: 'Estate of the High Templar', type: 'Required',
      tasks: ['Summon Cedrus and Elwynian at the Sealed Gate, then speak to Cedrus to enter.', 'Speak to Elwynian inside and collect all four busts, two per floor.', 'Meet Elwynian in the Dining Hall and place the busts on their matching plinths.', 'Defeat Siro, the Tortured Beast.'],
      hint: 'After Siro, continue to The Undercroft. For optional currency, look for the Gemling Apparatus or break the glass at the Exhibit of Wealth.'
    },
    {
      id: 'undercroft', name: 'The Undercroft', type: 'Rush',
      tasks: ['Find the exit to the Cradle of the Nine.'],
      hint: 'The unmarked panel past the wide hall leads to the Den via Madam’s Quarters. For a level 13 Uncut Spirit Gem, free Rafe in the Makeshift Prison and ask about his Cisterns stash.'
    },
    {
      id: 'cradle-of-the-nine', name: 'Cradle of the Nine', type: 'Required',
      tasks: ['Summon and speak to Cedrus, then witness the Choosing Ceremony.', 'Speak to Essie, the Missing Child, and defeat Paulius, Protector of the Nine.', 'Investigate the Ancient Sarcophagus.', 'Speak to Innocence, witness the Transference, then speak to the Hooded One and Innocence.'],
      hint: 'Continue into The Procession Hall. For optional XP, look for Twilight Doctrine on a low shelf in the Children’s Library.'
    },
    {
      id: 'procession-hall', name: 'The Procession Hall', type: 'Required',
      tasks: ['Defeat Nero, Pontifex of Utopia, at the Pulpit of Tomorrow.'],
      hint: 'Move away from Nero’s orb before it pulls you in. Continue to Noble Terraces. For optional currency, open the four display cases at the Ornate Reserves.'
    },
    {
      id: 'noble-terraces', name: 'Noble Terraces', type: 'Required',
      tasks: ['Witness Lumerius’s speech on the way to the Sea Gate.', 'Defeat Magnus, Gavel of the Saviour, at the Gatehouse.', 'Pull the lever to open the Sea Gate and enter the Square of the Saviour.'],
      hint: 'Magnus deals mostly cold damage. The optional Tolling Bells give crafting currency.'
    },
    {
      id: 'square-of-the-saviour', name: 'Square of the Saviour', type: 'Required',
      tasks: ['Speak to the Hooded One at the waypoint.', 'Reach the Beast and defeat Lumerius, the Saviour.', 'Witness Oriana and the Beast to start Act VI.'],
      hint: 'Lumerius adds lightning and fire attacks in his second phase. Collect his boss loot in All That Remains at the start of Act VI.'
    }
  ],
  [
    {
      id: 'all-that-remains', name: 'All That Remains', type: 'Required',
      tasks: ['Open Lumerius’s Loot to collect the Act V boss drops.', 'Speak to the Hooded One and enter the Corrupted Expanse.'],
      hint: 'All That Remains is the Act VI town. The people you rescue in the Dreams open shops here.'
    },
    {
      id: 'corrupted-expanse', name: 'Corrupted Expanse', type: 'Required',
      tasks: ['Activate the Corrupted Expanse waypoint.', 'Speak to the Hooded One about accessing Oriana’s Dream.'],
      hint: 'Free Asala, Doryani and Tavakai in any order. Speak to the Hooded One at the first Dream’s Cocoon if prompted. Use the Expanse waypoint between rescues.'
    },
    {
      id: 'asala-dream', name: 'Asala’s Dream', type: 'Required', branch: 'corrupted-expanse',
      tasks: ['Defeat Asala, the Divine Sekhema, in the Dream of Worship.', 'Open the Cocoon, speak to Asala, then return to the Corrupted Expanse.'],
      reward: 'Gambling vendor',
      hint: 'For a free Unique, look for the waterfall near a checkpoint. Take the entrance beside it to the Court of the Sacred Waters and speak to Kaladi.'
    },
    {
      id: 'doryani-dream', name: 'Doryani’s Dream', type: 'Required', branch: 'corrupted-expanse',
      tasks: ['Defeat Doryani, the Prodigium, in the Dream of Eternity.', 'Open the Cocoon, speak to Doryani, then return to the Corrupted Expanse.'],
      reward: 'Caster gear and jewellery vendor',
      hint: 'Casters can start here to unlock his shop early. Doryani uses lightning and fire. Dodge away from his uppercut and chest blast.'
    },
    {
      id: 'tavakai-dream', name: 'Tavakai’s Dream', type: 'Required', branch: 'corrupted-expanse',
      tasks: ['Defeat Tavakai, the Ngakuramakoi, in the Dream of Legacy.', 'Open the Cocoon, speak to Tavakai, then return to the Corrupted Expanse.'],
      reward: 'Martial weapon vendor',
      hint: 'Martial builds can start here for weapon upgrades. Avoid the shattered jade during the fight. The optional Shell of Akoya drops a Jade Amulet.'
    },
    {
      id: 'oriana-dream', name: 'Oriana’s Dream', type: 'Required',
      tasks: ['After all three rescues, speak to the Hooded One in the Expanse to open Oriana’s Dream.', 'Find Oriana, speak to her and listen to her story.', 'Defeat Oriana, the Fractured, in the Church of the Fractured.', 'After her speech, collect and use the Book of Specialisation.'],
      reward: '+2 Weapon Set Passive Skill Points',
      hint: 'Enter by the Corrupted Expanse waypoint. The book drops after Oriana finishes speaking. Leave through the broken church wall for the Domain of the Beast.'
    },
    {
      id: 'domain-of-the-beast', name: 'Domain of the Beast', type: 'Rush',
      tasks: ['Open the Loose Membrane at the far end to enter the Nexus of Nightmare.'],
      hint: 'The Essence encounters and rare monsters are optional. Fight the Essences if you need materials to improve your gear before the finale.'
    },
    {
      id: 'nexus-of-nightmare', name: 'Nexus of Nightmare', type: 'Required',
      tasks: ['Open the Loose Membrane to enter the Beast’s arena.', 'Defeat the Beast through all three forms.', 'Witness the Hooded One, open The Beast’s Loot and speak to Doryani.'],
      hint: 'Activate the Nexus waypoint before fighting. The first form deals physical damage. The later forms use all three elements. Use the Act VI world map to reach The Ziggurat Refuge afterward.'
    },
    {
      id: 'ziggurat-refuge', name: 'The Ziggurat Refuge', type: 'Required',
      tasks: ['Speak to Doryani in the Refuge and follow him downstairs.', 'Speak to him again, then collect and use the Book of Specialisation.'],
      reward: '+2 Weapon Set Passive Skill Points',
      hint: 'Doryani awards the final two campaign points here. Take a Waystone from him and use it with the Map Device when you’re ready to start the Atlas.'
    }
  ]
]
