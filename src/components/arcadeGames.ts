export const games = [
  {
    id: 'picnic-pals', title: 'Picnic Pals', label: 'Woodland trivia',
    description: 'Roll with Panchita and friends. Answer questions on crowned spaces to win six pieces, then race back to the picnic for one last question.',
    detail: '900 questions · 1–4 players · Solo, pass and play or online · Opens in a new tab',
    image: '/arcade/share/picnic-pals.jpg',
    href: 'https://picnic-pals-woodland-trivia.courtneythko.chatgpt.site/',
    launchInNewTab: true,
  },
  {
    id: 'alpaca-rush', title: 'Alpaca Rush', label: 'A pastel team shooter',
    description: 'Pick your hero and rescue Mochi or Momo in a first-person capture-the-alpaca battle. Practice solo or team up and take on friends in PvP.',
    detail: '3D FPS · Solo or Team PvP · Keyboard and mouse · Opens in a new tab',
    image: 'https://alpaca-rush-coop.courtneythko.chatgpt.site/lobby.png',
    href: 'https://alpaca-rush-coop.courtneythko.chatgpt.site/',
    launchInNewTab: true,
  },
  {
    id: 'clover-cove', title: 'Clover Cove', label: 'A village for your daily routines',
    description: 'Turn real-life routines into coins. Team up with Mallow and the neighbors, explore the village, and build a cottage of your own.',
    detail: 'Daily routines · Keyboard or touch · Game account required',
    image: '/arcade/games/clover-cove/cover.webp',
    href: '/arcade/games/clover-cove/',
    launchInNewTab: true,
  },
  {
    id: 'opaca-math-trail', title: 'Opaca’s Math Trail', label: 'Quick math, tiny hooves',
    description: 'Each correct answer moves Opaca closer to the flag. Race through 20 problems or see how many you can solve in 60 seconds.',
    detail: 'Mental math · Keyboard, pen or touch · Opens in a new tab',
    image: '/arcade/games/opaca-math-trail/cover.webp',
    href: '/arcade/games/opaca-math-trail/',
    launchInNewTab: true,
  },
  {
    id: 'mochis-kitchen', title: 'Mochi’s Kitchen', label: 'A little help from Chef Mochi',
    description: 'Whisk batter, flip pancakes, and draw a tiny ketchup face on an omelet. Cook four dishes with Mochi and earn up to three stars for each one.',
    detail: 'Cooking · Mouse or touch · Opens in a new tab',
    image: '/arcade/games/mochis-kitchen/cover.webp',
    href: '/arcade/games/mochis-kitchen/',
    launchInNewTab: true,
  },
  {
    id: 'island-rally', title: 'Yoshi’s Kart', label: 'Island Rally',
    description: 'Dodge rolling yarn at Alpaca Farm or glide across Yoshi’s Island. Race solo or with up to five friends on nine courses.',
    detail: '1–6 players · Keyboard or touch · Opens in a new tab',
    image: '/arcade/games/island-rally/cover.jpg',
    href: '/arcade/games/island-rally/',
    launchInNewTab: true,
  },
  {
    id: 'alpaca-mahjong', title: 'Alpaca Mahjong', label: 'A seat at the meadow table',
    description: 'Gather with the fluffy herd for Hong Kong mahjong. Call pung and kong in Cantonese, sip your tea, and let the alpacas cheer you on.',
    detail: 'Hong Kong mahjong · Easy, Medium & Hard · Teahouse music',
    image: '/arcade/alpaca-mahjong-table-v2.webp',
    href: 'https://mahjong.courtneyko.com/',
    launchInNewTab: true,
  },
  {
    id: 'snoopy-solitaire', title: 'Snoopy’s Cozy Solitaire', label: 'A little autumn magic',
    description: 'A few cards, a little company, and a whole lot of fall. Settle in with Snoopy and Woodstock for a cozy game of Klondike.',
    detail: 'Solitaire · Draw 1 or 3 · Hints & undo',
    image: 'https://snoopy-autumn-solitaire.courtneythko.chatgpt.site/assets/snoopy-fall-transparent.png',
    href: 'https://snoopy-autumn-solitaire.courtneythko.chatgpt.site/',
  },
  {
    id: 'meadow-cafe', title: 'Opaca’s Meadow Café', label: 'A little café rush',
    description: 'Seat fluffy guests, take their orders, and help Opaca keep the café running. Five cozy days, plenty of tiny hooves.',
    detail: 'Café management · Tap or click · Saves on this device',
    image: '/arcade/games/meadow-cafe/assets/meadow.webp',
    href: '/arcade/games/meadow-cafe/',
  },
  {
    id: 'doctor-hog', title: 'Doctor Hog — Bug Rescue', label: 'The doctor is in',
    description: 'Help Doctor Hog catch falling bugs before they reach the code. A little rescue mission for a very busy doctor.',
    detail: 'Bug rescue · A / D or arrow keys · Drag on touch screens',
    image: 'https://doctor-hog-bug-rescue.courtneythko.chatgpt.site/doctor-hog.png',
    href: 'https://doctorhog.courtneyko.com/',
  },
  {
    id: 'pacagame', title: 'Pacagame — Meadow Match', label: 'A whole lot of fluff',
    description: 'Match fluffy alpacas and sparkling gems with the whole meadow herd cheering you on. Pick a companion, make a little magic, and settle in for one more level.',
    detail: 'Match-3 · Click or swipe · Opens in a new tab',
    image: '/arcade/pacagame-alpacas.png',
    href: 'https://pacagame-meadow-match.courtneythko.chatgpt.site/',
    launchInNewTab: true,
  },
  {
    id: 'alpaca-letter-club', title: 'Alpaca Letter Club', label: 'One bunch. So many words.',
    description: 'Find as many words as you can in three minutes, then explore every possible answer. Three watercolor alpacas graze nearby as you play.',
    detail: 'Word hunt · 3-minute rounds · All words revealed',
    image: '/arcade/alpaca-letter-club.png?v=storybook',
    href: 'https://alpaca-letter-club.courtneythko.chatgpt.site/',
    launchInNewTab: true,
  },
];
export type ArcadeGame = typeof games[number];

// External hosts control their own metadata. Share a public Arcade page for those games.
export function sharePath(game: ArcadeGame) {
  return game.href.startsWith('/') ? game.href : `/paca-village/arcade/${game.id}/`;
}
