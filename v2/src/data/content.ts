// Content object for the page views, built from site.ts.
import * as en from './site';

const PM_PREFIX = 'Post-production project manager';

function build() {
  const last = en.storyParagraphs[en.storyParagraphs.length - 1];
  return {
    person: en.person,
    links: en.links,
    socials: en.socials,
    heroValue: en.heroValue,
    availability: en.availability,
    numbers: en.numbers,
    tools: en.tools,
    methods: en.methods,
    references: en.references,
    path: en.path,
    workLead: en.workLead,
    projects: en.projects,
    films: en.films.map((f) => {
      const pm = !!f.role && f.role.startsWith(PM_PREFIX);
      return { ...f, pm, rest: pm ? f.role!.replace(`${PM_PREFIX} · `, '') : f.role ?? '' };
    }),
    tvSeries: en.tvSeries,
    clips: en.clips,
    synaply: en.synaply,
    storyPageLead: en.storyPageLead,
    storyLead: en.storyLead,
    storyRoute: en.storyRoute,
    story: {
      paragraphs: [...en.storyParagraphs.slice(0, -1), `${last} ${en.storyCoda}`],
    },
    gantt: en.gantt,
    milestones: en.milestones,
    skillProofs: en.skillProofs,
    skills: en.skills.map((g) => ({ title: g.title, items: g.items.map((it) => (it.level ? `${it.text} — ${it.level.toLowerCase()}` : it.text)) })),
    lifeLead: en.lifeLead,
    hobbies: en.hobbies,
    gallery: en.gallery,
    photos: en.photos,
    homePosters: en.homePosters,
    descriptions: {
      home: 'Stanislav Tolmachov, project manager in Norway. 13 years in film post-production, now founder of Synaply. Open to project manager roles.',
      work: 'Projects I’ve led as a post-production project manager, Synaply, and the films, music videos and commercials I’ve worked on.',
      story: 'How a film editor became a project manager: film post-production in Kyiv, my own studio MOVIESTIME.GROUP, then Norway and Synaply.',
      life: 'Outside work: karting, Formula 1, cycling, snowboarding, snowmobiles, jet skis, skydiving and hiking. Plus photographs from film sets and premieres.',
      notFound: 'This page does not exist.',
    },
  };
}

export const content = build();
