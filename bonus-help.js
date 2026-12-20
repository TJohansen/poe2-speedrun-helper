import { icon } from './icons.js'

// Rounded positions of the quest reward groups around the 1.0 passive tree.
// The schematic illustrates where to look, independent of checklist progress.
const bonusAngles = [-175, -129, -120, -111, -69, -60, -51, -5, 4, 51, 60, 69, 103, 110, 116, 123, 130, 136, 176]

function treeGuide() {
  return `<svg viewBox="0 0 230 170" fill="none" role="img"
    aria-label="Passive tree diagram. The gold clusters around the central circle are bonus icons.">
    <g transform="translate(104 88)">
      <circle r="66" stroke="#b6986255"/>
      <circle r="60" stroke="#b6986280"/>
      <circle r="52" stroke="#b6986255"/>
      <circle r="45" stroke="#c1ae894d" stroke-dasharray="1 4"/>
      ${[0,60,120,180,240,300].map(angle => `<g transform="rotate(${angle})" stroke="#8b9fa4">
        <path d="M0 -48V-66L-10 -76M0 -66L10 -76" opacity=".45"/>
        <circle cy="-60" r="3.5" fill="#122328"/>
        <circle cx="-10" cy="-76" r="2" fill="#122328"/>
        <circle cx="10" cy="-76" r="2" fill="#122328"/>
      </g>`).join('')}
      ${bonusAngles.map(angle => `<g transform="rotate(${angle})">
        <circle cx="60" r="4.5" fill="#ffcc6740"/>
        <circle cx="60" r="2.7" stroke="#f0cb81" fill="#88522e"/>
        <circle cx="60" r="1.4" fill="#fff0b2"/>
      </g>`).join('')}
      <path stroke="#e6c17b" d="M0 -33L4 -22L0 -18L-4 -22ZM-16 24H-4L0 20L4 24H16"/>
      <text text-anchor="middle" font-size="14" fill="#eee6d6">
        <tspan x="0" y="-2">Tree</tspan><tspan x="0" y="14">centre</tspan>
      </text>
    </g>
    <path d="M139 30L148 17H159" stroke="#f0cb81"/>
    <text x="164" y="21" font-size="14" fill="#ffdc98">Bonuses</text>
  </svg>`
}

export function bonusHelp() {
  return `<details class="bonus-help">
    <summary>${icon('hint')} How to check in-game ${icon('down')}</summary>
    <div class="bonus-guide">
      ${treeGuide()}
      <div>
        <p><b>Permanent bonuses</b> · Open the passive tree. Inspect the icons around the central circle to see each bonus.</p>
        <p><b>Passive points</b> · On the same tree, check the point limit for one weapon set. Extra bonuses can raise that limit.</p>
        <p><b>Resistances and Spirit</b> · Character sheet totals include gear, passives and penalties. Use maximum Spirit, including any reserved Spirit.</p>
      </div>
    </div>
  </details>`
}
