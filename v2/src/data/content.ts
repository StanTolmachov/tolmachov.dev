// Content object for the page views, built from site.ts.
import * as en from './site';

const PM_PREFIX = 'Post-production project manager';

function build() {
  return {
    person: en.person,
    links: en.links,
    socials: en.socials,
    heroValue: en.heroValue,
    availability: en.availability,
    heroEntry: en.heroEntry,
    heroRoles: en.heroRoles,
    numbers: en.numbers,
    tools: en.tools,
    methods: en.methods,
    testimonials: en.testimonials,
    projects: en.projects,
    studio: en.studio,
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
    chapters: en.chapters,
    storyClosing: en.storyClosing,
    storyAvailability: en.storyAvailability,
    milestones: en.milestones,
    skillProofs: en.skillProofs,
    skills: en.skills.map((g) => ({ title: g.title, items: g.items.map((it) => it.text) })),
    lifeLead: en.lifeLead,
    hobbies: en.hobbies,
    gallery: en.gallery,
    photos: en.photos,
    descriptions: {
      home: 'Stanislav Tolmachov, product & project manager in Norway. 13 years in film post-production, now founder of Synaply. Open to project manager roles in software teams. Projects, filmography and what clients say.',
      story: 'From editor to project manager in film, and now into tech: post-production in Kyiv, my own studio MOVIESTIME, then Norway and Synaply.',
      life: 'Outside work: karting, Formula 1, cycling, snowboarding, snowmobiles, jet skis, skydiving and hiking. Plus photographs from film sets and premieres.',
      notFound: 'This page does not exist.',
    },
  };
}

export const content = build();
