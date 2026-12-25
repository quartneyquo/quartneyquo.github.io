// Coordinates in each 1983 × 793 painting. Wildlife stays with its flower bed
// as a neighborhood moves around the loop. The breeze crosses the whole view.
const planting = {
  redwoods: {
    lamps: [[635,308],[1290,308]],
    flowers: [[568,413,'blue'],[254,683,'honey'],[845,423,'rose'],[1144,681,'blue'],[1355,412,'honey'],[1754,686,'rose']]
  },
  gardens: {
    lamps: [[704,293],[1375,293]],
    flowers: [[216,379,'rose'],[458,664,'blue'],[1112,402,'honey'],[852,672,'rose'],[1450,423,'blue'],[1684,658,'honey']]
  },
  orchard: {
    lamps: [[661,345],[1365,345],[920,329],[1107,329]],
    flowers: [[593,429,'honey'],[329,678,'rose'],[831,416,'blue'],[1122,680,'honey'],[1733,403,'rose'],[1462,684,'blue']]
  },
  bay: {
    lamps: [[665,286],[1240,286]],
    flowers: [[225,370,'blue'],[548,644,'honey'],[1128,376,'rose'],[832,636,'blue'],[1376,411,'honey'],[1684,646,'rose']]
  }
}

const wing = `<g class="meadow-wing">
  <path fill="var(--edge)" d="M32 28C26 16 11 2 4 4Q-1 5 3 15T14 30Q6 38 14 43Q15 49 21 47C29 47 30 37 32 28Z"/>
  <path fill="var(--wash)" d="M30 29C21 29 12 24 8 15Q5 7 11 10Q22 14 30 29M29 31Q13 26 13 37Q14 41 18 41Q20 47 25 41Z"/>
  <path fill="var(--shine)" d="M30 29Q17 24 15 16Q25 19 30 29M29 31Q18 29 17 37L22 36L24 39Z"/>
  <path d="M31 30Q17 21 9 13M31 30L13 24M31 30L16 38" stroke="var(--edge)" fill="none" opacity=".55" stroke-width=".9"/>
  <path d="M5 8h.2M7 17h.2M10 22h.2M14 26h.2M16 43h.2M21 45h.2" stroke="#fff6ce" stroke-linecap="round" stroke-width="2.3"/>
</g>`
const butterfly = `<svg viewBox="0 0 64 52" focusable="false">
  ${wing}<g transform="translate(64 0) scale(-1 1)">${wing}</g>
  <path d="M32 27Q31 16 25 14M32 27Q33 16 39 14" stroke="#4f3840" stroke-width="1.4" fill="none"/>
  <ellipse cx="32" cy="32" rx="2.2" ry="10" fill="#503b45"/>
</svg>`

const place = (x,y) => `left:${x}px;top:${y}px`

export function plantMeadow(root) {
  const view = root.querySelector('.woods-view')
  if (!view || view.querySelector('.meadow-breeze')) return
  for (const panel of view.querySelectorAll('.street-panel')) {
    const bed = planting[panel.dataset.district]
    if (!bed) continue
    const lamps = bed.lamps.map(([x,y]) =>
      `<i class="meadow-lamp" style="${place(x,y)}"></i>`).join('')
    const flowers = bed.flowers.map(([x,y,tone],i) => {
      const phase = `--phase:-${i*2.31+0.4}s;--flight:${7+i*.67}s;--beat:${410+i*31}ms`
      return `<div class="meadow-bloom ${tone}" style="${place(x,y)};${phase}">
        <div class="meadow-fly">${butterfly}</div>
        <div class="meadow-lights"><i></i><i></i><i></i></div>
      </div>`
    }).join('')
    panel.insertAdjacentHTML('beforeend',`<div class="meadow-bed" aria-hidden="true">${lamps}${flowers}</div>`)
  }
  // A few windblown petals at the edges become glints of starlight.
  const glints = [[6,35],[18,23],[11,54],[28,18],[38,29],[47,15],[59,22],[69,14],[80,33],[89,22],[95,47],[84,53]]
  const breeze = glints.map(([x,y],i) =>
    `<i style="left:${x}%;top:${y}%;animation-delay:-${(i*5.7)%13}s;animation-duration:${10+i%5}s"></i>`).join('')
  view.insertAdjacentHTML('beforeend',`<div class="meadow-breeze" aria-hidden="true">${breeze}</div>`)
}
