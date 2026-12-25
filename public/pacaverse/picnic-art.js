// Flat washes and small highlights keep the silhouettes clear at walking scale.
const drawings = {
  apple: `
    <path fill="#997047" d="M23 17Q24 9 20 5L23 4Q27 10 26 17Z"/>
    <path fill="#86ac59" stroke="#4b683a" d="M25 13Q26 3 39 4Q37 15 25 13Z"/>
    <path stroke="#d6e390" stroke-width="1.4" d="M28 11 35 7"/>
    <path fill="#ef6351" d="M24 15C16 10 6 14 6 25C6 34 13 46 21 43Q24 42 27 43C35 46 42 34 42 24C42 14 32 10 24 15Z"/>
    <path fill="#c94040" stroke="none" d="M39 18C41 27 34 38 26 37Q19 36 14 39Q17 43 22 41Q24 40 28 42C35 44 46 27 39 18Z"/>
    <path stroke="#973d31" stroke-width="1.5" d="M20 16Q24 19 29 16"/>
    <path stroke="#ffe1b1" stroke-width="3.4" d="M12 25Q12 20 17 19"/>
    <circle fill="#ffb58b" stroke="none" cx="12.5" cy="30" r="1.5"/>`,
  strawberry: `
    <path fill="#ee5960" d="M24 11C13 8 4 15 7 25C9 33 20 44 24 44C29 44 39 32 41 24C44 14 34 8 24 11Z"/>
    <path fill="#c73c48" stroke="none" d="M39 17C40 27 25 39 18 38L23 43Q27 44 35 33Q43 22 39 17Z"/>
    <path fill="#89ad59" stroke="#4e6939" d="M23 11Q20 7 20 4L23 3L26 10Q31 5 39 8L31 12Q36 13 37 19Q29 18 26 15L22 22L19 15Q14 19 10 18L16 12L9 9Q16 6 23 11Z"/>
    <path stroke="#ffda90" stroke-width="2.5" d="M13 23l.6 1.5M19 28l.5 1.5M26 24v1.6M33 21l-.5 1.5M30 30l-.8 1.4M23 35l.3 1.4"/>
    <path stroke="#ffe1c9" stroke-width="2.6" d="M17 22l.5-1"/>`,
  carrot: `
    <path fill="#83ac54" stroke="#46673b" d="M27 19C26 15 23 11 26 7Q26 2 31 4Q35 4 32 13C35 4 43 3 42 9Q46 13 35 17Q46 14 45 20Q45 25 31 23Z"/>
    <path stroke="#d3df82" stroke-width="1.5" d="M29 14V8M33 16L39 10M36 20L41 19"/>
    <path fill="#f99d3c" d="M5 40C8 31 16 17 22 14C28 11 38 20 35 26C31 33 15 40 8 43Q3 45 5 40Z"/>
    <path fill="#e07431" stroke="none" d="M33 20Q34 27 19 34L7 42C17 39 40 29 33 20Z"/>
    <path stroke="#bb5d2c" stroke-width="1.9" d="M17 20l5 4M12 28l3 2.5M27 32l-2.5-3M17 37l-2-2"/>
    <path stroke="#ffe4a1" stroke-width="3.2" d="M22 18Q25 16 28 19"/>`,
  pear: `
    <path fill="#956843" d="M23 15Q20 9 27 3L30 5Q25 8 26 15Z"/>
    <path fill="#72a059" stroke="#49643c" d="M23 12Q12 17 8 5Q20 3 23 12Z"/>
    <path stroke="#d2df8f" stroke-width="1.5" d="M13 8 19 11"/>
    <path fill="#c4d75c" d="M24 12C33 11 30 19 36 24C46 34 38 44 24 44C9 44 3 34 12 24C18 18 16 12 24 12Z"/>
    <path fill="#a4b74b" stroke="none" d="M28 15C31 22 38 35 25 39Q19 41 13 39C20 47 47 42 36 26Q32 22 28 15Z"/>
    <path fill="#f7b85c" stroke="none" d="M14 31Q24 26 24 36Q18 43 13 36Z" opacity=".7"/>
    <path stroke="#fff2ad" stroke-width="3.5" d="M14 29Q16 26 18 25M22 19l1-2"/>
    <path stroke="#91813a" stroke-width="2.2" d="M29 31h.1M25 36h.1M32 35h.1"/>`,
  basket: `
    <path stroke-width="6" d="M10 24C10 0 38 0 38 24"/>
    <path stroke="#e8af65" stroke-width="2.6" d="M10 24C10 0 38 0 38 24"/>
    <ellipse cx="24" cy="22" rx="20" ry="5" fill="#a26239"/>
    <path fill="#e9a95b" d="M5 23Q24 28 43 23L39 39Q38 44 24 44Q10 44 9 39Z"/>
    <path fill="#c9803e" stroke="none" d="M37 26L41 25L38 39Q31 46 12 40Q33 40 35 34Z"/>
    <path stroke="#9c5b31" stroke-width="1.6" d="M8 31Q24 36 40 31M10 37Q24 42 38 37M14 27L17 42M24 27V43M34 27L31 42"/>
    <path stroke="#ffda89" stroke-width="2.5" d="M11 29l5 1M21 35h6M32 29l5-1M14 39l5 1"/>
    <path fill="#f3c278" d="M4 21Q24 26 44 21Q47 23 44 26Q24 31 4 26Q1 23 4 21Z"/>`
}

export function picnicArt(kind){
  return `<svg class="picnic-art" viewBox="0 0 48 48" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#70432e" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${drawings[kind] ?? ''}</svg>`
}
