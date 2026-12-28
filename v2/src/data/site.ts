// All site copy lives here. Source of truth: ../../content.md (v3, PM positioning, 2026-12-08).
// `null` means the fact is still missing (a <TODO> in content.md) and renders as a visible marker.
import type { ImageMetadata } from 'astro';

import pUmbrellaSky from '../assets/posters/umbrella-sky.jpg';
import pTerykony from '../assets/posters/terykony.jpg';
import pLostCity from '../assets/posters/lost-city-en.jpg'; // our English version; original: zahublene-misto.jpg
import pEgregor from '../assets/posters/egregor.jpg';
import pLetItSnow from '../assets/posters/let-it-snow.jpg';
import pToloka from '../assets/posters/toloka-en.jpg'; // our English version; original: toloka.jpg
import pEastman from '../assets/posters/eastman-en.jpg'; // our English version; original: eastman.jpg
import pAnton from '../assets/posters/anton.jpg';
import pTaras from '../assets/posters/taras.jpg';
import pMorshyn from '../assets/posters/11-children-from-morshyn-en.jpg'; // our English version; original: 11-children-from-morshyn.jpg
import pWinterOnFire from '../assets/posters/winter-on-fire.jpg';
import pPawnshop from '../assets/posters/pawnshop.jpg';
import pUnforgotten from '../assets/posters/unforgotten-shadows.jpg';

import sHardkiss from '../assets/stills/hardkiss-shadows-of-time.jpg';
import sDzidzio from '../assets/stills/dzidzio-108.jpg';
import sBoombox from '../assets/stills/boombox-nevertheless.jpg';
import sKingdoom from '../assets/stills/kingdoom.jpg';
import sLuxFm from '../assets/stills/lux-fm.jpg';
import sDovbush from '../assets/stills/dovbush.jpg';
import sUsaid from '../assets/stills/usaid-en.jpg';
import sChipsters from '../assets/stills/chipsters.jpg';

import hKarting from '../assets/hobby/karting.jpg';
import hKartingTrack from '../assets/hobby/karting-track.jpg';
import hKartingRace from '../assets/hobby/karting-race.jpg';
import hF1 from '../assets/hobby/formula-1.jpg';
import hCycling from '../assets/hobby/cycling.jpg';
import hCyclingCity from '../assets/hobby/cycling-city.jpg';
import hSnowboarding from '../assets/hobby/snowboarding.jpg';
import hSnowmobile from '../assets/hobby/snowmobile.jpg';
import synaplyFeedback from '../assets/gallery/synaply-feedback-en.png';
import hJetSki from '../assets/hobby/jet-ski.jpg';
import hSkydiving from '../assets/hobby/skydiving.jpg';
import hHiking from '../assets/hobby/hiking.jpg';

import gTolokaSupervisor from '../assets/gallery/toloka-supervisor.jpg';
import gKinotur from '../assets/gallery/kinotur-finishing.jpg';
import gStoryKinotur from '../assets/gallery/story-kinotur.jpg';
import gStorySet from '../assets/gallery/story-on-set.jpg';
import gSelfieOperator from '../assets/gallery/selfieparty-operator.jpg';
import gTolokaPlayback from '../assets/gallery/toloka-playback-outside.jpg';
import gDzidzio from '../assets/gallery/dzidzo.jpg';
import gTolokaPremiere from '../assets/gallery/toloka-premiere.jpg';
import gPostmodern from '../assets/gallery/postmodern-sound.jpg';
import gDovbush from '../assets/gallery/dovbush-playback-lub.jpg';
import gLetItSnow from '../assets/gallery/let-it-snow-premiere.jpg';
import gMolodist from '../assets/gallery/molodost.jpg';
import gLuxFm from '../assets/gallery/luxfm-lub.jpg';
import gOpenNight from '../assets/gallery/open-night.jpg';
import gVKadri from '../assets/gallery/v-kadri.jpg';
import gMorshyn from '../assets/gallery/11-ditey-z-morshin-premiere-novikova.jpg';
import gSelfieLub from '../assets/gallery/selfieparty-lub.jpg';
import gUsaid from '../assets/gallery/usaid.jpg';
import gFilmotechnic from '../assets/gallery/filmotechnik.jpg';

// ── Identity & links ────────────────────────────────────────────────

export const person = {
  name: 'Stanislav Tolmachov',
  role: 'Product & project manager',
  location: 'Norway',
  email: 'stanislav@tolmachov.dev',
};

export const links = {
  linkedin: 'https://www.linkedin.com/in/stan-tolmachov/',
  github: 'https://github.com/StanTolmachov',
  imdb: 'https://www.imdb.com/name/nm8711948/',
  synaply: 'https://synaply.me',
  cv: '/Stanislav-Tolmachov-PM-CV.pdf', // v2/public, one PDF (English) for both languages; source: ../cv/
};

export const socials = [
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'GitHub', href: links.github },
  { label: 'IMDb', href: links.imdb },
];

// ── Home ────────────────────────────────────────────────────────────

// Line under "Product & project manager." (mock-up approved by Stanislav, 2026-12-11).
export const heroValue = 'For software teams.';

export const availability = 'Available now · remote, Ukraine & EU teams (CET) · right to work in Norway';

export const heroEntry =
  'I’m moving into software on purpose. From film I bring budgets, risks and deadlines with full end-to-end ownership, and I’m ready for the daily operational work: backlog, stand-ups, status updates, follow-ups.';
export const heroRoles = 'Open to Junior / Associate PM, Project & Delivery Coordinator and PMO\u00a0/\u00a0PMA roles.';

// Verifiable numbers only. `count`: the number runs up from 0 on scroll.
export const numbers: { value: string; label: string; count?: boolean }[] = [
  { value: '1', label: 'AI web app I took from requirements to two pilots with adult learners' },
  { value: '8', label: 'projects in parallel at my studio', count: true },
  { value: '15+', label: 'people & vendors I coordinated directly on each film' },
  { value: '6 years', label: 'running a remote studio, 2017 – 2023' },
];

// Only tools confirmed in the CV.
export const tools = ['Jira', 'Asana', 'Confluence', 'Google Workspace', 'Notion', 'Miro', 'Slack', 'Frame.io'];

// Testimonials: all three approved (Stanislav, 2026-12-11). A quote is built only when `approved` is true;
// an unapproved one shows in `astro dev` only, marked as a draft. `lead` is shown large, `quote` is the text behind it.
export interface Testimonial { who: string; lead: string; quote: string; name: string; title: string; source?: string; url: string; approved: boolean }
export const testimonials: Testimonial[] = [
  {
    who: 'VFX vendor',
    lead: 'With Stanislav, we always knew exactly what was expected of us.',
    quote: 'We liked every project he oversaw. Each shot reached us with a clear brief and full technical specs before we began. His feedback was always consistent and straightforward. If the work matched the brief, he approved it. He never moved the goalposts halfway through a project. We would gladly work with him again.',
    name: 'Aleksey Tarasenko', url: 'https://www.imdb.com/name/nm7424877/', title: 'VFX producer at Raketa Film', approved: true,
  },
  {
    // Public talk at America House in Kyiv, translated from Ukrainian. May be trimmed, not extended.
    who: 'Client',
    lead: 'You don’t have to remind him of anything. You look, and it’s already done.',
    quote: 'Stanislav is a great engineer, a film editor and, overall, a post-production supervisor. You come to post-production and the technical part is not your worry: he takes it all on himself and does it really well. I’d recommend him as one of the best specialists in Ukraine.',
    name: 'Liubomyr Levytskyi', url: 'https://www.imdb.com/name/nm2463500/', title: 'Director and producer', source: 'Public talk at America House, Kyiv', approved: true,
  },
  {
    who: 'Client',
    lead: 'When things went off plan, he brought options — not panic.',
    quote: 'Midway through a film, our VFX costs started running far over plan. Stanislav didn’t just flag the problem — he audited the scope, showed us clear options, and moved the work to a reliable second vendor without slowing production down. We spent half of what was projected and still hit our release date. On our next film, we brought him in from day one.',
    name: 'Marianna Novikova', url: 'https://www.imdb.com/name/nm3902296/', title: 'Producer at Solar Media Entertainment', approved: true,
  },
];

// ── Story ───────────────────────────────────────────────────────────

export const storyPageLead = 'From editor to project manager in film. Now from film to tech.';

// Opening card on /story: one line (<em> is a new row in accent) and the route below it.
export const storyLead = 'New industry, same job: <em>hold the release by prioritising scope and surfacing risks early.</em>';

export const storyRoute = [
  { when: '2004 – 2008', place: 'Zaporizhzhia', text: 'Studied computer systems' },
  { when: '2009 – 2022', place: 'Kyiv', text: 'Editor, then project manager' },
  { when: '2022 → now', place: 'Norway', text: 'Studio remotely, then Synaply' },
];

// Story chapters (mock-up approved 2026-12-11). `photo` / `screen` are keys of `photos`; a chapter without either is text only.
// Links go to the cases on the home page; the film in the VFX case is not named.
export interface Chapter { id: string; when: string; title: string; key?: boolean; text: string[]; photo?: 'storyKinotur' | 'storySet' | 'storyNorway'; screen?: 'storySynaply' }
export const chapters: Chapter[] = [
  {
    id: 'ch-0', when: '2004 – 2008', title: 'Computers first',
    text: [
      'I studied computing in Zaporizhzhia: four years at the Zaporizhzhia College of Radio Electronics of Zaporizhzhia National Technical University, graduating in 2008 with a Junior Specialist diploma as a computer systems technician. My career went into film, but the systems thinking came with me, and software comes back later in this story.',
    ],
  },
  {
    id: 'ch-1', when: '2009 – 2017', title: 'Kyiv post-production', photo: 'storyKinotur',
    text: [
      'I started in 2009 as a film editor on a TV show at Pilot Studio, then spent a year at Wizard Postproduction editing TV commercials and preparing them for national broadcast — my first work where a missed deadline simply wasn’t an option.',
      'From 2011 to 2015 I worked at Kinotur, a digital intermediate lab: online editing and finishing — the last steps before a film’s release — plus quality control. There I worked on <em>Winter on Fire</em>, the Oscar-nominated documentary, as an additional editor, video engineer and finishing editor.',
      'In 2015 I trained in Flame and VFX management at the TAG advertising agency; in 2016 – 2017 I was the film editor on a TV series, and along the way came music videos for artists such as THE HARDKISS, DZIDZIO and Boombox.',
      'In 2016 I also ran post-production on the feature film <em>#Selfieparty</em> as a freelance project manager — my first time owning a film’s post from plan to delivery — and edited it too.',
    ],
  },
  {
    id: 'ch-2', when: '2017 – 2023', title: 'MOVIESTIME, own studio', key: true, photo: 'storySet',
    text: [
      'In 2017 I opened my own studio, MOVIESTIME. I had noticed that producers contracted shooting, editing, VFX and colour separately, with no shared technical plan, and paid for it in rework and lost weeks. So I offered to be the person on the producer’s side who plans the work, assembles the team, briefs every contractor and checks every hand-off.',
      'That meant up to eight projects in parallel, teams of freelancers and vendor companies across Ukraine and Europe, budgets to protect and deadlines that could not move. About half of the projects came to me as rescues: tight deadlines, small budgets, work that had stalled somewhere else. <a href="/#case-2">The rescues reached release on time</a>, and the same clients then brought me their next projects from the very start. On one film I <a href="/#featured">cut the VFX budget in half</a>.',
      '<span class="key">Working with VFX vendors is close to working with a software team: a clear brief, an estimate, scope traded against the date when risks appear, and acceptance against agreed criteria.</span>',
      'I stayed hands-on as well: on most films I was also the VFX producer and online editor, and in 2021 I was personally nominated for Best Visual Effects by the Ukrainian Film Academy.',
    ],
  },
  {
    id: 'ch-3', when: '2022 → now', title: 'Norway', photo: 'storyNorway',
    text: [
      'In 2022 I moved to Norway and kept running the studio remotely until 2023.',
      'For the 2023 – 2024 school year I worked as a teaching assistant at a local upper secondary school, in Information &amp; Media Production: one-on-one mentoring and workshops on media production tools and software. A year inside a school — timetables, teachers’ workloads, the way digital tools actually get used in class — is also how I learned how Norwegian schools really work.',
    ],
  },
  {
    id: 'ch-3b', when: '2022 – 2026', title: 'Learning to build',
    text: [
      'From 2022 I studied how software gets made: an online programme through 2024, then a Go mentorship programme at Foxminded, finished in 2026 (Go basics, enough to build Synaply’s API). What I took from it is the delivery side: the development lifecycle, how APIs are designed, Git, code review, testing and releases. The aim was never to switch to engineering; it was to understand software work from the inside and talk with developers in their terms, the way I already understood every stage of post-production.',
    ],
  },
  {
    id: 'ch-4', when: '2026 → now', title: 'Synaply', screen: 'storySynaply',
    text: [
      'In 2026 I built Synaply: a language-learning web app where students get AI feedback in their own native language and teachers get classes, assignments and per-student progress. The pilots ran at an adult education school in Norway where I had studied myself a few years earlier; I had used every platform it works with, so I knew exactly where the gaps were.',
      'I ran it like any project I’ve led — a PRD, a backlog with acceptance criteria and a Definition of Done, a 95-entry decision log — through two pilots, with feedback after every session and fixes shipped right away. Students rated the word breakdowns, the explanations in their own language and the practice highly.',
      'The pilots ended in a product call: schools need one source with a ready-made course for the official curriculum, a content build too big to fund solo. So I paused the school version. Synaply stays a personal project; my focus now is a full-time PM role in a software team.',
      '<a href="/#software" class="link-u text-blue-ink">The product case, decision by decision →</a>',
    ],
  },
];

// Closing block on /story, outside the chapters.
export const storyClosing =
  'What I enjoy most is organising the work and making a real difference to the result. So now I’m looking for my first project manager role in a software team.';
export const storyAvailability =
  'Available now · Junior / Associate PM, Project & Delivery Coordinator, PMO / PMA · remote, Ukraine & EU (CET) · right to work in Norway';

// Timeline on the home page: four milestones. `text` may contain inline HTML.
export const milestones = [
  { when: '2009 – 2017', title: 'Editor & finishing, Kyiv', text: 'TV, commercials and feature films, including the Oscar-nominated <i>Winter on Fire</i>.' },
  { when: '2017 – 2023', title: 'MOVIESTIME — own studio', text: 'Post-production PM on the producer’s side; up to 8 projects in parallel.' },
  { when: '2022 → now', title: 'Norway', text: 'Ran the studio remotely, then a teaching-assistant year at an upper secondary school.' },
  { when: '2026 → now', title: 'Synaply — founder', text: 'Two pilots at an adult education school; now a personal project; my focus is a full-time PM role.' },
];

export const methods = ['Agile', 'Kanban', 'Scope & change control', 'Release planning'];

export interface SkillGroup {
  title: string;
  items: { text: string }[];
}

// Skills as proof: each skill points at its cases on the home page ([anchor, link text]).
export interface SkillProof { title: string; text: string; cases: [string, string][] }
export const skillProofs: SkillProof[] = [
  { title: 'Scope & schedules', text: 'Scope and change control; parallel workstreams, one shared plan; resource planning', cases: [['studio', 'The studio'], ['software', 'Synaply']] },
  { title: 'Budgets', text: 'Plan, forecast, actual', cases: [['featured', 'Halving a VFX budget']] },
  { title: 'Risk', text: 'Risk management and recovery plans', cases: [['case-2', 'Rescue first']] },
  { title: 'Stakeholders', text: 'One point of contact; regular status reporting to producers; pilots to win a sceptic over', cases: [['case-4', 'Finishing workflow pilot'], ['software', 'Synaply']] },
  { title: 'Vendors & teams', text: 'Freelancers and vendor companies, briefs, contracts, mentoring', cases: [['studio', 'The studio']] },
];

// Cards under the proof rows: tools (chips), technical, then languages and education as thin rows.
// A <b> keyword at the start of an item is shown in semibold.
export const skills: SkillGroup[] = [
  {
    title: 'Tools & methods',
    items: [], // shown as chips: methods and tools
  },
  {
    title: 'Technical',
    items: [
      { text: '<b>Film</b> post-production, from edit to delivery' },
      { text: '<b>Software</b> development lifecycle, APIs; Go basics, enough to build Synaply’s API' },
      { text: '<b>AI</b> Claude in everyday PM work: first drafts of specs and tickets, checks for missed edge cases, meeting summaries. Synaply itself is an LLM-based product.' },
    ],
  },
  {
    title: 'Languages',
    items: [
      { text: 'Ukrainian — native' },
      { text: 'Russian — fluent' },
      { text: 'English — B1' },
    ],
  },
  {
    title: 'Education',
    items: [
      { text: 'Junior Specialist diploma, computer systems technician (maintenance of computerised integrated and robotic systems) — Zaporizhzhia College of Radio Electronics, Zaporizhzhia National Technical University, 2004 – 2008' },
    ],
  },
];

// ── Projects (home page) ────────────────────────────────────────────

// The studio itself: context for its four cases.
export const studio = {
  meta: 'MOVIESTIME · own studio · 2017 – 2023',
  title: 'Post-production management on the producer’s side',
  text: 'Producers contracted shooting, editing, VFX and colour separately, with no shared plan, and paid for it in rework and overruns. Launched a new service in Ukraine: one person on the producer’s side who scopes the work, designs the pipeline, assembles the vendor team and runs delivery through to release. No permanent staff: a new team of freelancers and vendor companies for every project. Feature films, commercials and music videos; dozens of commercials in the first year alone.',
  stats: [['8', 'projects in parallel'], ['up to 6', 'vendor companies per project'], ['4 years', 'repeat clients, no tender'], ['~50', 'crew on a feature film in total']],
};

export interface Project {
  id: string; // anchor: Skills, the “How I deliver” cards and /story link here
  title: string;
  meta: string;
  role?: string;
  take: string; // the case in one sentence; may contain <em>
  context: string;
  did: string;
  result: string;
  tags: string[]; // PM keywords recruiters scan for
  featured?: boolean; // accent border, open by default
}

export const projects: Project[] = [
  {
    id: 'featured',
    title: 'Halving a VFX budget', // the film must not be named in this case (2026-12-08)
    meta: 'Budget · feature film',
    role: 'My role: post-production project manager and VFX producer',
    take: 'Found why fixes were quoted as new shots and moved ~90% of them to a vendor <em>three times cheaper</em> — the film shipped on time at <em>−50% VFX budget</em>.',
    context: 'On a feature film, the VFX vendor quoted simple fixes as brand-new shots.',
    did: 'Found the cause: the project files were lost, so every fix meant building the shot again. Brought the client a quote from another vendor, about three times lower, and moved about 90% of the shots there.',
    result: 'The client switched vendors and got the film on time, for half the VFX budget or less.',
    tags: ['budget', 'root cause', 'vendor negotiation', 'stakeholders'],
    featured: true,
  },
  {
    id: 'case-2',
    title: 'Rescue first, then every next project', // no «100%» (Stanislav, 2026-12-09)
    meta: 'Delivery',
    take: 'Half of the projects arrived broken or “impossible” — <em>every rescue shipped on time</em>, and those clients came back with their next projects from the start.',
    context: 'A client’s first project with me was usually a broken or a very hard one: near-impossible deadlines, small budgets, work that had stalled somewhere else. About half of the studio’s projects were like this.',
    did: 'Ran normally sequential stages in parallel and split work by complexity and cost: simple tasks to smaller vendors, complex ones to premium studios.',
    result: 'The rescues reached release on time. After that the same clients brought me their next projects from the very start, and those ran smoothly.',
    tags: ['risk', 'deadlines'],
  },
  {
    id: 'case-4',
    title: 'A cheaper finishing workflow, proven on one scene',
    meta: 'Stakeholders',
    take: 'Proved a cheaper finishing workflow on a single scene — it became the studio standard and <em>saved ~$60K across 10+ feature films</em>.',
    context: 'Finishing in a cinema with a projector was expensive, and a co-producer didn’t trust any other way.',
    did: 'Proposed finishing most of the film on a calibrated monitor and only the final pass in the cinema, and tested it on a single scene first.',
    result: 'The co-producer agreed, it became the studio standard, and it saved about $60,000 across 10+ feature films.',
    tags: ['pilot', 'stakeholders'],
  },
  {
    id: 'case-5',
    title: 'Remote studio before the pandemic',
    meta: 'Process · from 2017',
    take: 'Moved 300+ TB of footage and all reviews online before the pandemic: <em>storage costs −71%</em>, source delivery in <em>~3 minutes instead of a day</em>.',
    context: 'More than 300 TB of footage, several films at once, and clients who needed source files fast.',
    did: 'Built a hybrid storage setup with a full cloud backup and moved reviews and delivery online.',
    result: 'Storage costs down 71%; source footage delivered to clients in about three minutes instead of a day.',
    tags: ['process', 'remote teams'],
  },
];

// No student numbers, no price (CLAUDE.md §5).
export const synaply = {
  meta: 'Web app · software · 2026 → now',
  sub: 'AI-powered language-learning platform · Founder · project lead',
  facts: ['<b>2 pilots</b> · adult education school · 2026', 'PRD · <b>95-entry</b> decision log', '<b>founder</b>: discovery, scope, stakeholders'],
  // How the project went; `decision` is the accent sentence at the end of a step
  steps: [
    { k: 'Start', head: 'I knew the pain as a student.', text: 'I’d studied at this adult education school years earlier and used its platforms — none explained mistakes in your own language. Pitched the school’s head; two classes for a pilot the next day.' },
    { k: 'Pilot 1 · spring', head: 'Students loved it — the teacher was left out.', text: 'Everyone studied their own topics; nothing followed the plan.', decision: '→ Rebuilt around the teacher.' },
    { k: 'Rebuild · summer', head: 'A teacher loop, shipped by September.', text: 'The teacher creates a lesson, assigns it to the class and sees each student: weak spots, pace, who is stuck.' },
    { k: 'Pilot 2 · Sep – Dec', head: 'Schools adopt what fits the teacher’s day.', text: 'Students’ enthusiasm wasn’t the deciding factor — teacher workflow was. The ask: one source with ready lessons for the official curriculum, not another tool.' },
    { k: 'Decision', head: 'A full course is a content project, not a feature.', text: 'Too big to fund solo.', decision: '→ School version paused. Synaply is now a personal project; my focus is a full-time PM role in a software team.', call: true },
  ] as { k: string; head: string; text: string; decision?: string; call?: boolean }[],
  cycle: ['The whole cycle, hands-on.', 'Requirements → API design → release → pilot → fixes, all run myself. I don’t need to write code in a PM role, but I know how software is built, tested and shipped, and I speak the team’s language.'],
  tags: ['stakeholders', 'scope', 'prioritisation'],
  url: links.synaply,
};

// ── Filmography ─────────────────────────────────────────────────────

export interface Film {
  title: string;
  year: number;
  short?: string; // plain-language role under the poster
  role: string | null; // exact IMDb credits, shown as a tooltip; null → <TODO> in content.md
  note?: string; // next to the year
  badge?: string; // small label on the poster
  highlight?: { title: string; text: string }; // big card above the grid
  earlier?: boolean; // not in the grid, listed in the “Earlier” line
  posterPos?: string; // object-position: which edge of the poster stays in frame
  posterAlt?: string; // when the picture is not a poster
  noDrift?: boolean; // text at the very edge of the poster: no scroll drift, it would cut the text
  poster?: ImageMetadata; // no poster → placeholder frame
}

const PM = 'Post-production project manager';
const OE = 'online editor: conform, finishing';

// Roles from IMDb credits (2026-12-08). PM only where he ran the project (content.md).
export const films: Film[] = [
  { title: 'Umbrella Sky', year: 2023, short: 'VFX & finishing lead', role: `${PM} · VFX producer · ${OE}`, poster: pUmbrellaSky },
  { title: 'Terykony', year: 2022, short: 'Post-production supervisor', role: `${PM} · post-production supervisor`, poster: pTerykony },
  { title: 'Egregor', year: 2021, short: 'VFX & finishing lead', role: `${PM} · VFX producer · DI producer · ${OE}`, poster: pEgregor },
  { title: 'Let It Snow', year: 2020, short: 'VFX & finishing lead', role: `${PM} · VFX producer · DI producer · ${OE}`, poster: pLetItSnow },
  {
    title: 'Toloka',
    year: 2020,
    short: 'VFX & finishing lead',
    role: `${PM} · VFX producer · DI producer · ${OE}`,
    note: 'nominated 2021',
    badge: 'Best VFX nominee',
    highlight: { title: 'Personally nominated for Best Visual Effects', text: 'Ukrainian Film Academy · <em>Toloka</em> 2020 · nominated 2021' },
    poster: pToloka,
  },
  { title: 'Eastman', year: 2019, short: 'Editor · VFX & finishing', role: `${PM} · VFX producer · ${OE} · film editor`, poster: pEastman, noDrift: true },
  { title: 'Anton', year: 2019, short: 'VFX & finishing lead', role: `${PM} · VFX producer · DI producer · ${OE}`, poster: pAnton, posterPos: '50% 0', noDrift: true },
  { title: 'Taras. Homecoming', year: 2019, short: 'VFX & finishing lead', role: `${PM} · VFX producer · ${OE}`, poster: pTaras, posterPos: '50% 0', noDrift: true },
  { title: '11 Children from Morshyn', year: 2018, short: 'VFX & finishing lead', role: `${PM} · VFX producer · ${OE}`, poster: pMorshyn },
  {
    title: '#Selfieparty',
    year: 2016,
    short: 'Editor · VFX & finishing',
    note: 'freelance',
    role: `${PM} · VFX producer · DI producer · ${OE} · film editor`,
    poster: gSelfieOperator, // a frame from the set: the poster itself looks odd to recruiters (Stanislav, 2026-12-11)
    posterAlt: '#Selfieparty, on set',
    posterPos: '74% 50%',
  },
  { title: 'Lost City', year: 2015, short: 'Editor · finishing', role: 'DI supervisor · online editor and DI conform · film editor', poster: pLostCity },
  {
    title: 'Winter on Fire: Ukraine’s Fight for Freedom',
    year: 2015,
    short: 'Additional editor · finishing',
    role: 'Additional editor, video engineer, finishing',
    badge: 'Oscar nominee',
    highlight: { title: 'Oscar-nominated documentary', text: '<em>Winter on Fire</em> · additional editor, video engineer, finishing' },
    poster: pWinterOnFire,
  },
  { title: 'Pawnshop', year: 2013, earlier: true, role: 'Assistant editor', poster: pPawnshop },
  { title: 'Unforgotten Shadows', year: 2013, earlier: true, role: 'Online editor', poster: pUnforgotten },
];

export const tvSeries = { title: 'The One Who Does Not Sleep', years: '2016 – 2017', role: 'Film editor' };

export interface Clip16x9 {
  name: string; // artist / brand
  title?: string;
  type: 'MV' | 'Short' | 'AD';
  editor?: boolean; // “+ Editor” badge; the shared role is clipsRole in i18n/ui.ts
  still: ImageMetadata;
  pos?: string; // object-position: what stays in frame
  url?: string; // video page → “Watch video” link
}

export const clips: Clip16x9[] = [
  { name: 'THE HARDKISS', title: 'Shadows of Time', type: 'MV', editor: true, still: sHardkiss, url: 'https://www.youtube.com/watch?v=rAmzK6JEgdg' },
  { name: 'Boombox', title: 'Nevertheless', type: 'MV', editor: true, still: sBoombox, url: 'https://www.youtube.com/watch?v=YsarRilQx_U' },
  { name: 'KINGDOOM', type: 'Short', editor: true, still: sKingdoom, url: 'https://www.youtube.com/watch?v=H4GwblHzt0s' },
  { name: 'DZIDZIO', title: '108', type: 'MV', still: sDzidzio, pos: '50% 65%', url: 'https://www.youtube.com/watch?v=gajKZUL4yek' },
  { name: 'Radio Lux FM', type: 'AD', still: sLuxFm, url: 'https://www.youtube.com/watch?v=QJs9ussmN3g' },
  { name: 'Dovbush Karpatskyi', type: 'AD', still: sDovbush, url: 'https://drive.google.com/file/d/18LQU-me7PqEvs2E34p2DHUOUNJbbH5GU/view' },
  { name: 'USAID', type: 'AD', still: sUsaid, url: 'https://drive.google.com/file/d/1yviIXGZdQLwThH_16JSF26z2G0_S5gW8/view' },
  { name: 'Chipster’s', title: 'Club Rules', type: 'AD', still: sChipsters, url: 'https://www.youtube.com/watch?v=zDx5uIRKD2E' },
];

// ── Life ────────────────────────────────────────────────────────────

export const lifeLead =
  'Outside work I like speed and open air: a kart track, snow, water, or the sky under a parachute. And when I’m not moving, I’m watching Formula 1.';

export interface Hobby {
  title: string;
  img?: ImageMetadata;
  alt?: string;
  pos?: string; // object-position: what stays in frame
  size?: 'big' | 'tall'; // big = 2×2 cells, tall = vertical, two rows
}

export const hobbies: Hobby[] = [
  { title: 'Karting', img: hKartingTrack, alt: 'In a kart on the track', pos: '15% 50%', size: 'big' },
  { title: 'City bike ride', img: hCyclingCity, alt: 'Selfie in a helmet at a city bike ride', pos: '0% 25%', size: 'tall' },
  { title: 'Cycling', img: hCycling, alt: 'With a mountain bike', pos: '50% 0%', size: 'tall' },
  { title: 'Hiking and travel', img: hHiking, alt: 'On a bike trip with a backpack', pos: '22% 50%', size: 'tall' },
  { title: 'Karting', img: hKarting, alt: 'At a karting centre' },
  { title: 'Karting', img: hKartingRace, alt: 'Driving a kart at speed', pos: '50% 30%', size: 'big' },
  { title: 'Formula 1', img: hF1, alt: 'At a race track in a Formula 1 T-shirt' },
  { title: 'Snowmobile', img: hSnowmobile, alt: 'On a snowmobile by a fjord' },
  { title: 'Jet ski', img: hJetSki, alt: 'On a jet ski' },
  { title: 'Snowboarding', img: hSnowboarding, alt: 'On a snowboard in the mountains' },
  { title: 'Skydiving', img: hSkydiving, alt: 'With friends in skydiving suits' },
];

export interface Shot {
  img: ImageMetadata;
  caption: string;
  tag: 'On set' | 'Post' | 'Premiere' | 'Festival' | 'Event' | 'Hobby';
  size?: 'big' | 'tall';
  pos?: string; // object-position: what stays in frame
}

export const gallery: Shot[] = [
  { img: gTolokaSupervisor, caption: 'Toloka — on set', tag: 'On set', size: 'big' },
  { img: gKinotur, caption: 'Finishing at Kinotur', tag: 'Post', size: 'tall', pos: '100% 50%' },
  { img: gSelfieOperator, caption: '#Selfieparty — on set', tag: 'On set' },
  { img: gTolokaPlayback, caption: 'Toloka — playback on location', tag: 'On set', pos: '50% 45%' },
  { img: gDzidzio, caption: 'DZIDZIO — on set', tag: 'On set' },
  { img: gTolokaPremiere, caption: 'Toloka — premiere', tag: 'Premiere' },
  { img: gPostmodern, caption: 'Sound studio', tag: 'Post' },
  { img: gLetItSnow, caption: 'Let It Snow — premiere', tag: 'Premiere' },
  { img: gDovbush, caption: 'Dovbush commercial — on set', tag: 'On set' },
  { img: gMolodist, caption: 'Molodist film festival', tag: 'Festival' },
  { img: gLuxFm, caption: 'Lux FM commercial — on set', tag: 'On set' },
  { img: gOpenNight, caption: 'Open Night, Ukraine', tag: 'Festival', pos: '50% 40%' },
  { img: gVKadri, caption: 'In the edit', tag: 'Post' },
  { img: gMorshyn, caption: '11 Children from Morshyn — premiere', tag: 'Premiere' },
  { img: gSelfieLub, caption: '#Selfieparty — premiere', tag: 'Premiere' },
  { img: gUsaid, caption: 'USAID project', tag: 'Event' },
  { img: gFilmotechnic, caption: 'Filmotechnic', tag: 'Event' },
];

// ── Photos used outside the gallery ─────────────────────────────────

export const photos = {
  featured: { img: gFilmotechnic, alt: 'Stanislav Tolmachov', pos: '68% 50%' },
  inEdit: { img: gVKadri, alt: 'At the editing monitor', pos: '92% 60%' },
  storyKinotur: { img: gStoryKinotur, alt: 'Stanislav Tolmachov at a finishing workstation at Kinotur', caption: 'Finishing at Kinotur, Kyiv', pos: '50% 50%' },
  storySet: { img: gStorySet, alt: 'Stanislav Tolmachov on a film set, next to a table with a monitor and a laptop', caption: 'On set as post-production supervisor', pos: '55% 50%' },
  storyNorway: { img: hSnowmobile, alt: 'On a snowmobile by a fjord', caption: 'Northern Norway, 2024', pos: '50% 50%' },
  // Screen from the Synaply v2 design (demo data); the Ukrainian page has its own version.
  storySynaply: { img: synaplyFeedback, alt: 'Synaply screen: a sentence in Norwegian with a word order mistake, explained in English', caption: 'Synaply, new design: mistakes explained in the student’s own language' },
};
