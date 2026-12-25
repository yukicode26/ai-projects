export type Project = {
  /** Two-digit display number, also the catalogue order. */
  number: string;
  /** Used in the detail page address: /works/<slug>. */
  slug: string;
  title: string;
  category: string;
  url: string;
  /** Path under public/. Omit to show the temporary placeholder. */
  image?: string;
  concept: string;
  role: string;
  aiCollaboration: string;
  technologies: string[];
};

/** Every project shares this base. */
const base = ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Storybook'];

/**
 * Newest first. Run `npm run capture` to refresh screenshots from the live sites.
 * Check role, AI and technology claims against project records before changing them.
 */
export const projects: Project[] = [
  {
    number: '10',
    slug: 'unwritten',
    title: 'UNWRITTEN',
    category: 'Interactive typography',
    url: 'https://unwritten.yukicode26.workers.dev/',
    image: '/projects/unwritten.jpg',
    concept:
      'An interactive typography piece. A word waits on black water. Touch it and the ink turns wet: it stretches, bleeds red, then dries and pulls itself back into shape.',
    role: 'I set the brief in BEFORE FORM, chose and approved the starting creative direction, and gave final creative approval.',
    aiCollaboration:
      'Claude Haiku 5.5, working through BEFORE FORM, proposed three early directions, which shaped a first prototype. An AI coding agent then built and tested the final piece as a separate work.',
    technologies: [...base, 'WebGL2', 'Web Workers'],
  },
  {
    number: '09',
    slug: 'before-form',
    title: 'BEFORE FORM',
    category: 'Creative workspace',
    url: 'https://before-form.yukicode26.workers.dev/',
    image: '/projects/before-form.jpg',
    concept:
      'A workspace that turns an early idea into an approved developer brief. Explore directions, lock what works, remix the rest, then hand it over. The public demo uses simulated AI responses.',
    role: 'As creative director, I reviewed and approved the work in stages. I then tested it with the real UNWRITTEN brief and approved the Remix and Handoff steps.',
    aiCollaboration:
      'An AI coding agent built the application in stages. Claude Haiku 5.5 generated and refined creative directions in three approved live requests. Live AI is switched off in the public version.',
    technologies: [...base, 'React Aria', 'Claude API'],
  },
  {
    number: '08',
    slug: 'uncommon-form',
    title: 'UNCOMMON FORM',
    category: 'Fashion editorial',
    url: 'https://uncommon-form.yukicode26.workers.dev/',
    image: '/projects/uncommon-form.jpg',
    concept:
      'An editorial website for a fictional independent Melbourne fashion label, with oversized red type, an interactive lookbook and photography that moves with the scroll.',
    role: 'I selected RAW FORM from nine prototypes, supplied the campaign images and a visual reference, and approved the final design, functionality and motion.',
    aiCollaboration:
      'Codex and Claude both contributed prototypes, and the chosen direction came from Claude’s revised set. The campaign images are AI-generated.',
    technologies: [...base, 'React Aria'],
  },
  {
    number: '07',
    slug: 'fake-fluent',
    title: 'FAKE FLUENT',
    category: 'Language learning',
    url: 'https://fake-fluent.yukicode26.workers.dev/',
    image: '/projects/fake-fluent.jpg',
    concept:
      'A Japanese learning app for the confidently confused. Unwrap a rice ball to reveal one of forty short everyday phrases, with hiragana, romaji, device speech and jokes.',
    role: 'The concept was inspired by my perspective as a native Japanese speaker. I approved the curriculum and checked the audio by ear. I also chose the creative direction and approved the final design.',
    aiCollaboration:
      'Codex explored seven concepts and Claude explored three. I chose Claude’s One Rice Ball. An AI coding agent then built and tested the approved design.',
    technologies: [...base, 'Web Speech API'],
  },
  {
    number: '06',
    slug: 'other-space',
    title: 'OTHER SPACE',
    category: 'Contemporary art gallery',
    url: 'https://other-space.yukicode26.workers.dev/',
    image: '/projects/other-space.jpg',
    concept:
      'A fictional contemporary art gallery imagined in Melbourne. Two interactive artworks invite visitors to answer a giant telephone and to release a borrowed cloud.',
    role: 'I chose the Beautifully Strange direction from seven explorations, and approved the final design, functionality and interactions.',
    aiCollaboration:
      'An AI coding agent developed the explorations and built the site. The artwork images were made with an AI image generation tool. The site itself runs no AI.',
    technologies: [...base, 'React Router'],
  },
  {
    number: '05',
    slug: 'meridian',
    title: 'MERIDIAN',
    category: 'Invoice dashboard',
    url: 'https://meridian-dashboard.yukicode26.workers.dev/',
    image: '/projects/meridian.jpg',
    concept:
      'An invoice dashboard for a fictional studio. Create, issue and track invoices, with overview figures and a chart drawn from the same records. All data is fictional.',
    role: 'I approved the Meridian direction and the technical plan before the build, then gave final visual and functional approval.',
    aiCollaboration:
      'An AI coding agent built the dashboard to the approved plan, and tested its calculations, keyboard use and accessibility.',
    technologies: [...base, 'React Router', 'React Aria', 'SVG'],
  },
  {
    number: '04',
    slug: 'odd-bean',
    title: 'ODD BEAN',
    category: 'Coffee storefront',
    url: 'https://odd-bean.yukicode26.workers.dev/',
    image: '/projects/odd-bean.jpg',
    concept:
      'An online store for a fictional Melbourne coffee brand. Six coffees each have their own odd shape, with a working bag, a brew guide and a demo checkout that takes no real orders.',
    role: 'I chose one of three concepts and asked for a more adventurous version, which became Odd Shapes. After comparing two later alternatives, I returned to it.',
    aiCollaboration:
      'An AI coding agent proposed the concepts, created the packaging artwork as original SVG, and built and tested the store.',
    technologies: [...base, 'React Router', 'React Aria', 'SVG'],
  },
  {
    number: '03',
    slug: 'void-and-form',
    title: 'VOID & FORM',
    category: 'Architecture portfolio',
    url: 'https://void-and-form.yukicode26.workers.dev/',
    image: '/projects/void-and-form.jpg',
    concept:
      'A portfolio for a fictional Melbourne architecture studio. Its sculptural brutalism pairs monumental condensed type with concrete and strong contrast.',
    role: 'I asked for a new direction when the first version felt too close to FORM & FIELD, then approved the redesign.',
    aiCollaboration:
      'An AI coding agent built the site, then reworked its composition, type and photography after my feedback. The photographs are licensed reference images from Unsplash.',
    technologies: [...base, 'React Router'],
  },
  {
    number: '02',
    slug: 'after-signal',
    title: 'AFTER SIGNAL',
    category: 'Music event',
    url: 'https://after-signal.yukicode26.workers.dev/',
    image: '/projects/after-signal.jpg',
    concept:
      'A website for a fictional underground electronic music gathering in Naarm, Melbourne, on 12 December 2026. Explore the lineup, filter the programme and preview demo tickets.',
    role: 'I set the brief for a fictional, accessible, demo-only festival site, and approved the final design.',
    aiCollaboration:
      'An AI coding agent built the site from my existing design system, created its original SVG artwork, and tested its layout and accessibility.',
    technologies: [...base, 'React Aria', 'SVG'],
  },
  {
    number: '01',
    slug: 'form-and-field',
    title: 'FORM & FIELD',
    category: 'Architecture and interiors',
    url: 'https://form-and-field.yukicode26.workers.dev/',
    image: '/projects/form-and-field.jpg',
    concept:
      'A website for a fictional Melbourne architecture and interiors studio, with thoughtful spaces, quietly made. It was an early trial of my AI-assisted development workflow.',
    role: 'I ran the project as a trial of the workflow and approved the final design.',
    aiCollaboration:
      'An AI coding agent built and tested the site, reusing four components from my design system. The photographs are licensed reference images from Pexels.',
    technologies: base,
  },
];
