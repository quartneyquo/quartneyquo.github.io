import { useState, type CSSProperties } from 'react';

const events = {
  rl: ['RL Christmas Party', 'the-rl-christmas-party'],
  hackathon: ['Build What You Love', 'build-what-you-love-women-in-tech-hackathon'],
  clinic: ['Fix My Agent', 'fix-my-agent-an-ai-agent-clinic'],
  dogathon: ['Dogathon', 'ai-valley-x-pet-zen-dog-a-thon'],
  dumb: ['The Dumb Hackathon', 'the-dumb-hackathon'],
  berlin: ['From Prompt to Premiere', 'bay-meets-berlin-ai-builders-after-hours'],
  forward: ['Move It Forward', 'move-it-forward-workato-ai-valley'],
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

export default function PortfolioPartners() {
  const [paused, setPaused] = useState(false);
  const action = paused ? 'Play partner logos' : 'Pause partner logos';

  return (
    <aside className="partners" aria-label="AI Valley event partners">
      <div className="eyebrow">
        Selected AI Valley partners
        <button className="partner-motion" aria-label={action} title={action}
          aria-controls="partner-logos" onClick={() => setPaused(!paused)}>
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? 'M4 2L14 8L4 14Z' : 'M4 2H7V14H4ZM10 2H13V14H10Z'} />
          </svg>
        </button>
      </div>
      <div className="partner-logos" id="partner-logos" data-paused={paused}
        style={{ '--count': marks.length } as CSSProperties}
        onFocus={({ target }) => {
          if (target.matches(':focus-visible')) {
            target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
          }
        }}>
        {marks.map(([file, brand, key], index) => {
          const event = key && events[key];
          const label = event ? brand + ' · ' + event[0] : brand;
          return (
            <a key={file} className="partner-event" aria-label={label} title={label}
              style={{ '--index': index } as CSSProperties}
              href={event ? 'https://www.aivalley.io/events/' + event[1] : 'https://www.convex.dev/'}
              target="_blank" rel="noopener">
              <img src={'/companies/' + file + '.svg'} alt={brand} />
            </a>
          );
        })}
      </div>
    </aside>
  );
}
