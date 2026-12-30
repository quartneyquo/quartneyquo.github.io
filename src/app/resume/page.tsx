'use client';

import { useState } from 'react';
import { Plane, ArrowLeft, ArrowUpRight, ChevronDown, Download } from 'lucide-react';

type Category = 'All' | 'AI' | 'Product' | 'Enterprise' | 'Community' | 'Developer';

interface Flight {
  id: string;
  company: string;
  companyCode: string;
  role: string;
  roleCode: string;
  dateRange: string;
  status: 'Current' | 'Past';
  categories: Exclude<Category, 'All'>[];
  highlight: string;
  project?: string;
  bullets: string[];
}

const FLIGHTS: Flight[] = [
  {
    id: 'ai-valley',
    company: 'AI Valley',
    companyCode: 'AIV',
    role: 'Chief Operating Officer',
    roleCode: 'COO',
    dateRange: 'Sep 2025 → Present',
    status: 'Current',
    categories: ['AI', 'Community', 'Developer'],
    highlight: '500+ registrations and 49 projects at Build What You Love',
    project: 'valley',
    bullets: [
      'I ran Build What You Love for women and nonbinary builders. I managed registration in Luma and coordinated mentors for 150+ participants in San Francisco and online.',
      'I designed workshops and challenges around sponsor tools. In the AI Valley project gallery, 19 of 49 submissions listed Replit, one of our sponsors.',
      'I co-hosted Dogathon with Pet Zen, where 200 builders made 30 projects for animal rescues.',
      'I produced From Prompt to Premiere in Berlin for 34 attendees, handling sponsorships, promotion, programming, venue logistics and the screening.',
    ],
  },
  {
    id: 'nvidia',
    company: 'NVIDIA',
    companyCode: 'NVD',
    role: 'Software Operations Business Analyst',
    roleCode: 'ENT',
    dateRange: 'Oct 2025 → Aug 2026',
    status: 'Past',
    categories: ['Enterprise'],
    highlight: 'Python automation cut NFR order processing time by 75%',
    project: 'nvidia',
    bullets: [
      'I worked with sales, systems and operations teams to identify which steps repeated on every NFR order. I automated those steps in a self-service Python tool.',
      'At least three teammates could process an NFR order on their own in 30 minutes, down from two hours.',
      'In my broader operations role, I used SAP and Salesforce to manage software orders.',
    ],
  },
  {
    id: 'pearle',
    company: 'Pearle',
    companyCode: 'PRL',
    role: 'Founder / Product Lead',
    roleCode: 'AI',
    dateRange: 'Mar 2025 → Sep 2025',
    status: 'Past',
    categories: ['AI', 'Product'],
    highlight: '3,900+ itineraries generated in private beta',
    project: 'pearle',
    bullets: [
      'I shipped the first version of Pearle in ten weeks and refined the experience with feedback from 25+ travelers.',
      'I used the OpenAI API to draft itineraries and the Google Places API to add location details to each stop.',
      'I built voting and editing in React and TypeScript so friends could change a single stop and keep the rest of the trip.',
    ],
  },
  {
    id: 'tipbrightly-pm',
    company: 'TipBrightly',
    companyCode: 'TIP',
    role: 'Product Manager',
    roleCode: 'FIN',
    dateRange: 'Nov 2024 → Oct 2025',
    status: 'Past',
    categories: ['Product'],
    highlight: '96% less reporting latency with Python and SQL',
    bullets: [
      'I built a real-time analytics dashboard in Python and SQL that cut reporting latency by 96%.',
      'I built an AI agent that flagged accounts at risk of churn based on usage patterns.',
      'I ran onboarding and activation experiments that supported a Net Promoter Score of 78.',
    ],
  },
  {
    id: 'career-exploration',
    company: 'South Korea & Asia',
    companyCode: 'ASI',
    role: 'Independent Product Prototyping & Advisory',
    roleCode: 'SFO',
    dateRange: 'Mar 2023 → Sep 2024',
    status: 'Past',
    categories: ['AI', 'Product'],
    highlight: 'AI prototypes and advisory work in international education',
    bullets: [
      'I built prototypes to test which tasks a language model could automate.',
      'I advised international education services on their day-to-day operations and the steps their users took.',
    ],
  },
  {
    id: 'wells-fargo',
    company: 'Wells Fargo',
    companyCode: 'WFC',
    role: 'Design Producer / Product Design Program Manager',
    roleCode: 'DEV',
    dateRange: 'Aug 2021 → Mar 2023',
    status: 'Past',
    categories: ['Developer'],
    highlight: '100+ API documentation updates across 25+ products',
    bullets: [
      'I led API and SDK delivery with 10+ stakeholders across product, engineering and design.',
      'I standardized more than 100 pieces of API documentation across 25+ products to help developers get started.',
    ],
  },
  {
    id: 'tipbrightly-founding',
    company: 'TipBrightly',
    companyCode: 'TIP',
    role: 'Founding Product Manager',
    roleCode: 'FIN',
    dateRange: 'Jun 2020 → Aug 2021',
    status: 'Past',
    categories: ['Product'],
    highlight: 'Transaction volume grew from $9,700 to $99,000',
    bullets: [
      'I led the platform redesign and defined role-based permissions for payments.',
      'I added tracking for activation, retention and revenue.',
    ],
  },
];

const CATEGORIES: Category[] = ['All', 'AI', 'Product', 'Enterprise', 'Community', 'Developer'];

const SKILLS: Record<string, string[]> = {
  'Developer marketing': ['Partnerships', 'Sponsorship sales', 'Hackathons', 'Workshops', 'Technical writing', 'Luma'],
  Product: ['Roadmapping', 'User research', 'A/B testing', 'Jira', 'Figma', 'SAP', 'Salesforce'],
  Technical: ['Python', 'SQL', 'OpenAI API', 'Google Places API', 'React', 'TypeScript', 'API and SDK documentation'],
};

const EDUCATION = [
  { degree: 'M.A. Psychology', school: 'San Francisco State University', code: 'SFSU', logo: '/sfsu-logo.svg' },
  { degree: 'B.S. Cognitive Science', school: 'University of California, San Diego', code: 'UCSD', logo: '/ucsd-logo.svg' },
];

export default function ResumePage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered =
    activeCategory === 'All'
      ? FLIGHTS
      : FLIGHTS.filter((f) => f.categories.includes(activeCategory as Exclude<Category, 'All'>));

  return (
    <div className="min-h-screen bg-blush-50">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-5xl mx-auto">
        <a
          href="/"
          className="flex items-center gap-1.5 text-plum-600 hover:text-plum-800 transition-colors text-sm font-semibold"
        >
          <ArrowLeft size={14} />
          Back
        </a>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-blush-200 shadow-soft">
            <img src="/profile.jpeg" alt="Courtney" className="w-full h-full object-cover" />
          </div>
          <span className="font-bold text-plum-800 text-base">Résumé</span>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pb-20">

        <header className="pt-4 pb-10">
          <div className="flex items-center gap-3 text-sm font-semibold text-blush-600">
            San Francisco, CA
            <div className="flex-1 border-t border-dashed border-blush-300" />
            <Plane size={18} aria-hidden="true" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-plum-900 tracking-tight mt-5">Courtney Ko</h1>
          <a className="inline-block text-plum-600 text-sm underline underline-offset-4 mt-2" href="mailto:courtneythko@gmail.com">courtneythko@gmail.com</a>
          <p className="mt-5 text-base sm:text-lg text-plum-800 max-w-3xl leading-relaxed">
            I lead developer marketing and partnerships at AI Valley, where I design hackathons that get builders working with partner APIs. I also founded Pearle, an AI travel planner that generated 3,900+ itineraries in private beta.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="/Courtney_Ko_Resume.pdf" download className="inline-flex gap-2 items-center text-sm font-bold rounded-full bg-plum-800 text-white px-5 py-3 hover:bg-plum-600">
              <Download size={16} aria-hidden="true" /> Download résumé (PDF)
            </a>
            <a href="/pacaverse/#studio/valley/brief" className="inline-flex gap-1.5 items-center text-sm py-3 font-bold text-plum-700 hover:underline underline-offset-4">
              Project briefs <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Experience */}
        <section className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-xl font-bold text-plum-800">Experience</h2>
            <div className="flex-1 h-px bg-blush-100" />
            <span className="text-xs text-plum-600 font-medium" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'role' : 'roles'}</span>
          </div>

          {/* Filter chips */}
          <div className="flex flex-wrap gap-2 mb-5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                aria-pressed={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-2 min-h-11 rounded-full text-sm font-bold border transition-colors ${
                  activeCategory === cat
                    ? 'bg-plum-800 text-white border-plum-800'
                    : 'bg-white border-blush-200 text-plum-700 hover:border-plum-500 hover:text-plum-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Flight cards */}
          <div className="space-y-3">
            {filtered.map((flight) => {
              const isOpen = expandedId === flight.id;
              return (
                <div
                  key={flight.id}
                  className={`bg-white rounded-2xl border shadow-card overflow-hidden transition-colors ${
                    isOpen ? 'border-blush-300' : 'border-blush-100 hover:border-blush-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : flight.id)}
                    aria-expanded={isOpen}
                    aria-controls={`role-${flight.id}`}
                    className="flex items-center gap-3 sm:gap-5 p-5 w-full text-left focus-visible:outline-offset-[-4px]"
                  >
                    <span aria-hidden="true" className="hidden md:flex items-center gap-2 w-32 flex-shrink-0 text-sm font-bold text-plum-600">
                      {flight.companyCode}
                      <span className="flex-1 border-t border-dashed border-blush-300" />
                      <Plane size={14} className="text-blush-500" />
                      {flight.roleCode}
                    </span>
                    <span className="hidden md:block w-px h-12 bg-blush-100" />
                    <span className="flex-1 min-w-0">
                      <span className="flex flex-wrap gap-x-2 items-baseline justify-between">
                        <span className="font-bold text-plum-900 text-lg">{flight.company}</span>
                        <span className={`text-xs font-semibold ${flight.status === 'Current' ? 'text-blush-600' : 'text-plum-600'}`}>{flight.dateRange}</span>
                      </span>
                      <span className="block text-sm text-plum-600 mt-0.5">{flight.role}</span>
                      <span className="block font-semibold text-sm text-plum-800 mt-2">{flight.highlight}</span>
                    </span>
                    <ChevronDown size={19} aria-hidden="true" className={`text-blush-600 motion-safe:transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Expandable content */}
                  <div id={`role-${flight.id}`} hidden={!isOpen}>
                    {/* Boarding-pass perforation */}
                    <div className="relative flex items-center mx-5">
                      <div className="absolute -left-5 w-4 h-4 rounded-full bg-blush-50" />
                      <div className="flex-1 border-t-2 border-dashed border-blush-100" />
                      <div className="absolute -right-5 w-4 h-4 rounded-full bg-blush-50" />
                    </div>

                    <ul className="px-5 pb-5 pt-4 space-y-2.5">
                      {flight.bullets.map((bullet, bi) => (
                        <li key={bi} className="flex gap-2.5 text-sm text-plum-800 leading-relaxed">
                          <span aria-hidden="true" className="text-blush-600 font-black mt-px flex-shrink-0">→</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    {flight.project && (
                      <a href={`/pacaverse/#studio/${flight.project}/brief`} className="inline-flex gap-1 items-center mx-5 mb-5 text-sm font-bold text-plum-700 hover:underline underline-offset-4">
                        Explore the {flight.company} project <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-14">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-xl font-bold text-plum-800">Skills</h2>
            <div className="flex-1 h-px bg-blush-100" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {Object.entries(SKILLS).map(([category, skills]) => (
              <div key={category} className="bg-white rounded-2xl p-5 shadow-card border border-blush-100">
                <div className="text-sm font-bold text-blush-600 mb-3">{category}</div>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-blush-50 text-plum-600 font-medium px-2.5 py-1 rounded-full border border-blush-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-xl font-bold text-plum-800">Education</h2>
            <div className="flex-1 h-px bg-blush-100" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EDUCATION.map(({ degree, school, code, logo }) => (
              <div
                key={code}
                className="bg-white rounded-2xl p-5 shadow-card border border-blush-100 flex items-center gap-4"
              >
                <div className="w-16 h-12 rounded-xl bg-white border border-blush-100 flex items-center justify-center flex-shrink-0 p-2">
                  <img src={logo} alt={school} className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="font-bold text-plum-900 text-sm">{degree}</div>
                  <div className="text-sm text-plum-600 mt-0.5">{school}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <div className="pt-6 border-t border-blush-100 flex flex-col items-center gap-3">
          <p className="text-xs text-plum-600 font-medium">
            Courtney Ko · San Francisco, CA · 2026
          </p>
        </div>

      </main>
    </div>
  );
}
