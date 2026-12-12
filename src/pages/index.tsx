import Head from 'next/head';
import { useEffect } from 'react';
import SiteAnalytics from '@/components/SiteAnalytics';
import { portfolioLinkAction } from '@/components/portfolioAnalytics';

const title = 'Courtney Ko | AI Partnerships & Community';
// Keep the exported page and its navigation assets on the same release.
const assetVersion = process.env.NEXT_PUBLIC_PORTFOLIO_VERSION;
function portfolioAsset(file: string) {
  return '/portfolio/' + file + (assetVersion ? '?v=' + assetVersion : '');
}
const description = 'Courtney Ko leads AI Valley’s community and partnerships in San Francisco. Explore her events, work at NVIDIA, travel startup Pearle, and bake shop.';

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
        <meta name="theme-color" content="#fcf5ee" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://courtneyko.com/" />
        <link rel="icon" href="/favicon2.png" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://courtneyko.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://courtneyko.com/courtney-opaca-thumbnail.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preload" as="image" href="/portfolio/assets/courtney-lettering.svg" />
        <link rel="preload" as="image" href="/portfolio/assets/san-francisco.webp" />
        <link rel="preload" as="image" href="/portfolio/assets/panchita.webp" />
        <link rel="preload" as="image" href="/portfolio/assets/gallop.webp" />
        {['style', 'journey', 'watercolor', 'finish', 'panchita'].map(name => (
          <link key={name} rel="stylesheet" href={portfolioAsset(name + '.css')} />
        ))}
      </Head>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="brand" href="#top" aria-label="Courtney Ko, back to top"><img src="/portfolio/assets/courtney-lettering.svg" width="1400" height="300" alt="Courtney Ko" /></a>
        <button id="toggle" aria-expanded="false" aria-controls="nav">Menu</button>
        <nav id="nav" aria-label="Main">
          <a href="#work">Work</a><a href="#about">About</a><a className="bakes-link" href="#bakes">Bakes by Paca</a>
          <a href="/Courtney_Ko_Resume.pdf" target="_blank" className="out">Résumé</a>
          <a href="#contact" className="primary">Contact</a>
        </nav>
      </header>
      <main id="main">
        <section className="hero">
          <div>
            <div className="eyebrow">San Francisco, California</div>
            <h1>I bring AI builders<br />and partners<br /><em>together.</em></h1>
            <p>I lead community and partnerships at AI Valley. We’ve connected <b>15,000+ builders</b> through <b>70+ events.</b></p>
            <a className="link" href="#work">See my work <span aria-hidden="true">↓</span></a> <a className="hero-about" href="#about">About me</a>
          </div>
          <div className="scene">
            <div className="art" role="img" aria-label="Panchita, a cream alpaca with a sage scarf and a satchel, by a poppy-lined path overlooking the Painted Ladies and Golden Gate Bridge"></div>
            <button className="guide" data-open="trail" aria-label="Follow Panchita on the trail"></button>
            <a className="place hall" href="#ai-valley" aria-label="Explore AI Valley"><span>AI Valley</span></a>
            <a className="place shop" href="#bakes" aria-label="Explore Bakes by Paca"><span>Bakes by Paca</span></a>
            <a className="place shore" href="#pearle" aria-label="Explore Pearle"><span>Pearle</span></a>
            <div className="motion-buttons">
              <button className="outline" data-open="trail">Explore with Panchita</button>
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
            <a href="#ai-valley">AI Valley</a><a href="#nvidia">NVIDIA</a><a href="#pearle">Pearle</a><a href="#bakes" aria-label="Bakes by Paca">Bakes</a><a href="#village">Village</a><a href="#about">About</a><a href="#contact">Contact</a>
            <button id="hiker" aria-label="Panchita. Drag along the trail, use arrow keys, or press to open the map." aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown" title="Drag me or tap for the map"></button>
          </div>
          <button id="book" data-open="trail" aria-label="Open trail map and stamp book">
            <svg viewBox="0 0 50 50" aria-hidden="true"><rect x="8" y="4" width="34" height="43" rx="4" fill="#793749"/><path stroke="#ffe6ab" d="M14 5V46M20 37H36M20 40H31"/><g fill="none" stroke="#ffe6ab" strokeWidth="1.4"><circle cx="28" cy="22" r="10"/><ellipse cx="28" cy="22" rx="4" ry="10"/><path d="M18 22H38M20 17H36M20 27H36"/></g></svg>
            <span>Stamps</span> <b id="score" aria-live="polite">0/6</b>
          </button>
        </div>
        <button id="stamp-note" hidden></button>
        <section id="work" aria-label="Selected work">
          <article id="ai-valley">
            <div className="gallery">
              <img id="event" src="/aivalley-founder-talk.jpg" alt="Courtney speaking at Build What You Love in San Francisco" />
              <button id="photo-next" aria-label="Show next event photo"><span>Build What You Love</span></button>
              <div className="controls">
                <button aria-label="Previous event photo" data-step="-1">←</button>
                <small aria-live="polite" id="count">1 / 5</small>
                <button aria-label="Next event photo" data-step="1">→</button>
              </div>
            </div>
            <div className="copy">
              <div className="eyebrow">01 &nbsp; / &nbsp; Community &amp; partnerships</div>
              <h2>AI Valley</h2>
              <p>As COO, I bring partners into the room with engineers and founders. I design the workshops, coordinate sponsors, and run the events.</p>
              <div className="stats"><div><strong>500+</strong>registrations for Build What You Love</div></div>
              <button className="link out" data-open="hackathon">Inside the hackathon</button>
            </div>
          </article>
          <div className="partners">
            <div className="eyebrow">Event partners</div>
            <img src="/companies/gmi.svg" alt="GMI Cloud" /><img src="/companies/workato.svg" alt="Workato" /><img src="/companies/tavily.svg" alt="Tavily" /><img src="/companies/arcade.svg" alt="Arcade.dev" /><img src="/companies/convex.svg" alt="Convex" /><img src="/companies/emergent.svg" alt="Emergent" />
          </div>
          <article id="nvidia" className="reverse">
            <div className="copy">
              <div className="eyebrow">02 &nbsp; / &nbsp; Automation &amp; systems</div>
              <h2>NVIDIA</h2>
              <p>A recurring request took two hours and a specialist. I built a Python tool that let teammates handle it themselves in 30 minutes.</p>
              <div className="stats"><div><strong>2h → 30m</strong>75% less time per request</div></div>
              <button className="link out" data-open="workflow">See the workflow</button>
            </div>
            <div className="comparison">
              <div className="chart">
                <div className="eyebrow">Time saved per batch</div>
                <div className="labels">Manual process <b id="manual">20 hours</b></div><div className="bar"></div>
                <div className="labels">Self-service <b id="automatic">5 hours</b></div><div className="bar fast"></div>
                <label htmlFor="requests"><span id="saved">15 hours saved</span> across <span id="total">10 requests</span></label>
                <input type="range" id="requests" defaultValue="10" min="1" max="40" />
              </div>
            </div>
          </article>
          <article id="pearle">
            <div className="pearle-stage">
            <div className="product"><img loading="lazy" src="/pearle-travel-assistant.png" alt="Pearle’s AI group travel assistant with a trip planning chat" /><img loading="lazy" src="/pearle.jpeg" alt="Generated itinerary on mobile" /><button id="try-trip" className="primary">Plan a sample day</button></div>
            <div id="sample" hidden>
              <button id="back-product" className="link">Screenshots</button>
              <div className="eyebrow">Sample itinerary</div>
              <h3>One day in <select aria-label="Choose your city" id="city"><option>Seoul</option><option>San Francisco</option></select></h3>
              <div id="themes" aria-label="Trip style" role="group"><button>Food</button><button>Art</button><button>Outdoors</button></div>
              <ol id="plan" aria-live="polite"></ol>
              <button id="swap" className="link">Swap the afternoon</button>
            </div></div>
            <div className="copy">
              <div className="eyebrow">03 &nbsp; / &nbsp; Founder &amp; product lead</div>
              <h2>Pearle</h2>
              <p>I founded Pearle to turn a group chat full of links, screenshots, and travel ideas into an AI itinerary everyone could edit.</p>
              <div className="stats"><div><strong>10 weeks</strong>to launch the MVP</div><div><strong>3.9K+</strong>itineraries generated</div></div>
              <button className="link out" data-open="planning">Explore the product</button>
            </div>
          </article>
        </section>
        <section id="bakes" aria-labelledby="bake-heading">
          <div className="bakery-story">
            <div className="eyebrow">04 &nbsp; / &nbsp; My little bake shop</div>
            <h2 id="bake-heading">Bakes <em>by Paca</em></h2>
            <p>I grew up watching Food Network. Now I bake to order, from llama-shaped sugar cookies to cakes layered with paper-thin apple slices.</p>
            <p>My pick? <button id="favorite">Gochujang caramel.</button> A little heat goes a long way.</p>
            <a className="primary" href="https://bakes.courtneyko.com/" target="_blank" rel="noopener">Visit Bakes by Paca</a>
            <a className="link" href="https://bakes.courtneyko.com/#order" target="_blank" rel="noopener">Request a quote</a>
          </div>
          <div className="counter">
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
          <h2>Paca Village</h2>
          <p>A kitchen, a game room, and an airport for my side projects.</p>
          <div className="houses">
            <a href="https://cook.courtneyko.com/" target="_blank"><img loading="lazy" src="/pacachef-house.png" alt="" /><span className="out">PacaChef</span></a>
            <a href="/paca-village/arcade/" target="_blank"><img loading="lazy" src="/arcade/arcade-house.png" alt="" /><span className="out">The Arcade</span></a>
            <a href="https://travel.courtneyko.com/" target="_blank"><img loading="lazy" src="/panchita-airport.png" alt="" /><span className="out">Panchita Airport</span></a>
          </div>
          <div id="visit" aria-live="polite"><span>Tap a building to take Panchita inside.</span> <a hidden target="_blank" rel="noopener" className="link"></a></div>
          <a className="outline out" href="/paca-village/" target="_blank">Visit the whole village</a>
        </section>
        <article className="reverse" id="about">
          <div className="copy">
            <div className="eyebrow">About Courtney</div>
            <h2>Hi, I’m Courtney.</h2>
            <p>I studied cognitive science at UC San Diego and earned my master’s in psychology at San Francisco State. I’m fascinated by what makes people try something new, especially when they’re doing it together.</p>
            <p>That curiosity follows me from the tools I built at NVIDIA to the hackathons I run in San Francisco. When I travel, I love exploring neighborhood bakeries. Panchita, my little alpaca, keeps the maps.</p>
            <a className="link out" href="https://travel.courtneyko.com/" target="_blank">My travel journal</a>
          </div>
          <div className="album"><img loading="lazy" src="/profile.jpeg" alt="Courtney Ko" /><img loading="lazy" src="/macchupicchu.jpeg" alt="Courtney at Machu Picchu" /><img loading="lazy" src="/seoul.jpeg" alt="Courtney by the water in Seoul" /></div>
        </article>
        <section id="contact">
          <button id="postman" data-open="trail" aria-label="View your Panchita stamps"><span className="panchita"></span></button>
          <h2>Let’s build something <em>together.</em></h2>
          <p>I’m open to AI community and partnerships roles. Have a team, a workshop, or a hackathon in mind?</p>
          <div><a className="primary out" href="mailto:courtneythko@gmail.com">Email Courtney</a>
          <a className="link out" href="https://www.linkedin.com/in/courtney-ko-720b63103/" target="_blank" rel="noopener">LinkedIn</a>
          <button className="link" data-open="letter">Write a postcard</button>
          <a className="link out" href="/Courtney_Ko_Resume.pdf" target="_blank">Résumé</a></div>
        </section>
      </main>
      <footer><span>© Courtney Ko</span><a href="#top">Back to top ↑</a></footer>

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
        <div className="eyebrow">San Francisco &nbsp; / &nbsp; Explore</div>
        <h2 id="trail-title">Explore with Panchita</h2>
        <p className="directions">Scroll through each stop to collect its stamp. Visit all six to unlock a San Francisco postcard.</p>
        <div id="progress"></div>
        <div className="map">
          <div className="art"></div>
          <div className="pins"><button aria-label="AI Valley">1</button><button aria-label="NVIDIA">2</button><button aria-label="Pearle">3</button><button aria-label="Bakes by Paca">4</button><button aria-label="Paca Village">5</button><button aria-label="About Courtney">6</button></div>
        </div>
        <div className="stops"><button aria-label="Previous stop" id="prev">←</button>
          <div aria-live="polite"><div className="eyebrow" id="stopcount"></div><a id="destination" className="link"></a></div>
          <button aria-label="Next stop" id="next">→</button>
        </div>
        <p id="hint"></p>
        <div id="souvenir" hidden>
          <img alt="A souvenir from San Francisco with Panchita and the six watercolor stamps" />
          <a className="primary" download="Panchita-in-San-Francisco.png">Save your postcard</a>
        </div>
      </dialog>
      <dialog id="hackathon" aria-labelledby="hack-title">
        <button className="close" aria-label="Close story">×</button>
        <div className="eyebrow">AI Valley &nbsp; / &nbsp; February 14, 2026</div>
        <h2 id="hack-title">Build What You Love</h2>
        <p>More than 500 people registered for our hybrid AI hackathon for women and nonbinary builders. Participants could join us in San Francisco or build alongside us online.</p>
        <img loading="lazy" src="/aivalley-founder-talk.jpg" alt="Courtney speaking at Build What You Love" />
        <h3>What I owned</h3>
        <p>I designed the program and coordinated sponsors and organizers. The challenge was giving first-time builders a way to get started while leaving experienced teams enough time to prototype.</p>
        <h3>From workshop to demo</h3><p>Teams could try tools in a workshop, get help from mentors, then demo a prototype to founders and engineers. Replit, Vercel, Daytona, MiniMax, and BEM supported the event.</p>
        <a className="link out" target="_blank" href="https://www.aivalley.io/events/build-what-you-love-women-in-tech-hackathon">Read the original event brief</a>
        <p><a className="link out" target="_blank" href="https://aivalley.io/events">More AI Valley events</a></p>
      </dialog>
      <dialog id="workflow" aria-labelledby="flow-title">
        <button className="close" aria-label="Close story">×</button>
        <div className="eyebrow">NVIDIA &nbsp; / &nbsp; Business analyst</div>
        <h2 id="flow-title">From two hours to 30 minutes</h2>
        <p>People knew what they needed, but only a few knew how to translate a request into the fields our systems expected. I mapped those decisions with the team.</p>
        <h3>01 &nbsp; Collect the request</h3><p>I built a self-service interface so teammates could provide the information needed to start a request.</p>
        <h3>02 &nbsp; Structure the data</h3><p>Python automation turned unstructured request details into consistent inputs for the next step.</p>
        <h3>03 &nbsp; Review the result</h3><p>AI summaries gave reviewers a short brief alongside the structured fields. At least three teammates could handle the workflow independently. Each request saved 90 minutes.</p>
      </dialog>
      <dialog id="planning" aria-labelledby="product-title">
        <button className="close" aria-label="Close story">×</button>
        <div className="eyebrow">Pearle &nbsp; / &nbsp; Private beta</div>
        <h2 id="product-title">One trip, many opinions</h2>
        <p>A trip starts in a group chat. Someone sends a restaurant, someone else saves a video, and a week later nobody remembers where the ideas went.</p>
        <img loading="lazy" src="/pearle-travel-assistant.png" alt="Pearle interface for adding destinations, dates, and preferences" />
        <h3>What made the first release</h3>
        <p>I interviewed travelers about how they collect ideas and decide what makes the cut. I focused the first release on a shared itinerary. An AI model proposed a plan, and anyone in the group could change it.</p>
        <p>I shipped the first version in ten weeks. Feedback from 25+ beta users helped me refine the suggestions and the way groups edited them.</p><button className="link" id="try-from-story">Try a sample itinerary</button>
      </dialog>
      <SiteAnalytics />
    </div>
  );
}
