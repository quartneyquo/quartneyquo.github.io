import { eventTools, programs, projectCount, winnerUrl } from '../../public/pacaverse/studio-events.js';

export { eventTools, programs, projectCount, winnerUrl };

// Keep the homepage, partner links and the Studio on the same six events.
export const eventPages = {
  berlin: [programs.berlin.name, programs.berlin.slug],
  dogathon: [programs.dogs.name, programs.dogs.slug],
  clinic: [programs.clinic.name, programs.clinic.slug],
  hackathon: [programs.love.name, programs.love.slug],
  rl: ['RL Christmas Party', 'the-rl-christmas-party'],
  dumb: ['The Dumb Hackathon', 'the-dumb-hackathon'],
  forward: ['Move It Forward', 'move-it-forward-workato-ai-valley'],
} as const;

export const eventStories = Object.entries(programs).map(([id, story]) => ({ id, ...story }));
