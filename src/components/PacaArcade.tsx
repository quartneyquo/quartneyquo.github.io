'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Gamepad2, Play, X } from 'lucide-react';
import './pacaArcade.css';

const games = [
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
    description: 'Race five rivals across six courses. Drift past candy canes, climb a snowy pass, and soar above the stars on Rainbow Road.',
    detail: '3D racing · Keyboard or touch · Opens in a new tab',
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
    href: '/arcade/games/meadow-cafe/index.html',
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
type ArcadeGame = typeof games[number];
const mahjongFallback = 'https://alpaca-mahjong-meadow-c8k.courtneythko.chatgpt.site/';
const mahjongDomain = 'https://mahjong.courtneyko.com/';

export default function PacaArcade() {
  const [activeGame, setActiveGame] = useState<ArcadeGame | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [mahjongHref, setMahjongHref] = useState(mahjongFallback);
  const playerHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Keep Play usable while a visitor's DNS resolver still caches the new domain as missing.
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 4000);
    fetch(`${mahjongDomain}assets/alpaca-mark.svg`, {
      mode: 'no-cors', cache: 'no-store', credentials: 'omit', signal: controller.signal,
    }).then(() => {
      if (!controller.signal.aborted) setMahjongHref(mahjongDomain);
    }).catch(() => {
      // The original public game address remains available if DNS or the request fails.
    }).finally(() => window.clearTimeout(timeout));
    return () => { controller.abort(); window.clearTimeout(timeout); };
  }, []);

  useEffect(() => {
    if (activeGame) {
      playerHeading.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeGame]);

  function leaveGame() {
    setActiveGame(null);
    setLoaded(false);
    requestAnimationFrame(() => document.getElementById(`play-${activeGame?.id}`)?.focus());
  }

  return <div className="paca-arcade">
    <header className="arcade-header">
      <Link href="/paca-village/#arcade"><ArrowLeft size={16} aria-hidden="true" /> Back to the village</Link>
      <Link className="arcade-wordmark" href="/">Courtney Ko</Link>
    </header>
    <main>
      {!activeGame ? <>
        <section className="arcade-intro" aria-labelledby="arcade-title">
          <div className="arcade-intro-copy">
            <p className="arcade-eyebrow"><Gamepad2 size={16} aria-hidden="true" /> THE VILLAGE GAME ROOM</p>
            <h1 id="arcade-title">Paca Arcade<span>A little pause.<br />A little play.</span></h1>
            <p>Come in, get comfortable, and pick a game.<br />Made by me, just for the fun of it.</p>
            <span className="arcade-free">No coins needed. Just a little curiosity.</span>
          </div>
          <img className="arcade-building" src="/arcade/arcade-house.png" alt="A watercolor arcade cottage with a mossy green roof, flowering vines, and two game cabinets in its glowing window." width="1254" height="1254" />
        </section>
        <section className="arcade-shelf" aria-labelledby="arcade-games-title">
          <div className="arcade-shelf-title"><h2 id="arcade-games-title">Pick your little adventure</h2><span>Everyone’s welcome</span></div>
          <div className="arcade-games">{games.map((game, index) => <article className="arcade-game" key={game.id}>
            <div className={`arcade-game-art arcade-game-art--${game.id}`}><img src={game.image} alt={game.id === 'alpaca-mahjong' ? 'Four fluffy alpaca friends playing mahjong and sharing tea around a green table in a hand-drawn watercolor scene.' : ''} width="800" height="500" /><span className="arcade-game-number">0{index + 1}</span>{game.id === 'meadow-cafe' && <div className="arcade-opaca" aria-hidden="true" />}{game.id === 'alpaca-letter-club' && <div className="arcade-letter-preview" aria-hidden="true">{'WORDS'.split('').map(letter => <span key={letter}>{letter}</span>)}</div>}</div>
            <div className="arcade-game-copy"><p className="arcade-eyebrow">{game.label}</p><h3>{game.title}</h3><p>{game.description}</p><span className="arcade-game-detail">{game.detail}</span>{'launchInNewTab' in game && game.launchInNewTab ? <a id={`play-${game.id}`} className="arcade-play" href={game.id === 'alpaca-mahjong' ? mahjongHref : game.href} target="_blank" rel="noopener noreferrer"><Play size={16} aria-hidden="true" /> Play {game.title}<ArrowUpRight size={16} aria-hidden="true" /></a> : <button id={`play-${game.id}`} className="arcade-play" onClick={() => { setLoaded(false); setActiveGame(game); }}><Play size={16} aria-hidden="true" /> Play {game.title}<ArrowUpRight size={16} aria-hidden="true" /></button>}</div>
          </article>)}</div>
        </section>
        <p className="arcade-footer-note">One more round, then back to the meadow. ♡</p>
      </> : <section className="arcade-player" aria-labelledby="arcade-now-playing">
        <div className="arcade-player-toolbar"><div><p className="arcade-eyebrow">NOW PLAYING</p><h1 id="arcade-now-playing" ref={playerHeading} tabIndex={-1}>{activeGame.title}</h1></div><div className="arcade-player-actions"><a href={activeGame.href} target="_blank" rel="noopener noreferrer">Open in a new tab <ArrowUpRight size={15} aria-hidden="true" /></a><button onClick={leaveGame}><X size={16} aria-hidden="true" /> Back to games</button></div></div>
        {!loaded && <p className="arcade-loading" role="status">Opening the game…</p>}
        <iframe key={activeGame.id} className="arcade-game-frame" src={activeGame.href} title={`Play ${activeGame.title}`} onLoad={() => { setLoaded(true); window.scrollTo({ top: 0, behavior: 'instant' }); }} allow="fullscreen" />
      </section>}
    </main>
    <footer className="arcade-footer"><Link href="/paca-village/">Paca Village</Link><span>Small games. Happy little moments.</span></footer>
  </div>;
}
