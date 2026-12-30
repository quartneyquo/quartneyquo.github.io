// The Studio, portfolio and Now page describe the same event workflow.
export const eventTools=[
  ['Codex','I researched sponsors and built invite lists for Luma. For Fix My Agent, I cross-checked past registrations and attendance to find people building agents.'],
  ['AI Valley platform','I published event pages, managed hackathon submissions and shared photo albums.'],
  ['Luma','I sent invitations, managed RSVPs and tracked attendance.'],
  ['Canva','I designed event graphics, sponsorship decks, presentation slides and recaps.']
]

// Counts refer to unique published projects in each event's gallery. A team's
// technology list and a competition track entry are different measures.
export const programs={
  clinic:{
    name:'Fix My Agent', location:'San Francisco', date:'Sep 29', projects:0,
    slug:'fix-my-agent-an-ai-agent-clinic',
    poster:'/portfolio/photos/event-clinic.jpg',
    photo:'../portfolio/photos/event-clinic.jpg', alt:'Invitation to Fix My Agent with PostHog and GMI Cloud.',
    highlight:'I demoed Doctor Hog as a GMI Cloud Ambassador',
    story:'I co-hosted an agent clinic with PostHog and GMI Cloud. As a GMI Cloud Ambassador, I demoed Doctor Hog live. I walked developers through choosing an image model, checking the cost and generating an image with GMI Cloud MCP.',
    outcome:'We asked each builder to bring one failure they’d seen in production. At clinic stations, they worked with engineers to diagnose it and pick one fix to test next.'
  },
  brunch:{
    name:'Female Founder Brunch', location:'San Francisco', date:'Apr 12', projects:0,
    slug:'female-founder-brunch',
    poster:'/pacaverse/assets/mu-brunch.jpg',
    photo:'assets/album/brunch-10.jpg', alt:'Founders in conversation at the brunch table.',
    highlight:'a16z Speedrun and YC founders · Forbes 30 Under 30',
    story:'I partnered with The Tech Bros to bring founders from a16z Speedrun and Y Combinator, Forbes 30 Under 30 honorees and early-stage investors together for brunch.',
    outcome:'After Build What You Love, I wanted founders to have time for candid questions about fundraising. We kept brunch to one table with 25 seats and talked about what investors look for between seed and Series A.'
  },
  berlin:{
    name:'From Prompt to Premiere', location:'Berlin', date:'Oct 20', projects:0,
    slug:'bay-meets-berlin-ai-builders-after-hours',
    poster:'/portfolio/photos/event-berlin.jpg',
    photo:'assets/album/berlin-09.jpg', alt:'A presenter opening the screening in Berlin.',
    highlight:'I produced a film night in Berlin during NVIDIA GTC',
    story:'I independently produced AI Valley’s film night in Berlin during NVIDIA GTC. I secured sponsors, booked the venue, promoted the event and planned a closing screening for films that didn’t exist yet.',
    outcome:'After a showcase by AI Filmmakers Berlin and a demo of GMI Cloud MCP and Tavily, I gave the audience 40 minutes to make short films. We ended the night by screening their work.'
  },
  dogs:{
    name:'Dogathon', location:'San Francisco', date:'Aug 22', projects:30,
    slug:'ai-valley-x-pet-zen-dog-a-thon',
    poster:'/portfolio/photos/event-dogathon.jpg',
    photo:'assets/album/dogs-370.jpg', alt:'Two rescue dogs meeting nose to nose at Dogathon.',
    highlight:'200 builders · 30 projects for animal rescues',
    story:'I co-hosted Dogathon with Pet Zen and worked with Copper’s Dream to bring adoptable dogs on site. We started the day with the dogs so 200 builders could learn what rescue volunteers needed before they wrote any code.',
    outcome:'Eight of the 30 projects listed Arcade. The winner, PetPilot, used it to route a volunteer’s observation, like a dog skipping meals, to the right shelter team in Slack.',
    winner:{name:'PetPilot',id:'b519dd34-825b-4ccc-9534-818297896153'}
  },
  commerce:{
    name:'AI Commerce Gallery', location:'San Francisco', date:'Oct 3', projects:48,
    slug:'the-ai-commerce-gallery-hackathon-walt-disney-family-museum',
    poster:'/pacaverse/assets/mu-commerce.jpg',
    photo:'assets/album/commerce-199.jpg', alt:'Teams working in the exhibition hall at The Walt Disney Family Museum.',
    highlight:'38 of 48 projects entered ZooWork’s track',
    story:'I co-hosted AI Commerce Gallery with ZooWork at The Walt Disney Family Museum. One challenge was how to help a local shop tell a shopper’s AI agent what was in stock without typing up a catalog.',
    outcome:'38 of 48 projects entered ZooWork’s track. Shelfie won first place and both the ZooWork and BAND awards. A shopkeeper films a shelf and the store’s agent can answer questions about the products in the video.',
    winner:{name:'Shelfie',id:'7305c691-71f6-4a7f-885b-440898355544'}
  },
  love:{
    name:'Build What You Love', location:'San Francisco & online', date:'Feb 14', projects:49,
    slug:'build-what-you-love-women-in-tech-hackathon',
    poster:'/portfolio/photos/event-wit.jpg',
    photo:'assets/album/love-09.jpg', alt:'Teams working together at Build What You Love.',
    highlight:'500+ registrations · 19 projects listed Replit',
    story:'I designed a hybrid hackathon for women and nonbinary builders with support from Replit and Vercel. I made workshops optional and lined up mentors so first-timers had help and experienced teams could start building right away.',
    outcome:'We had 500+ registrations and 150+ participants. 19 of 49 projects named Replit. The winner, Equilibrium AI, paired it with BEM to estimate carbon emissions from purchase orders and shipping labels.',
    winner:{name:'Equilibrium AI',id:'12edb0c5-271a-4b06-b617-85ab186ec077'}
  }
}

export const projectCount=Object.values(programs).reduce((sum,event)=>sum+event.projects,0)

export function winnerUrl(event){
  return 'https://www.aivalley.io/events/'+event.slug+'/projects/'+event.winner.id
}
