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
import pSelfieparty from '../assets/posters/selfieparty.jpg';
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
  role: 'Project manager',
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

export const nav = [
  { label: 'Work', href: '/work/' },
  { label: 'Story', href: '/story/' },
  { label: 'Life', href: '/life/' },
];

// ── Home ────────────────────────────────────────────────────────────

// Line under "Project manager.", chosen by Stanislav on 2026-12-08.
export const heroValue = 'From the cutting room to the product team.';

export const availability = 'Available now · open to project manager roles · remote (CET) or relocation · right to work in Norway';

// Verifiable numbers only (CV / content.md). 10 = films below where the role is post-production PM:
// 9 MOVIESTIME films + #Selfieparty (freelance, while setting up the studio).
export const numbers = [
  { value: '13', label: 'years in film post-production' },
  { value: '10', label: 'feature films as post-production project manager' },
  { value: '~$60K', label: 'saved with one workflow change' },
  { value: '100+', label: 'TV commercials prepared for national broadcast' },
];

// Only tools confirmed in the CV.
export const tools = ['Jira', 'Asana', 'Confluence', 'Google Workspace', 'Notion', 'Miro', 'Slack', 'Frame.io', 'Claude'];

// No quotes until there is a real one with consent.
export const references =
  'For four years, clients gave me all their projects without a tender. References are available on request.';

export interface PathStep { when: string; title: string; text: string; current?: boolean }
export const path: PathStep[] = [
  { when: '2009 – 2017', title: 'Kyiv post-production', text: 'Editor, online editor and finishing, incl. <em>Winter on Fire</em>.' },
  { when: '2017 – 2023', title: 'MOVIESTIME, own studio', text: 'Post-production project manager on the producer’s side; from 2022, remotely from Norway.', current: true },
  { when: '2022 → now', title: 'Norway', text: 'Moved north. In 2023 – 2024, a school teaching assistant: ran software workshops and mentored students.' },
  { when: '2026 → now', title: 'Synaply', text: 'Built my own product; the second school pilot is running. Open to PM roles.' },
];

// ── Story ───────────────────────────────────────────────────────────

export const storyPageLead = 'How a film editor became a project manager.';

// Opening card on /story: one line (<em> is a new row in accent) and the route below it.
export const storyLead = 'New industry. Same rule: <em>the release date doesn’t move.</em>';

export const storyRoute = [
  { when: '2004 – 2008', place: 'Zaporizhzhia', text: 'Grew up here, studied computer systems' },
  { when: '2009 – 2022', place: 'Kyiv', text: 'Editor, then project manager' },
  { when: '2022 → now', place: 'Norway', text: 'Studio remotely, then Synaply' },
];

export const storyParagraphs = [
  'I started as an editor on TV shows and commercials, then learned online editing and finishing at a digital intermediate lab, where I worked on <em>Winter on Fire</em>, the Oscar-nominated documentary, as an additional editor, video engineer and finishing editor. Later came more feature films, a TV series and music videos for artists such as THE HARDKISS, DZIDZIO and Boombox.',
  'In 2017 I opened my own studio, MOVIESTIME.GROUP. I had noticed that producers contracted shooting, editing, VFX and colour separately, with no shared technical plan, and paid for it in rework and lost weeks. So I offered to be the person on the producer’s side who plans the work, assembles the team, briefs every contractor and checks every hand-off.',
  'That meant up to eight projects in parallel, teams of freelancers and vendor companies across Ukraine and Europe, budgets to protect and deadlines that could not move. About half of our projects were rescues: tight deadlines, small budgets, work that had stalled somewhere else. All of them reached release on time, and clients kept coming back without tenders. In 2021 I was nominated for Best Visual Effects at the Golden Dzyga, Ukraine’s national film awards.',
  'In 2022 I moved to Norway and kept running the studio remotely until 2023. For a school year I worked as a teaching assistant at a local upper secondary school, helping students with media production. That is also where I learned how Norwegian schools really work.',
  'Software had been pulling at me for a while. I studied Go, finished an advanced mentorship programme, and in 2026 built Synaply: a language-learning platform for schools. I ran it like any project I’ve led: talked to teachers first, set the scope, kept a backlog and a decision log, ran pilots and shipped fixes after every round of feedback.',
  'Now I’m open to project manager roles.',
];

export const storyCoda =
  'The thread through all of it hasn’t changed: understand what people need, plan how to get there, and see it through to the end.';

// Timeline on the home page: a Gantt chart. Years include both ends; notes may contain inline HTML (<em>).
export interface GanttRow {
  role: string;
  short?: string; // for the narrow bars on phones
  place: string;
  from: number;
  to: number;
  now?: boolean;
  key?: boolean; // accent bar
  open?: boolean; // expanded on load
  brief?: string; // text inside the bar
  remoteFrom?: number; // hatched part
  lane: 1 | 2; // column on the vertical (phone) scale
  notes: string[];
}
export interface Milestone { year: number; text: string; lane: 1 | 2 }

export const gantt: GanttRow[] = [
  {
    role: 'Editor & finishing', place: 'Kyiv studios', from: 2009, to: 2017, lane: 1,
    notes: [
      '2009 – 2010: Pilot Studio, film editor on a TV show.',
      '2010 – 2011: Wizard Postproduction, editor, broadcast mastering of TV commercials.',
      '2011 – 2015: Kinotur Digital Intermediate Lab, online editor, film editor, QC. Including <em>Winter on Fire</em>: additional editor, video engineer, finishing.',
      '2015: Flame Artist & VFX Management training, TAG advertising agency.',
      '2016 – 2017: <em>The One Who Does Not Sleep</em>, TV series, film editor.',
    ],
  },
  {
    role: 'Freelance PM', place: '#Selfieparty', from: 2016, to: 2016, lane: 2,
    notes: ['Feature film: post-production project manager, online editor and film editor.'],
  },
  {
    role: 'Post-production PM', place: 'MOVIESTIME', from: 2017, to: 2023, lane: 2, key: true, open: true, brief: 'Up to 8 projects in parallel', remoteFrom: 2022,
    notes: [
      'Producer-side project management: plan, contractors, budget, delivery.',
      'Final masters for cinemas, including North America, and for distribution on Netflix, Amazon and MEGOGO.',
      'Golden Dzyga 2021: Best Visual Effects nomination.',
    ],
  },
  {
    role: 'Teaching assistant', place: 'Norway', from: 2023, to: 2024, lane: 1,
    notes: ['Information & Media Production at an upper secondary school in Northern Norway: one-on-one mentoring and workshops on technical tools and software.'],
  },
  {
    role: 'Go mentorship', place: 'Foxminded', from: 2025, to: 2026, lane: 1,
    notes: ['Go Development, Advanced Mentorship Program. Before it, an online programme in backend development in Go, 2022 – 2024.'],
  },
  {
    role: 'Founder · project lead', short: 'Project lead', place: 'Synaply', from: 2026, to: 2026, now: true, lane: 2, key: true,
    notes: ['AI-powered language-learning platform for schools. Two school pilots so far.'],
  },
];

export const milestones: Milestone[] = [
  { year: 2015, text: '<em>Winter on Fire</em>', lane: 2 },
  { year: 2021, text: 'Golden Dzyga nomination', lane: 1 },
  { year: 2022, text: 'Move to Norway', lane: 1 },
];

export const methods = ['Agile', 'Scrum', 'Kanban'];

export interface SkillGroup {
  title: string;
  items: { text: string; level?: string; todo?: boolean }[];
}

// Skills as proof: each skill points at a case on /work. Numbers and wording only from `projects` below.
export interface SkillProof {
  title: string;
  text: string;
  big: string; // the case number, shown in accent
  label: string;
  project: number; // index in `projects`
}

export const skillProofs: SkillProof[] = [
  { title: 'Scope & schedules', text: 'Parallel workstreams, one shared plan', big: '8', label: 'projects in parallel', project: 0 },
  { title: 'Budgets', text: 'Plan, forecast, actual', big: '−50%', label: 'VFX budget', project: 2 },
  { title: 'Risk', text: 'Risk management and recovery plans', big: '100%', label: 'rescue projects on time', project: 1 },
  { title: 'Stakeholders', text: 'One point of contact; pilots to win a sceptic over', big: '~$60K', label: 'saved after a pilot', project: 3 },
  { title: 'Vendors & teams', text: 'Freelancers and vendor companies, briefs, contracts, mentoring', big: '4 years', label: 'repeat clients, no tender', project: 0 },
];

// Three cards under the proof rows: tools (chips), technical (accent card), languages (thin row).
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
      { text: '<b>Code</b> Go and APIs' },
      { text: '<b>AI</b> coding agents, LLM APIs' },
    ],
  },
  {
    title: 'Languages',
    items: [
      { text: 'Ukrainian', level: 'Native' },
      { text: 'Russian', level: 'Native' },
      { text: 'English', level: 'Working' },
    ],
  },
];

// ── Work ────────────────────────────────────────────────────────────

export const workLead = 'Projects I’ve led, products I’ve built, films I’ve worked on.';

export interface Project {
  title: string; // may contain <em>
  meta: string;
  facts?: string[][]; // [number, label] row on the featured case
  context: string;
  did: string;
  result: string;
  big: string; // headline number on the card
  summary: string; // short card text
  tags: string[]; // PM keywords recruiters scan for
  featured?: boolean;
  role?: string;
}

export const projects: Project[] = [
  {
    title: 'Post-production management on the producer’s side',
    meta: 'MOVIESTIME',
    context: 'Producers contracted shooting, editing, VFX and colour separately, with no shared plan, and paid for it in rework and overruns.',
    did: 'Launched a new service in Ukraine: one person on the producer’s side who scopes the work, designs the pipeline, assembles the vendor team and runs delivery through to release.',
    result: 'Up to 8 projects in parallel: feature films, commercials and music videos. Dozens of commercials in the first year alone. For four years clients gave me all their projects without a tender.',
    big: '8 in parallel',
    summary: 'A new service in Ukraine: one person who plans the work, assembles the vendors and runs delivery. Up to 8 projects at once, four years of repeat clients without a tender.',
    tags: ['new service', 'vendor teams'],
  },
  {
    title: 'Rescue projects',
    meta: 'MOVIESTIME',
    context: 'About half of our projects came with near-impossible deadlines and budgets too small to hand everything to big, fast studios.',
    did: 'Ran normally sequential stages in parallel and split work by complexity and cost: simple tasks to smaller vendors, complex ones to premium studios.',
    result: 'Every rescue project reached release on time.',
    big: '100% on time',
    summary: 'About half of our projects came with near-impossible deadlines and small budgets. I ran stages in parallel and split work by complexity and cost. All were released on time.',
    tags: ['risk', 'deadlines'],
  },
  {
    title: 'Halving a VFX budget', // the film must not be named in this case (2026-12-08)
    meta: 'MOVIESTIME',
    facts: [['−50%', 'VFX budget'], ['~90%', 'of shots moved'], ['On time', 'delivery']],
    context: 'On a feature film, the VFX vendor quoted simple fixes as brand-new shots.',
    did: 'Found the cause: lost project files. Brought the client a quote about three times lower.',
    result: 'The client switched vendors and got the film on time, for half the VFX budget or less.',
    big: '½',
    summary: 'Found why the vendor quoted simple fixes as new shots, moved about 90% of the work to a vendor about three times cheaper, delivered on time.',
    tags: ['budget', 'root cause', 'vendor negotiation', 'stakeholders'],
    featured: true,
    role: 'My role: post-production project manager and VFX producer',
  },
  {
    title: 'A new colour grading workflow, piloted on one scene',
    meta: 'MOVIESTIME',
    context: 'Finishing in a cinema with a projector was expensive, and a co-producer didn’t trust any other way.',
    did: 'Proposed finishing most of the film on a calibrated monitor and only the final pass in the cinema, and tested it on a single scene first.',
    result: 'The co-producer agreed, it became the studio standard, and it saved about $60,000 across 10+ feature films.',
    big: '~$60K',
    summary: 'A sceptical co-producer agreed after a test on a single scene. The workflow became the studio standard and saved about $60,000 across 10+ feature films.',
    tags: ['pilot', 'stakeholders'],
  },
  {
    title: 'Remote studio before the pandemic',
    meta: 'MOVIESTIME',
    context: 'Terabytes of footage, several films at once, and clients who needed source files fast.',
    did: 'Built a hybrid storage setup with a full cloud backup and moved reviews and delivery online.',
    result: 'Storage costs down 71%; source footage delivered to clients in about three minutes instead of a day.',
    big: '−71%',
    summary: 'Hybrid storage with a full cloud backup, reviews and delivery online. Storage costs down 71%; source footage delivered to clients in about three minutes instead of a day.',
    tags: ['process', 'remote teams'],
  },
];

export interface Film {
  title: string;
  year: number;
  short?: string; // plain-language role under the poster
  role: string | null; // exact IMDb credits, shown as a tooltip; null → <TODO> in content.md
  note?: string; // next to the year
  badge?: string; // small label on the poster
  highlight?: { title: string; text: string }; // big card above the grid
  earlier?: boolean; // not in the grid, listed in the “Earlier” line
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
    badge: 'Golden Dzyga nominee',
    highlight: { title: 'Golden Dzyga nomination', text: 'Best Visual Effects · <em>Toloka</em> · 2021' },
    poster: pToloka,
  },
  { title: 'Eastman', year: 2019, short: 'Editor · VFX & finishing', role: `${PM} · VFX producer · ${OE} · film editor`, poster: pEastman },
  { title: 'Anton', year: 2019, short: 'VFX & finishing lead', role: `${PM} · VFX producer · DI producer · ${OE}`, poster: pAnton },
  { title: 'Taras. Homecoming', year: 2019, short: 'VFX & finishing lead', role: `${PM} · VFX producer · ${OE}`, poster: pTaras },
  { title: '11 Children from Morshyn', year: 2018, short: 'VFX & finishing lead', role: `${PM} · VFX producer · ${OE}`, poster: pMorshyn },
  {
    title: '#Selfieparty',
    year: 2016,
    short: 'Editor · VFX & finishing',
    note: 'freelance',
    role: `${PM} · VFX producer · DI producer · ${OE} · film editor`,
    poster: pSelfieparty,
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

export const synaply = {
  meta: 'Software · 2026 → now · Founder · project lead',
  status: 'Second pilot running',
  tagline: 'AI-powered language-learning platform for schools',
  stages: [['Spring 2026', 'Pitch → pilot 1'], ['Summer 2026', 'Rebuild from feedback'], ['Sep 2026', 'Pilot 2, running']],
  paragraphs: [
    'I ran Synaply as a project from the first conversation to a working service. I pitched it to a school principal and the next day had two classes for a pilot. After that spring pilot I rebuilt the product over the summer based on what teachers and students told me. A second pilot with the new version has been running since September 2026, with feedback after every session and fixes shipped right away.',
    'Students get AI feedback in their own native language; teachers get classes, assignments and reports.',
  ],
  howIRanIt:
    'Built solo: a PRD, a backlog with definitions of done and a decision log, then design and development with AI coding agents. The code is private; I’m happy to walk through it on request.',
  stack: ['PRD', 'Pilots', 'AI coding agents'],
  url: links.synaply,
};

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
  storySet: { img: gStorySet, alt: 'Stanislav Tolmachov on a film set, next to a table with a monitor and a laptop', caption: 'On set, playback, sound studio', pos: '55% 50%' },
  // Small working shots under storySet in the studio chapter.
  storyStrip: [
    { img: gDovbush, alt: 'With a laptop at the playback table, crew around', pos: '50% 50%' },
    { img: gPostmodern, alt: 'With colleagues in a sound studio', pos: '50% 50%' },
    { img: gLuxFm, alt: 'Working on a laptop on set, two people watching the screen', pos: '45% 50%' },
  ],
  storyNorway: { img: hSnowmobile, alt: 'On a snowmobile by a fjord', caption: 'Northern Norway, 2024', pos: '50% 50%' },
  // Screen from the Synaply v2 design (demo data); the Ukrainian page has its own version.
  storySynaply: { img: synaplyFeedback, alt: 'Synaply screen: a sentence in Norwegian with a word order mistake, explained in English', caption: 'Synaply, new design: mistakes explained in the student’s own language' },
};

// Home poster strip: the best-known titles, newest PM work first after the two headliners.
export const homePosters = ['Winter on Fire: Ukraine’s Fight for Freedom', 'Toloka', 'Anton', 'Eastman', 'Egregor', 'Umbrella Sky', 'Let It Snow', 'Taras. Homecoming']
  .map((t) => films.find((f) => f.title === t))
  .filter((f): f is Film & { poster: ImageMetadata } => Boolean(f?.poster));
