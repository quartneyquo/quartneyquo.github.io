const events = {
  rl: {
    name: 'RL Christmas Party',
    slug: 'the-rl-christmas-party',
    partners: 'Inferact',
  },
  hackathon: {
    name: 'Build What You Love',
    slug: 'build-what-you-love-women-in-tech-hackathon',
    partners: 'Replit, Vercel, Daytona, MiniMax and BEM',
  },
  clinic: {
    name: 'Fix My Agent',
    slug: 'fix-my-agent-an-ai-agent-clinic',
    partners: 'PostHog, GMI Cloud, MCPJam, Arcade.dev and CodeRabbit',
  },
  dogathon: {
    name: 'Dogathon',
    slug: 'ai-valley-x-pet-zen-dog-a-thon',
    partners: 'Pet Zen, Arcade.dev, Morgan Stanley, Emergent and Copper’s Dream',
  },
  dumb: {
    name: 'The Dumb Hackathon',
    slug: 'the-dumb-hackathon',
    partners: 'ElevenLabs, Pebblebed, Morph, Toolhouse, Ministry of Programming, Vapi and A1Base',
  },
  boutique: {
    name: 'Build Boutique',
    slug: 'build-boutique-base44-nov-12',
    partners: 'Base44 and Runware',
  },
  berlin: {
    name: 'From Prompt to Premiere',
    slug: 'bay-meets-berlin-ai-builders-after-hours',
    partners: 'GMI Cloud, Tavily, radia and Female Founders Berlin',
  },
  forward: {
    name: 'Move It Forward',
    slug: 'move-it-forward-workato-ai-valley',
    partners: 'Workato',
  },
  stanford: {
    name: 'Inside IFM’s Foundation Model Stack',
    slug: 'inside-ifm-s-foundation-model-stack-stanford',
    partners: 'Stanford SESE',
  },
};

const marks: [string, string, (keyof typeof events)?][] = [
  ['inferact', 'Inferact', 'rl'],
  ['vercel', 'Vercel', 'hackathon'],
  ['replit', 'Replit', 'hackathon'],
  ['elevenlabs', 'ElevenLabs', 'dumb'],
  ['posthog', 'PostHog', 'clinic'],
  ['morgan-stanley', 'Morgan Stanley', 'dogathon'],
  ['gmi', 'GMI Cloud', 'clinic'],
  ['workato', 'Workato', 'forward'],
  ['tavily', 'Tavily', 'berlin'],
  ['arcade', 'Arcade.dev', 'dogathon'],
  ['convex', 'Convex'],
  ['emergent', 'Emergent', 'dogathon'],
];

const eventUrl = (slug: string) => 'https://www.aivalley.io/events/' + slug;

export default function PortfolioPartners() {
  return (
    <aside className="partners" aria-label="AI Valley event partners">
      <div className="eyebrow">Selected AI Valley partners</div>
      <div className="partner-logos">
        {marks.map(([file, brand, key]) => {
          const event = key && events[key];
          const label = event ? brand + ' · ' + event.name : brand;
          return (
            <a key={file} className="partner-event" aria-label={label} title={label}
              href={event ? eventUrl(event.slug) : 'https://www.convex.dev/'}
              target="_blank" rel="noopener">
              <img src={'/companies/' + file + '.svg'} alt={brand} loading="lazy" />
            </a>
          );
        })}
      </div>
      <details>
        <summary><span>Partners by event</span></summary>
        {Object.values(events).map(({ name, slug, partners }) => (
          <a className="partner-story" key={slug} href={eventUrl(slug)} target="_blank" rel="noopener">
            <strong>{name}</strong>
            <span>{partners}</span>
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </details>
    </aside>
  );
}
