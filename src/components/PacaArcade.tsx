'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Gamepad2, Play, Share2, X } from 'lucide-react';
import './pacaArcade.css';

import { games, sharePath, type ArcadeGame } from './arcadeGames';

function ShareGame({ game }: { game: ArcadeGame }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  async function share() {
    const url = new URL(sharePath(game), 'https://courtneyko.com').href;
    if (navigator.share) {
      try {
        await navigator.share({ title: game.title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt('Copy this game link', url);
    }
  }

  return <button type="button" className="arcade-share" onClick={share} aria-label={`Share ${game.title}`}>
    <Share2 size={15} aria-hidden="true" />
    <span aria-live="polite">{copied ? 'Copied!' : 'Share'}</span>
  </button>;
}

const mahjongFallback = 'https://alpaca-mahjong-meadow-c8k.courtneythko.chatgpt.site/';
const mahjongDomain = 'https://mahjong.courtneyko.com/';

export default function PacaArcade({ featured }: { featured?: ArcadeGame }) {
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
      <Link href={featured ? "/paca-village/arcade/" : "/paca-village/#arcade"}><ArrowLeft size={16} aria-hidden="true" /> {featured ? "All games" : "Back to the village"}</Link>
      <Link className="arcade-wordmark" href="/">Courtney Ko</Link>
    </header>
    <main>
      {!activeGame ? <>
        {!featured && <section className="arcade-intro" aria-labelledby="arcade-title">
          <div className="arcade-intro-copy">
            <p className="arcade-eyebrow"><Gamepad2 size={16} aria-hidden="true" /> THE VILLAGE GAME ROOM</p>
            <h1 id="arcade-title">Paca Arcade<span>A little pause.<br />A little play.</span></h1>
            <p>Come in, get comfortable, and pick a game.<br />Made by me, just for the fun of it.</p>
            <span className="arcade-free">No coins needed. Just a little curiosity.</span>
          </div>
          <img className="arcade-building" src="/arcade/arcade-house.png" alt="A watercolor arcade cottage with a mossy green roof, flowering vines, and two game cabinets in its glowing window." width="1254" height="1254" />
        </section>}
        <section className={featured ? "arcade-featured" : "arcade-shelf"} aria-labelledby="arcade-games-title">
          {featured ? <h1 id="arcade-games-title" className="sr-only">Paca Arcade</h1> : <div className="arcade-shelf-title"><h2 id="arcade-games-title">Pick your little adventure</h2><span>Everyone’s welcome</span></div>}
          <div className="arcade-games">{(featured ? [featured] : games).map((game, index) => <article className="arcade-game" key={game.id}>
            <div className={`arcade-game-art arcade-game-art--${game.id}`}><img src={game.image} alt={game.id === 'alpaca-mahjong' ? 'Four fluffy alpaca friends playing mahjong and sharing tea around a green table in a hand-drawn watercolor scene.' : ''} width="800" height="500" />{!featured && <span className="arcade-game-number">{String(index + 1).padStart(2, '0')}</span>}{game.id === 'meadow-cafe' && <div className="arcade-opaca" aria-hidden="true" />}{game.id === 'alpaca-letter-club' && <div className="arcade-letter-preview" aria-hidden="true">{'WORDS'.split('').map(letter => <span key={letter}>{letter}</span>)}</div>}</div>
            <div className="arcade-game-copy"><div className="arcade-card-header">
              <p className="arcade-eyebrow">{game.label}</p>
              <ShareGame game={game} />
            </div>
            <h3>{game.title}</h3><p>{game.description}</p><span className="arcade-game-detail">{game.detail}</span>{'launchInNewTab' in game && game.launchInNewTab ? <a id={`play-${game.id}`} className="arcade-play" href={game.id === 'alpaca-mahjong' ? mahjongHref : game.href} target="_blank" rel="noopener noreferrer"><Play size={16} aria-hidden="true" /> Play {game.title}<ArrowUpRight size={16} aria-hidden="true" /></a> : <button id={`play-${game.id}`} className="arcade-play" onClick={() => { setLoaded(false); setActiveGame(game); }}><Play size={16} aria-hidden="true" /> Play {game.title}<ArrowUpRight size={16} aria-hidden="true" /></button>}</div>
          </article>)}</div>
        </section>
        <p className="arcade-footer-note">One more round, then back to the meadow. ♡</p>
      </> : <section className="arcade-player" aria-labelledby="arcade-now-playing">
        <div className="arcade-player-toolbar"><div><p className="arcade-eyebrow">NOW PLAYING</p><h1 id="arcade-now-playing" ref={playerHeading} tabIndex={-1}>{activeGame.title}</h1></div><div className="arcade-player-actions"><ShareGame game={activeGame} /><a href={activeGame.href} target="_blank" rel="noopener noreferrer">Open in a new tab <ArrowUpRight size={15} aria-hidden="true" /></a><button onClick={leaveGame}><X size={16} aria-hidden="true" /> Back to games</button></div></div>
        {!loaded && <p className="arcade-loading" role="status">Opening the game…</p>}
        <iframe key={activeGame.id} className="arcade-game-frame" src={activeGame.href} title={`Play ${activeGame.title}`} onLoad={() => { setLoaded(true); window.scrollTo({ top: 0, behavior: 'instant' }); }} allow="fullscreen" />
      </section>}
    </main>
    <footer className="arcade-footer"><Link href="/paca-village/">Paca Village</Link><span>Small games. Happy little moments.</span></footer>
  </div>;
}
