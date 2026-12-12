'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ExternalLink, Sprout, Check, Pause, Play } from 'lucide-react';
import { ContinuousJourney, JourneyStop } from './ContinuousJourney';
import AirportStop from './AirportStop';
import { HeroAtmosphere } from './HeroAtmosphere';
import { pacaProducts, type PacaProduct } from '@/data/pacaProducts';
import './watercolorJourney.css';
import './pacaVillage.css';

const villageStops = [
  ...pacaProducts.filter(product => product.id === 'pacachef'),
  'arcade' as const,
  ...pacaProducts.filter(product => product.id !== 'pacachef'),
];

function HouseArt({ product }: { product: PacaProduct }) {
  if (product.image) return <img className="journey-art paca-house-image" src={product.image} alt="" width="1024" height="1024" loading="lazy" />;
  const { tile } = product;
  return <span className="journey-art paca-house-art" aria-hidden="true" style={{
    '--house-x': `${(tile % 3) * 50}%`, '--house-y': `${Math.floor(tile / 3) * 100}%`,
  } as CSSProperties} />;
}

function ProjectPreview({ product }: { product: PacaProduct }) {
  const reducedMotion = useReducedMotion();
  const imageRef = useRef<HTMLImageElement>(null);
  const [playing, setPlaying] = useState(false);
  const [frozenFrame, setFrozenFrame] = useState<string>();
  const [animationFailed, setAnimationFailed] = useState(false);

  useEffect(() => {
    setPlaying(reducedMotion === false);
    setFrozenFrame(undefined);
  }, [reducedMotion]);

  const togglePlayback = () => {
    if (playing && imageRef.current?.complete && imageRef.current.naturalWidth) {
      // Keep the current frame visible when pausing the GIF.
      try {
        const canvas = document.createElement('canvas');
        canvas.width = imageRef.current.naturalWidth;
        canvas.height = imageRef.current.naturalHeight;
        const context = canvas.getContext('2d');
        if (context) {
          context.drawImage(imageRef.current, 0, 0);
          setFrozenFrame(canvas.toDataURL('image/jpeg', 0.9));
        }
      } catch { setFrozenFrame(undefined); }
    }
    setPlaying(current => !current);
  };

  return <article className="village-preview">
    <figure className="village-preview-figure">
      <div className="village-preview-browser">
        <span className="village-preview-dots" aria-hidden="true">● ● ●</span>
        <span className="village-preview-domain" aria-hidden="true">{new URL(product.href).hostname}</span>
        <button type="button" className="village-preview-playback" onClick={togglePlayback} disabled={animationFailed} aria-label={`${playing ? 'Pause' : 'Play'} ${product.title} preview`}>
          {playing ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}{playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <img ref={imageRef} src={playing && !animationFailed ? product.preview.animatedSrc : frozenFrame ?? product.preview.src} alt={product.preview.alt} width="800" height="500" onError={() => { setAnimationFailed(true); setPlaying(false); setFrozenFrame(undefined); }} />
      <figcaption>{product.preview.caption}</figcaption>
    </figure>
    <div className="village-preview-copy">
      <p className="village-preview-category">{product.category}</p>
      <h2>{product.title}</h2>
      <p className="village-preview-summary">{product.summary}</p>
      <ul>{product.features.map(feature => <li key={feature}><Check size={15} aria-hidden="true" /><span>{feature}</span></li>)}</ul>
      <a className="editorial-button village-preview-open" href={product.href} target="_blank" rel="noopener noreferrer">Open {product.title}<ExternalLink size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
    </div>
  </article>;
}

export default function PacaVillage() {
  const { scrollYProgress } = useScroll();

  return <div className="portfolio-editorial watercolor-portfolio paca-village-page">
    <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    <a className="village-skip" href="#pacachef">Skip to the village stops</a>
    <header className="village-header">
      <a href="/#village" className="village-back"><ArrowLeft size={16} /> Courtney’s portfolio</a>
      <Link href="/trips/projects">All projects <ArrowRight size={15} /></Link>
    </header>

    <main className="portfolio-main" id="village">
      <section className="village-intro" aria-labelledby="village-title">
        <HeroAtmosphere />
        <div className="village-intro-copy">
          <p className="village-eyebrow"><Sprout size={15} /> Built by me, for everyday life</p>
          <h1 id="village-title">Paca Village</h1>
          <p className="village-tagline">Small ideas. Shipped products.</p>
          <p className="village-invitation">Nine little stops, from cozy houses to an arcade, airport, and holiday village.<br />Take a walk with Opaca and see where you’ll go.</p>
          <a href="#pacachef" className="editorial-button village-explore">Explore the village <ArrowDown size={16} /></a>
        </div>
        <nav className="village-map" aria-label="Jump to a village stop">
          <span className="village-map-label">Around the village</span>
          <ol>
            {villageStops.map((product, index) => {
              const id = product === 'arcade' ? product : product.id;
              const direct = product !== 'arcade' && product.directEntry;
              return <li key={id}>
                <a href={direct ? product.href : `#${id}`}>
                  <span className="village-map-number">0{index + 1}</span>
                  {product === 'arcade' ? 'Paca Arcade' : product.title}
                  {direct ? <ExternalLink size={12} /> : <ArrowDown size={12} />}
                </a>
              </li>;
            })}
            <li><a href="#airport"><span className="village-map-number">08</span>Panchita Airport<ArrowDown size={12} /></a></li>
            <li><a href="#holiday-village"><span className="village-map-number">09</span>Paca’s Holiday Village<ArrowDown size={12} /></a></li>
          </ol>
        </nav>
      </section>

      <ContinuousJourney>
        {villageStops.map((product, index) => product === 'arcade' ? <JourneyStop key="arcade" id="arcade" tile={5} title="Paca Arcade" className="village-stop" doorPosition={66} destination="/paca-village/arcade/" visitOnEnter art={<img className="journey-art paca-house-image" src="/arcade/arcade-house.png" alt="" width="1254" height="1254" loading="lazy" />}>
          <p className="editorial-eyebrow">0{index + 1} / The village arcade</p>
          <h2>Paca Arcade</h2>
          <p className="village-category">A little time to play</p>
          <p className="village-summary">Step off the trail and into a cozy little game room. There’s always time for one more round.</p>
          <p className="project-links"><Link className="editorial-link" href="/paca-village/arcade/">Let’s play <ArrowRight size={14} aria-hidden="true" /></Link></p>
        </JourneyStop> : <JourneyStop
          key={product.id}
          id={product.id}
          tile={product.tile}
          title={product.title}
          className="village-stop"
          art={<HouseArt product={product} />}
          doorPosition={product.doorPosition}
          destination={product.href}
          visitOnEnter={product.directEntry ? 'immediate' : false}
          preview={product.directEntry ? undefined : <ProjectPreview product={product} />}
        >
          <p className="editorial-eyebrow">0{index + 1} / {product.house}</p>
          <h2>{product.directEntry ? <a href={product.href}>{product.title}</a> : product.title}</h2>
          <p className="village-category">{product.category}</p>
          <p className="village-summary">{product.summary}</p>
          <p className="project-links">
            {product.directEntry
              ? <a className="editorial-link" href={product.href}>Open {product.title} <ArrowRight size={14} aria-hidden="true" /></a>
              : <button type="button" className="editorial-link village-preview-trigger" data-journey-preview-trigger={product.id} aria-haspopup="dialog">Peek inside {product.title} <ArrowRight size={14} aria-hidden="true" /></button>}
          </p>
        </JourneyStop>)}
        <AirportStop village />
        <JourneyStop
          id="holiday-village"
          tile={4}
          title="Paca’s Holiday Village"
          className="village-stop"
          doorPosition={56}
          destination="/paca-village/holiday/"
          visitOnEnter
          art={<img className="journey-art paca-house-image" src="/holiday/gingerbread-house.png" alt="" width="1254" height="1254" loading="lazy" />}
        >
          <p className="editorial-eyebrow">09 / The gingerbread cottage</p>
          <h2>Paca’s Holiday Village</h2>
          <p className="village-category">A little magic for every season</p>
          <p className="village-summary">Follow the warm windows to a cozy corner of the village. There’s a garden of little thank-yous waiting inside.</p>
          <p className="project-links"><Link className="editorial-link" href="/paca-village/holiday/">Enter the holiday village <ArrowRight size={14} aria-hidden="true" /></Link></p>
        </JourneyStop>
      </ContinuousJourney>

      <div className="village-homeward">
        <Sprout size={20} aria-hidden="true" />
        <p>A little curiosity. A lot of heart.</p>
        <a className="editorial-link" href="/#village"><ArrowLeft size={15} /> Back to the main trail</a>
      </div>
    </main>

    <footer className="village-footer"><a href="/">Courtney Ko</a><span>Made to make the everyday a little brighter.</span></footer>
  </div>;
}
