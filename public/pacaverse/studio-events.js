// Shared by the portfolio and the Studio. Project counts are published
// gallery entries for these three hackathons, not participants or RSVPs.
export const programs={
  berlin:{
    name:'From Prompt to Premiere', location:'Berlin', date:'Oct 20', projects:0,
    slug:'bay-meets-berlin-ai-builders-after-hours',
    poster:'/portfolio/photos/event-berlin.jpg',
    photo:'assets/album/berlin-09.jpg', alt:'A presenter opening the screening in Berlin.',
    highlight:'Berlin · I produced a film night for 34 guests',
    story:'I independently produced AI Valley’s film night in Berlin during NVIDIA GTC. I secured sponsors, promoted the event, arranged the venue and ran the program for 34 guests.',
    outcome:'AI Filmmakers Berlin opened the night. After a GMI Cloud and Tavily demo, I gave the audience 40 minutes to make their own shorts. Their films closed the screening.'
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
  clinic:{
    name:'Fix My Agent', location:'San Francisco', date:'Sep 29', projects:0,
    slug:'fix-my-agent-an-ai-agent-clinic',
    poster:'/portfolio/photos/event-clinic.jpg',
    photo:'../portfolio/photos/event-clinic.jpg', alt:'Invitation to Fix My Agent with PostHog and GMI Cloud.',
    highlight:'PostHog & GMI Cloud · A live debugging clinic',
    story:'I ran a clinic with PostHog and GMI Cloud for developers whose AI agents worked in a demo but failed in production. I asked each person to bring one failure they could describe.',
    outcome:'We set up stations where participants could work through a specific failure with an engineer, decide what to test next and share fixes with the room.'
  },
  love:{
    name:'Build What You Love', location:'San Francisco & online', date:'Feb 14', projects:49,
    slug:'build-what-you-love-women-in-tech-hackathon',
    poster:'/portfolio/photos/event-wit.jpg',
    photo:'assets/album/love-09.jpg', alt:'Teams working together at Build What You Love.',
    highlight:'500+ registrations · 19 projects listed Replit',
    story:'I designed a hybrid hackathon for women and nonbinary builders with support from Replit and Vercel. I made workshops optional and lined up mentors so first-timers had help and experienced teams could start right away.',
    outcome:'We had 500+ registrations and 150+ participants. 19 of 49 projects named Replit. The winner, Equilibrium AI, paired it with BEM to estimate carbon emissions from purchase orders and shipping labels.'
  },
  brunch:{
    name:'Female Founder Brunch', location:'San Francisco', date:'Apr 12', projects:0,
    slug:'female-founder-brunch',
    poster:'/pacaverse/assets/mu-brunch.jpg',
    photo:'assets/album/brunch-10.jpg', alt:'Founders in conversation at the brunch table.',
    highlight:'25 seats · Founders and early-stage investors',
    story:'After Build What You Love, I teamed up with The Tech Bros to bring women founders and early-stage investors together for a more personal conversation about fundraising.',
    outcome:'We capped brunch at 25 seats around one table. Founders could ask investors directly about the jump from a seed round to Series A.'
  }
}

export const projectCount=Object.values(programs).reduce((sum,event)=>sum+event.projects,0)
