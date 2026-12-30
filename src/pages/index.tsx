import Head from 'next/head';
import { useEffect, useState } from 'react';
import PortfolioPartners from '@/components/PortfolioPartners';
import SiteAnalytics from '@/components/SiteAnalytics';
import { portfolioLinkAction } from '@/components/portfolioAnalytics';
import { eventStories, eventTools, programs, projectCount, winnerUrl } from '@/data/aiValley';
import { socialProfiles } from '@/data/socialProfiles';

const title = 'Courtney Ko | AI Partnerships & Community';
const wordmark = '/portfolio/assets/courtney-sketch.svg';
// Keep the exported page and its navigation assets on the same release.
const assetVersion = process.env.NEXT_PUBLIC_PORTFOLIO_VERSION;
function portfolioAsset(file: string) {
  return '/portfolio/' + file + (assetVersion ? '?v=' + assetVersion : '');
}
const description = 'Courtney Ko leads developer marketing and partnerships at AI Valley. She secured $50K+ in sponsorships for a community of 15,000+ builders and produced events in San Francisco and Berlin.';

// Start with the first paint, then retire the clouds for the rest of this visit.
function CloudReveal() {
  const [cleared, setCleared] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    if (cleared) {
      root.classList.remove('arriving');
      return;
    }
    const clear = () => setCleared(true);
    if (!root.classList.contains('arriving') || scrollY || location.hash) {
      clear();
      return;
    }
    const events = ['pointerdown', 'keydown', 'scroll', 'hashchange', 'pagehide'];
    events.forEach(event => window.addEventListener(event, clear));
    return () => events.forEach(event => window.removeEventListener(event, clear));
  }, [cleared]);

  if (cleared) return null;
  return (
    <div className="cloud-reveal" aria-hidden="true" onAnimationEnd={event => {
      if (event.target === event.currentTarget) setCleared(true);
    }}>
      <span className="cloud-high" /><span className="cloud-far" />
      <span className="cloud-west" /><span className="cloud-east" />
      <span className="cloud-low" /><span className="cloud-near" />
    </div>
  );
}

const cameos = {
  'AI Valley': 'Opaca hosting a hackathon',
  'NVIDIA': 'Opaca working on a laptop',
  'Pearle': 'Opaca planning a trip',
  'Bakes by Paca': 'Opaca baking cookies',
  'Paca Village': 'Opaca watering the poppies',
  'About': 'Opaca taking travel photos',
};

function Opaca({ place }: { place: keyof typeof cameos }) {
  const [loved, setLoved] = useState(false);
  return (
    <button type="button" className="opaca" aria-label={`Give Opaca a heart · ${place}`}
      title={cameos[place] + (loved ? ' ♡' : '')} aria-pressed={loved}
      onClick={() => setLoved(value => !value)}>
      <span className="opaca-pose" aria-hidden="true" />
      <svg viewBox="0 0 25 23" aria-hidden="true">
        <path d="M12 22C7 17 1 14 1 8C1 1 9 0 12 6C16 -1 24 1 24 7C24 12 18 17 12 22Z" />
      </svg>
    </button>
  );
}

function PassportLink() {
  return (
    <a className="passport-summary" href="/pacaverse/#passport">
      My passport <b data-passport-count="">0/19</b>
    </a>
  );
}

// This page has its own document styles, separate from the village and other App Router pages.
export default function Portfolio() {
  useEffect(() => {
    // Load in dependency order after hydration. The scripts enhance the static markup.
    if (!document.getElementById('portfolio-landscape')) {
      for (const name of ['landscape', 'app', 'journey', 'keepsake', 'panchita']) {
        const script = document.createElement('script');
        script.async = false;
        script.id = 'portfolio-' + name;
        script.src = portfolioAsset(name + '.js');
        document.body.append(script);
      }
    }
    const track = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      const action = portfolioLinkAction(link?.getAttribute('href') ?? '');
      const analytics = window as Window & { gtag?: (command: string, action: string, data: Record<string, string>) => void };
      if (action) analytics.gtag?.('event', action, { placement: 'portfolio' });
    };
    document.addEventListener('click', track);
    return () => document.removeEventListener('click', track);
  }, []);

  return (
    <div id="top">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#fdf8f0" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://courtneyko.com/" />
        <link rel="icon" href="/favicon2.png" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://courtneyko.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://courtneyko.com/portfolio/courtney-sketchbook.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Courtney Ko, AI partnerships and community. Panchita in a watercolor of San Francisco Bay, the Golden Gate Bridge and a little pink bakery." />
        <meta name="twitter:card" content="summary_large_image" />
        {/* Decide before first paint. The browser may resolve :target a frame later. */}
        <script dangerouslySetInnerHTML={{ __html: `
          if (!location.hash && matchMedia('(prefers-reduced-motion: no-preference)').matches &&
              performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
            document.documentElement.classList.add('arriving');
          }
        ` }} />
        <link rel="preload" as="image" media="(prefers-reduced-motion: no-preference)" href="/portfolio/assets/bay-cloud.webp" />
        <link rel="preload" as="image" media="(prefers-reduced-motion: no-preference)" href="/portfolio/assets/bay-wisp.webp" />
        <link rel="preload" as="image" href={wordmark} />
        <link rel="preload" as="image" href="/portfolio/assets/sketchbook-bay.webp" />
        <link rel="preload" as="image" href="/portfolio/assets/panchita.webp" />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/portfolio/assets/newsreader-latin-400-normal.woff2" />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/portfolio/assets/ms-madi-latin-400-normal.woff2" />
        {['style', 'journey', 'watercolor', 'finish', 'panchita', 'edition', 'world', 'storybook', 'village', 'album'].map(name => (
          <link key={name} rel="stylesheet" href={portfolioAsset(name + '.css')} />
        ))}
      </Head>
      <CloudReveal />
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="brand" href="#top" aria-label="Courtney Ko, back to top">
          <img src={wordmark} width="2930" height="746" alt="Courtney Ko" />
        </a>
        <button id="toggle" aria-expanded="false" aria-controls="nav">Menu</button>
        <nav id="nav" aria-label="Main">
          <a href="#work">Work</a>
          <a href="/pacaverse/">Pacaverse</a>
          <a href="#about">About</a>
          <a href="#bakes">Bakes by Paca</a>
          <a href="/Courtney_Ko_Resume_2026.pdf" target="_blank" className="out">Résumé</a>
          <a href="#contact" className="primary">Contact</a>
        </nav>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="welcome">
          <div className="welcome-copy">
            <a className="intro" href="#about" aria-label="Hi, I’m Courtney. More about me">
              <img src="/portfolio/photos/profile.webp" width="56" height="56" alt="" />
              <span>Hi, I’m Courtney<span className="eyebrow">San Francisco, CA</span></span>
            </a>
            <h1 id="welcome">Welcome to<br /><em>my world.</em>
              <svg className="love" aria-hidden="true" viewBox="0 0 80 72" fill="none" stroke="currentColor" strokeLinecap="round">
                <path d="M28 63C26 50 1 22 13 12C22 4 31 17 34 34C44 10 70 1 69 22C68 40 40 49 27 63" strokeWidth="4"/>
                <path d="M28 67C41 50 70 39 71 23M29 60C22 44 3 27 11 15" strokeWidth="1.5"/>
              </svg>
            </h1>
            <p>As COO of <a href="#ai-valley">AI Valley</a>, I lead developer marketing for <b>15,000+ builders</b> and have secured <b>$50K+ in sponsorships</b>. I also bake a mean <a className="cookie-link" href="#bakes">gochujang caramel cookie</a>.</p>
            <div className="work-actions">
              <a className="primary work-link" href="#work">
                See my work
                <svg viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor"
                  strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 3Q14 4 13 19M6 13Q10 16 13 19L19 12" />
                </svg>
              </a>
              <a className="briefs-link out" href="/pacaverse/#studio/valley/brief">Case studies</a>
            </div>
          </div>
          <div className="scene">
            <img className="panorama" src="/portfolio/assets/sketchbook-bay.webp" fetchPriority="high"
              width="1536" height="1024" alt="A sailboat crosses San Francisco Bay. Panchita stands among California poppies beside a path to a pink bakery." />
            <img className="panorama evening" src="/portfolio/assets/sketchbook-dusk.webp" fetchPriority="low"
              width="1536" height="1024" alt="" />
            <a className="airmail" href="#contact" aria-label="Send Courtney a note">
              <svg viewBox="0 0 184 82" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path className="flight-path" strokeDasharray="3 5" strokeWidth="1.6"
                  d="M4 72C52 92 94 42 70 35C45 28 54 101 139 31" />
                <g strokeWidth="2" transform="translate(135 18) rotate(-22)">
                  <path d="M1 1Q18 0 39 2L38 26L0 25Z" fill="#fff7e7" />
                  <path d="M0 25L15 13M38 26L25 13M1 1L20 16L39 2" />
                  <path d="M20 19C7 9 19 9 20 14C21 9 33 9 20 19Z" fill="currentColor" />
                </g>
              </svg>
              <span>Send a note</span>
            </a>
            <svg className="pencil-note" viewBox="0 0 210 80" fill="none" stroke="currentColor" strokeWidth="2.2"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <g transform="translate(7 38) rotate(-5 65 16)">
                <path d="M15 5Q12 17 6 33M1 13C0 1 30-6 28 5C27 12 17 17 9 17" />
                <path d="M37 17C31 11 19 29 24 30C28 31 35 20 38 16C33 29 35 35 46 19L50 14L44 30Q64 5 59 20C53 35 61 30 68 20" />
                <path d="M76 20C81 9 68 15 66 25C65 36 82 25 88 12C97-7 92-7 87 4Q83 11 79 30Q95 9 92 20C87 37 96 29 102 17C96 33 102 33 112 19" />
                <path d="M104 10l1-1M119 5C114 14 108 33 114 31Q118 30 125 20M106 16Q118 13 128 13M137 18C132 10 119 28 124 30C128 32 135 22 138 16C134 30 136 34 148 23" />
              </g>
              <path strokeWidth="1.85" d="M165 50Q193 48 197 7M186 17L197 6L203 20" />
            </svg>
            <button className="guide" data-open="trail" aria-haspopup="dialog"
              aria-label="Open Panchita’s trail and stamp book" title="Open Panchita’s stamp book"></button>
            <a className="place hall" href="#ai-valley" aria-label="Explore AI Valley"><span>AI Valley</span></a>
            <a className="place shop" href="#bakes" aria-label="Explore Bakes by Paca"><span>Bakes by Paca</span></a>
            <a className="place shore" href="#pearle" aria-label="Explore Pearle"><span>Pearle</span></a>
            <div className="motion-buttons">
              <button id="dusk" aria-label="See the landscape at night">
                <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.7 14.3A9 9 0 0 1 9.7 3.2a9 9 0 1 0 11 11.1Z" />
                  <path fill="currentColor" stroke="none" d="m17 2 .9 3.1L21 6l-3.1.9L17 10l-.9-3.1L13 6l3.1-.9Z"/>
                </svg>
                <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </svg>
                <span>Nightfall</span>
              </button>
              <button id="pause" aria-label="Pause landscape animation"></button>
            </div>
          </div>
        </section>
        <div id="journey" role="navigation" aria-label="Panchita’s trail">
          <div className="track">
            <svg className="hills" viewBox="0 0 1200 72" preserveAspectRatio="none" aria-hidden="true">
              <path fill="#e4e5c9" d="M0 60Q70 24 157 46T353 49Q474 7 586 46T849 46T1078 43Q1150 24 1200 60V72H0Z"/>
              <path fill="#ced6a6" d="M0 67Q107 58 190 48T367 54T590 55T807 59T1032 54T1200 63V72H0Z"/>
              <path fill="none" stroke="#fff9e9" strokeWidth="9" d="M0 62Q146 70 280 61T596 61T883 61T1200 61"/>
              <path fill="none" stroke="#bd5337" strokeWidth="2" strokeDasharray="6 6" d="M0 62Q146 70 280 61T596 61T883 61T1200 61"/>
            </svg>
            <a href="#ai-valley">AI Valley</a><a href="#nvidia">NVIDIA</a><a href="#pearle">Pearle</a><a href="#bakes" aria-label="Bakes by Paca">Bakes</a>
            <a href="/pacaverse/#village-world" data-section="#village" aria-label="Paca Village">Village</a>
            <a href="#about">About</a><a href="#contact">Contact</a>
            <button id="hiker" aria-label="Panchita. Drag along the trail, use arrow keys, or press to open the map." aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown" title="Drag me or tap for the map"></button>
          </div>
          <a id="book" href="/pacaverse/#passport" aria-label="Open my passport" title="Open my passport">
            <svg viewBox="0 0 50 50" aria-hidden="true"><rect x="8" y="4" width="34" height="43" rx="4" fill="#793749"/><path stroke="#ffe6ab" d="M14 5V46M20 37H36M20 40H31"/><g fill="none" stroke="#ffe6ab" strokeWidth="1.4"><circle cx="28" cy="22" r="10"/><ellipse cx="28" cy="22" rx="4" ry="10"/><path d="M18 22H38M20 17H36M20 27H36"/></g></svg>
            <span>Passport</span> <b id="score" data-passport-count="" aria-live="polite">0/19</b>
          </a>
        </div>
        <button id="stamp-note" hidden></button>
        <section id="work" aria-label="Selected work">
          <article id="ai-valley">
            <div className="gallery">
              <Opaca place="AI Valley" />
              <img id="event" src="/portfolio/photos/aivalley-founder-brunch.webp" alt="Two hosts raising a toast at AI Valley’s Female Founder Brunch" />
              <button id="photo-next" aria-label="Show next event photo"><span>Female Founder Brunch</span></button>
              <div className="controls">
                <button aria-label="Previous event photo" data-step="-1">←</button>
                <small aria-live="polite" id="count">1 / 5</small>
                <button aria-label="Next event photo" data-step="1">→</button>
              </div>
            </div>
            <div className="copy">
              <div className="eyebrow">01 &nbsp; / &nbsp; Chief operating officer</div>
              <h2>AI Valley</h2>
              <p>I independently produced a film night in Berlin where guests made the closing shorts in 40 minutes. In San Francisco, I co-hosted AI Commerce Gallery with ZooWork. Of 48 projects, 38 entered ZooWork’s track. The winner, <a className="project-source" href={winnerUrl(programs.commerce)} target="_blank" rel="noopener noreferrer">Shelfie</a>, turned a shopkeeper’s shelf video into a searchable catalog.</p>
              <div className="stats"><div><strong>$50K+</strong>sponsorships</div><div><strong>70+</strong>events</div><div><strong>{projectCount}</strong>projects across 3 hackathons</div></div>
              <button className="event-index" data-open="events" aria-haspopup="dialog">
                <span className="posters" aria-hidden="true">
                  {eventStories.slice(0, 4).map(({ poster }) => <img key={poster} src={poster} width="48" height="48" loading="lazy" alt="" />)}
                </span>
                <span className="link out">Explore six events</span>
              </button>
            </div>
          </article>
          <PortfolioPartners />
          <article id="nvidia" className="reverse">
            <div className="copy">
              <div className="eyebrow">02 &nbsp; / &nbsp; Business analyst</div>
              <h2>NVIDIA</h2>
              <p>I wrote a Python script to automate NFR orders. I started with Claude Code, then switched to Codex. My teammates could process an order on their own in 30 minutes, down from two hours.</p>
              <p>In my software operations role, I also managed orders in SAP and Salesforce.</p>
              <div className="stats"><div><strong>75%</strong>less time per order</div><div><strong>3+</strong>teammates using it</div></div>
              <button className="link out" data-open="workflow">See how I automated NFR orders</button>
            </div>
            <div className="comparison">
              <div className="chart">
                <div className="estimate">
                  <div>
                    <div className="eyebrow">NFR order calculator</div>
                    <label htmlFor="requests"><span id="saved">15 hours saved</span> across <span id="total">10 orders</span></label>
                  </div>
                  <Opaca place="NVIDIA" />
                </div>
                <div className="labels">Manual process <b id="manual">20 hours</b></div><div className="bar"></div>
                <div className="labels">Self-service <b id="automatic">5 hours</b></div><div className="bar fast"></div>
                <div className="scale" aria-hidden="true"><span>1</span>Adjust the number of orders<span>40</span></div>
                <input type="range" aria-label="Number of orders" aria-valuetext="10 orders, 15 hours saved" id="requests" defaultValue="10" min="1" max="40" />
              </div>
            </div>
          </article>
          <article id="pearle">
            <div className="pearle-stage">
              <div className="product">
                <Opaca place="Pearle" />
                <img loading="lazy" src="/pearle-travel-assistant.png" alt="Pearle’s AI group travel assistant with a trip planning chat" />
                <img loading="lazy" src="/pearle.jpeg" alt="Generated itinerary on mobile" />
                <button id="try-trip" className="primary">Plan a sample day</button>
              </div>
              <div id="sample" hidden>
                <button id="back-product" className="link">← Screenshots</button>
                <div className="eyebrow">Pearle &nbsp; / &nbsp; Day trip</div>
                <h3>One day in <select aria-label="Choose your city" id="city"><option>Seoul</option><option>San Francisco</option></select></h3>
                <div id="themes" aria-label="Trip style" role="group"><button>Food</button><button>Art</button><button>Outdoors</button></div>
                <ol id="plan" aria-live="polite"></ol>
                <div className="day-actions">
                  <button id="swap" className="link">Swap the afternoon</button>
                  <button id="copy-day" className="link" aria-live="polite">Copy day</button>
                </div>
              </div>
            </div>
            <div className="copy">
              <div className="eyebrow">03 &nbsp; / &nbsp; Founder &amp; product lead</div>
              <h2>Pearle</h2>
              <p>I built Pearle in Replit to turn friends’ saved posts into a shared travel plan. I used the Google Places API for location details. Friends could vote on a stop or swap it without losing the rest of their day.</p>
              <div className="stats"><div><strong>10 weeks</strong>to launch</div><div><strong>3,900+</strong>itineraries generated</div></div>
              <button className="link out" data-open="planning">How Pearle turned posts into trips</button>
            </div>
          </article>
        </section>
        <section id="bakes" aria-labelledby="bake-heading">
          <div className="bakery-story">
            <div className="eyebrow">04 &nbsp; / &nbsp; My little bake shop</div>
            <h2 id="bake-heading">Bakes <em>by Paca</em></h2>
            <p>I grew up watching Food Network. Now I run a made-to-order bakery where I shape sugar cookies into llamas and slice apples paper-thin for my invisible apple cake.</p>
            <p>My pick? <button id="favorite">Gochujang caramel.</button> A little heat goes a long way.</p>
            <a className="primary" href="https://bakes.courtneyko.com/" target="_blank" rel="noopener">Visit Bakes by Paca</a>
            <a className="link" href="https://bakes.courtneyko.com/#order" target="_blank" rel="noopener">Request a quote</a>
          </div>
          <div className="counter">
            <Opaca place="Bakes by Paca" />
            <span className="menu-title eyebrow">From the oven</span>
            <a className="baker-mark" target="_blank" rel="noopener" href="https://bakes.courtneyko.com/"><img loading="lazy" src="/portfolio/assets/paca-bakes-transparent.webp" alt="Bakes by Paca, a watercolor alpaca baker in a sage apron" /></a>
            <button id="next-bake" aria-label="Show next treat"><span className="pastry chip"></span></button>
            <div aria-live="polite" className="tasting"><h3 id="flavor">Chocolate chip</h3><p id="taste">A classic cookie dotted with chocolate chips.</p></div>
            <div className="bake-options" role="group" aria-label="Select a bake">
              <button aria-pressed="true" aria-label="Chocolate chip"><span className="pastry chip"></span></button>
              <button aria-pressed="false" aria-label="Gochujang caramel"><span className="pastry caramel"></span></button>
              <button aria-pressed="false" aria-label="Llama sugar cookie"><span className="pastry llama"></span></button>
              <button aria-pressed="false" aria-label="Invisible apple cake"><span className="pastry apple"></span></button>
            </div>
          </div>
        </section>
        <section id="village">
          <div className="eyebrow">05 &nbsp; / &nbsp; Side projects</div>
          <h2><a href="/pacaverse/#village-world">Paca Village</a></h2>
          <p>Walk with Opaca and collect three snacks to earn a flower crown.</p>
          <div className="houses">
            <a href="https://cook.courtneyko.com/"><img loading="lazy" src="/portfolio/photos/pacachef-house.webp" alt="" /><span className="out">PacaChef</span></a>
            <a href="/paca-village/arcade/"><img loading="lazy" src="/portfolio/photos/arcade-house.webp" alt="" /><span className="out">The Arcade</span></a>
            <a href="https://travel.courtneyko.com/"><img loading="lazy" src="/portfolio/photos/panchita-airport.webp" alt="" /><span className="out">Panchita Airport</span></a>
          </div>
          <div id="visit">Pick a house to open its app.</div>
          <div className="garden-entry">
            <Opaca place="Paca Village" />
            <div className="village-links">
              <a className="outline out" href="/pacaverse/#village-world">Walk through the village</a>
              <PassportLink />
            </div>
          </div>
        </section>
        <article className="reverse" id="about">
          <div className="copy">
            <div className="eyebrow">06 &nbsp; / &nbsp; About me</div>
            <h2>A little about me</h2>
            <p>I’m the friend who gets the trip out of the group chat. I took that job a little too seriously and built a travel app called Pearle.</p>
            <p>Pearle took third place at my first hackathon in San Diego. Three months later, I was helping organize one.</p>
            <p>Today I’m COO of AI Valley. So far, 15,000+ builders have joined our community and we’ve hosted 70+ events, from founder brunches to a hackathon for animal rescues.</p>
            <div className="journal-link">
              <a className="link out" href="https://travel.courtneyko.com/" target="_blank">My travel journal</a>
              <Opaca place="About" />
            </div>
          </div>
          <div className="album"><img loading="lazy" src="/portfolio/photos/profile.webp" alt="Courtney Ko" /><img loading="lazy" src="/portfolio/photos/macchupicchu.webp" alt="Courtney at Machu Picchu" /><img loading="lazy" src="/portfolio/photos/seoul.webp" alt="Courtney by the water in Seoul" /></div>
        </article>
        <section id="contact" aria-labelledby="postcard-title">
          <button id="postman" data-open="trail" aria-labelledby="delivery-label" aria-haspopup="dialog">
            <img loading="lazy" width="1240" height="827" src="/portfolio/assets/special-delivery.webp"
              alt="Panchita carries a heart-sealed letter to a red mailbox by a San Francisco cable car." />
            <span><span id="delivery-label">Open your stamp book</span> <span aria-hidden="true">↗</span></span>
          </button>
          <aside className="note" aria-label="A postcard from Courtney">
            <svg className="postmark" viewBox="0 0 200 116" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <defs>
                <path id="postmark-arc" d="M109 58a38 38 0 0 1 76 0" />
              </defs>
              <path d="M3 43Q20 36 40 43T77 43T114 43M3 52Q20 45 40 52T77 52T114 52M3 61Q20 54 40 61T77 61T114 61M3 70Q20 63 40 70T77 70T114 70" />
              <circle cx="147" cy="58" r="49" /><circle cx="147" cy="58" r="32" />
              <g stroke="none" fill="currentColor" fontFamily="DM, sans-serif" fontSize="11" fontWeight="600" letterSpacing="1.1">
                <text><textPath href="#postmark-arc" startOffset="50%" textAnchor="middle">SAN FRANCISCO</textPath></text>
                <text x="147" y="101" textAnchor="middle">CA</text>
              </g>
              <path d="M122 65H172M135 71V45M159 71V45M123 61Q132 55 135 47Q147 73 159 47Q163 58 171 61M128 58V65M141 56V65M147 60V65M153 56V65M166 58V65M128 73Q132 70 138 73T148 73T158 73T168 73" />
              <path fill="currentColor" d="M147 48C130 35 146 33 147 41C148 33 164 35 147 48Z" />
            </svg>
            <span className="eyebrow">From San Francisco</span>
            <h2 id="postcard-title">Let’s keep <em>in touch.</em></h2>
            <p>I’m open to community and partnerships roles in AI. If you’re bringing builders together, I’d love to hear what you’re planning.</p>
            <img className="signature" src={wordmark} width="2930" height="746" alt="Courtney Ko" />
            <div className="reply-actions">
              <a className="primary out" href="mailto:courtneythko@gmail.com">Email me</a>
              <button className="link" data-open="letter">Write a postcard</button>
              <a className="link out" href="/Courtney_Ko_Resume_2026.pdf" target="_blank">Résumé</a>
            </div>
            <button className="address" id="copy-address" aria-label="Copy Courtney’s email address">
              <span className="email-text">courtneythko@gmail.com</span>
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="1.7" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v13h2"/></svg>
              <span role="status"></span>
            </button>
          </aside>
        </section>
      </main>
      <footer>
        <span>© Courtney Ko</span>
        <ul className="socials" aria-label="Social profiles">
          {socialProfiles.map(({ label, handle, href, Icon }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="me noopener noreferrer" title={label + ' · ' + handle}
                aria-label={label + ', ' + handle + ' (opens in a new tab)'}>
                <Icon size={21} />
              </a>
            </li>
          ))}
        </ul>
        <a href="#top">Back to top ↑</a>
      </footer>

      <dialog id="letter" aria-labelledby="letter-title">
        <button className="close" aria-label="Close postcard">×</button>
        <div className="eyebrow">Panchita’s post office</div>
        <h2 id="letter-title">A note to Courtney</h2>
        <div id="topics"><button>Partnership</button><button>Hackathon</button><button>Say hello</button></div>
        <textarea aria-label="Message draft" rows={5} id="draft" placeholder="Hi Courtney,"></textarea>
        <p>Open your draft in your email app, or copy it to send later.</p>
        <button className="primary" id="copy-note">Copy draft</button> <a className="link" id="email-note" href="mailto:courtneythko@gmail.com">Open in email</a>
        <small id="feedback" role="status"></small>
      </dialog>
      <dialog id="memory" aria-labelledby="memory-title">
        <button className="close" aria-label="Close photo album">×</button>
        <div className="eyebrow">Courtney’s album</div>
        <h2 id="memory-title"></h2>
        <img id="print" alt="" />
        <div className="stops"><button aria-label="Previous photo">←</button><span aria-live="polite"></span><button aria-label="Next photo">→</button></div>
      </dialog>
      <dialog id="trail" aria-labelledby="trail-title">
        <button className="close" aria-label="Close trail">×</button>
        <div className="eyebrow">San Francisco &nbsp; / &nbsp; Stamp book</div>
        <h2 id="trail-title">Panchita’s trail</h2>
        <p className="directions">Scroll to collect stamps, or pick a stop below. All six unlock a San Francisco postcard.</p>
        <div id="progress" aria-live="polite"></div>
        <PassportLink />
        <div id="souvenir" hidden>
          <img alt="A souvenir from San Francisco with Panchita and the six watercolor stamps" />
          <div className="card-actions">
            <label>Address it to <input id="guest" autoComplete="off" maxLength={24} placeholder="Name (optional)" /></label>
            <a className="primary" download="Panchita-in-San-Francisco.png">Save your postcard</a>
          </div>
        </div>
        <div id="collection" role="group" aria-label="Your stamps"></div>
        <div className="map">
          <div className="art"></div>
          <div className="pins"><button aria-label="AI Valley">1</button><button aria-label="NVIDIA">2</button><button aria-label="Pearle">3</button><button aria-label="Bakes by Paca">4</button><button aria-label="Paca Village">5</button><button aria-label="About Courtney">6</button></div>
        </div>
        <div className="stops"><button aria-label="Previous stop" id="prev">←</button>
          <div aria-live="polite"><div className="eyebrow" id="stopcount"></div><a id="destination" className="link"></a></div>
          <button aria-label="Next stop" id="next">→</button>
        </div>
        <p id="hint"></p>
      </dialog>
      <dialog id="events" aria-labelledby="events-title">
        <div className="story-bar">
          <div className="eyebrow">Favorite events &nbsp; / &nbsp; 2026</div>
          <button className="close" aria-label="Close events">×</button>
        </div>
        <h2 id="events-title">Inside AI Valley</h2>
        <details className="event-workflow">
          <summary>
            <strong>Tools I used</strong>
            <span>{eventTools.map(([tool]) => tool).join(' · ')}</span>
          </summary>
          <dl>
            {eventTools.map(([tool, use]) => (
              <div key={tool}><dt>{tool}</dt><dd>{use}</dd></div>
            ))}
          </dl>
        </details>
        {eventStories.map(event => {
          const { id, name, slug, poster, location, date, story, outcome, projects } = event;
          const href = 'https://www.aivalley.io/events/' + slug;
          return (
            <section key={slug} className="event-story">
              <img src={poster} alt="" width="480" height="480" loading="lazy" />
              <div className="event-heading">
                <div className="eyebrow">{location} &nbsp;·&nbsp; {date}</div>
                <h3>{name}</h3>
              </div>
              <p>{story} {outcome}</p>
              <div className="event-links">
                {'winner' in event && <a className="link out" href={winnerUrl(event)} target="_blank" rel="noopener noreferrer">See {event.winner.name}</a>}
                <a className="link out" href={href} target="_blank" rel="noopener" aria-label={name + ' event page'}>Event page</a>
                {id !== 'clinic' && <a className="link out" href={'/pacaverse/#museum/' + id + '/album'} aria-label={name + ' album'}>Event album</a>}
                {projects > 0 && <a className="link out" href={href + '/projects'} target="_blank" rel="noopener">See {projects} projects</a>}
              </div>
            </section>
          );
        })}
        <div className="event-links">
          <a className="link out" href="/pacaverse/#studio/valley/brief">Behind the scenes at AI Valley</a>
          <a className="link out" target="_blank" rel="noopener" href="https://aivalley.io/events">All AI Valley events</a>
        </div>
      </dialog>
      <dialog id="workflow" aria-labelledby="flow-title">
        <button className="close" aria-label="Close story">×</button>
        <div className="eyebrow">NVIDIA &nbsp; / &nbsp; Business analyst</div>
        <h2 id="flow-title">Automating NFR orders</h2>
        <p>I worked with sales, operations and systems teams to identify the steps we repeated on every NFR order. I automated those steps with a Python script I wrote using Claude Code first, then Codex.</p>
        <p>At least three teammates could use it to process NFR orders on their own. Each order took 30 minutes, saving an hour and a half.</p>
        <button id="calculate" className="link">Try the time calculator</button>
        <a className="link out" href="/pacaverse/#studio/nvidia/brief">Read the project brief</a>
      </dialog>
      <dialog id="planning" aria-labelledby="product-title">
        <div className="story-bar">
          <div className="eyebrow">Pearle &nbsp; / &nbsp; Mar–Sep 2025</div>
          <button className="close" aria-label="Close story">×</button>
        </div>
        <h2 id="product-title">From saved posts to a shared itinerary</h2>
        <p>When I interviewed travelers, I kept hearing about trips scattered across group chats and Instagram saves. Friends had already picked places they loved. They needed a way to turn those picks into a plan.</p>
        <img loading="lazy" src="/pearle-travel-assistant.png" alt="Pearle interface for adding destinations, dates, and preferences" />
        <h3>How a caption became a stop</h3>
        <p>I built the planner in Replit. Pearle picked out places and activities from social posts and used the Google Places API to add location details. A caption about a café in Seoul could become a stop friends could move or replace without changing the rest of the day.</p>
        <p>I shipped the first version in ten weeks and refined it with feedback from 25+ travelers. Pearle generated 3,900+ itineraries in private beta.</p>
        <button className="link" id="try-from-story">Try a sample itinerary</button>
        <a className="link out" href="/pacaverse/#studio/pearle/brief">Read the project brief</a>
      </dialog>
      <SiteAnalytics />
    </div>
  );
}
