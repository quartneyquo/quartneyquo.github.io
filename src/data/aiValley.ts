export const eventPages = {
  berlin: ['From Prompt to Premiere', 'bay-meets-berlin-ai-builders-after-hours'],
  dogathon: ['Dogathon', 'ai-valley-x-pet-zen-dog-a-thon'],
  clinic: ['Fix My Agent', 'fix-my-agent-an-ai-agent-clinic'],
  hackathon: ['Build What You Love', 'build-what-you-love-women-in-tech-hackathon'],
  rl: ['RL Christmas Party', 'the-rl-christmas-party'],
  dumb: ['The Dumb Hackathon', 'the-dumb-hackathon'],
  forward: ['Move It Forward', 'move-it-forward-workato-ai-valley'],
} as const;

export const eventStories = [
  {
    page: eventPages.berlin,
    poster: '/portfolio/photos/event-berlin.jpg',
    location: 'Berlin',
    date: 'Oct 20',
    story: 'I hosted an independent film night during NVIDIA GTC. After a screening with AI Filmmakers Berlin and a demo with GMI Cloud and Tavily, we gave the audience 40 minutes to make videos. They got the last screening of the night.',
  },
  {
    page: eventPages.dogathon,
    poster: '/portfolio/photos/event-dogathon.jpg',
    location: 'San Francisco',
    date: 'Aug 22',
    story: 'I teamed up with Pet Zen and Copper’s Dream so builders could meet the rescue dogs before writing any code. One team built Pawcast, which turns volunteers’ notes into monthly updates for each animal’s sponsors.',
    projects: 30,
  },
  {
    page: eventPages.clinic,
    poster: '/portfolio/photos/event-clinic.jpg',
    location: 'San Francisco',
    date: 'Sep 29',
    story: 'I ran a debugging clinic with PostHog and GMI Cloud. Developers brought AI agents that worked in demos but broke in production. We set up stations where they could troubleshoot a specific failure with an engineer and plan their next test.',
  },
  {
    page: eventPages.hackathon,
    poster: '/portfolio/photos/event-wit.jpg',
    location: 'San Francisco & online',
    date: 'Feb 14',
    story: 'I designed a hybrid hackathon for women and nonbinary builders with support from Replit and Vercel. First-timers could start with a mentor or a workshop while experienced teams dove into their projects. We had 500+ registrations and 150+ participants.',
    projects: 49,
  },
];
