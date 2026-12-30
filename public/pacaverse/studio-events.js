// The Studio, portfolio and Now page describe the same event workflow.
export const eventTools=[
  ['Codex','I researched sponsors and prepared invite lists for Luma. For Fix My Agent, I cross-checked past registrations and attendance to find developers working on agents.'],
  ['AI Valley platform','I published event pages, managed hackathon submissions and shared photo albums.'],
  ['Luma','I sent invitations, managed RSVPs and tracked attendance.'],
  ['Canva','I designed event graphics, sponsorship decks, presentation slides and recaps.']
]

// Project counts are published gallery entries for these three hackathons.
export const programs={
  clinic:{
    name:'Fix My Agent', location:'San Francisco', date:'Sep 29', projects:0,
    slug:'fix-my-agent-an-ai-agent-clinic',
    poster:'/portfolio/photos/event-clinic.jpg',
    photo:'../portfolio/photos/event-clinic.jpg', alt:'Invitation to Fix My Agent with PostHog and GMI Cloud.',
    highlight:'I demoed Doctor Hog as a GMI Cloud Ambassador',
    story:'As a GMI Cloud Ambassador, I gave a live demo of Doctor Hog. I showed developers how I used GMI Cloud MCP to find an image model, estimate the cost and generate an image from a prompt.',
    outcome:'I co-hosted the clinic with PostHog and GMI Cloud. Builders brought agents that worked in a demo but failed in production. We worked through those failures with engineers and picked the next fix to test.'
  },
  brunch:{
    name:'Female Founder Brunch', location:'San Francisco', date:'Apr 12', projects:0,
    slug:'female-founder-brunch',
    poster:'/pacaverse/assets/mu-brunch.jpg',
    photo:'assets/album/brunch-10.jpg', alt:'Founders in conversation at the brunch table.',
    highlight:'a16z Speedrun and YC founders · Forbes 30 Under 30',
    story:'I partnered with The Tech Bros to bring founders from a16z Speedrun and Y Combinator, Forbes 30 Under 30 honorees and early-stage investors to one table.',
    outcome:'After Build What You Love, I wanted founders to have time to ask investors candid questions. We kept brunch to 25 seats and talked about what investors look for between a seed round and Series A.'
  },
  berlin:{
    name:'From Prompt to Premiere', location:'Berlin', date:'Oct 20', projects:0,
    slug:'bay-meets-berlin-ai-builders-after-hours',
    poster:'/portfolio/photos/event-berlin.jpg',
    photo:'assets/album/berlin-09.jpg', alt:'A presenter opening the screening in Berlin.',
    highlight:'Berlin · A 40-minute film challenge during NVIDIA GTC',
    story:'I independently produced AI Valley’s film night in Berlin during NVIDIA GTC. I secured sponsors, booked the venue, promoted the event and ran the screening.',
    outcome:'AI Filmmakers Berlin opened with a showcase. After a demo of GMI Cloud MCP and Tavily, I gave the audience 40 minutes to make their own short films. We closed the night by screening their work.'
  },
  dogs:{
    name:'Dogathon', location:'San Francisco', date:'Aug 22', projects:30,
    slug:'ai-valley-x-pet-zen-dog-a-thon',
    poster:'/portfolio/photos/event-dogathon.jpg',
    photo:'assets/album/dogs-370.jpg', alt:'Two rescue dogs meeting nose to nose at Dogathon.',
    highlight:'200 builders · 30 projects for animal rescues',
    story:'I co-hosted Dogathon with Pet Zen and worked with Copper’s Dream to bring adoptable dogs on site. I wanted the 200 builders to meet the dogs and learn what rescue volunteers needed before they started coding.',
    outcome:'Teams submitted 30 projects. The winner, PetPilot, used Arcade to route a volunteer’s concern to the right shelter team in Slack.'
  },
  commerce:{
    name:'AI Commerce Gallery', location:'San Francisco', date:'Oct 3', projects:48,
    slug:'the-ai-commerce-gallery-hackathon-walt-disney-family-museum',
    poster:'/pacaverse/assets/mu-commerce.jpg',
    photo:'assets/album/commerce-199.jpg', alt:'Teams working in the exhibition hall at The Walt Disney Family Museum.',
    highlight:'48 projects · One winner across two partner tracks',
    story:'I co-hosted a hackathon with ZooWork at The Walt Disney Family Museum. We asked how a local shop could make its inventory visible to AI shoppers. Teams built in the gallery and pitched in the theater.',
    outcome:'Of 48 projects, Shelfie won first place and both the ZooWork and BAND awards. It turned a shelf video into a catalog that a shopper’s AI agent could search.'
  },
  love:{
    name:'Build What You Love', location:'San Francisco & online', date:'Feb 14', projects:49,
    slug:'build-what-you-love-women-in-tech-hackathon',
    poster:'/portfolio/photos/event-wit.jpg',
    photo:'assets/album/love-09.jpg', alt:'Teams working together at Build What You Love.',
    highlight:'500+ registrations · 19 projects listed Replit',
    story:'I designed a hybrid hackathon for women and nonbinary builders with support from Replit and Vercel. I made workshops optional and lined up mentors so first-timers had help and experienced teams could start right away.',
    outcome:'We had 500+ registrations and 150+ participants. 19 of 49 projects named Replit. The winner, Equilibrium AI, paired it with BEM to estimate carbon emissions from purchase orders and shipping labels.'
  }
}

export const projectCount=Object.values(programs).reduce((sum,event)=>sum+event.projects,0)
