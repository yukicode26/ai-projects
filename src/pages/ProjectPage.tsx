import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { Brand } from '../components/Brand/Brand';
import { ExternalLink } from '../components/ExternalLink';
import { ProjectImage } from '../components/ProjectImage';
import { projects, type Project } from '../data/projects';

const linkStyles =
  'transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary';

function Detail({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="border-t border-border pt-4">
      <h2 className="text-lg font-medium">{heading}</h2>
      <div className="mt-3 max-w-[60ch] leading-relaxed text-soft">{children}</div>
    </section>
  );
}

export function ProjectPage({ project }: { project: Project }) {
  const { number, title, category, url, concept, role, aiCollaboration, technologies } = project;
  const index = projects.findIndex(({ slug }) => slug === project.slug);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <>
      <header className="flex items-center justify-between">
        <Brand />
        <Link to="/" className={`py-1 ${linkStyles}`}>
          All works
        </Link>
      </header>

      <main className="mt-10 grid gap-x-6 gap-y-10 lg:mt-14 lg:grid-cols-3">
        <div className="lg:col-span-3">
          <h1 tabIndex={-1} className="text-[clamp(2.5rem,5.5vw,6rem)] leading-[0.95] font-medium tracking-[-0.04em] outline-none">
            {title}
          </h1>
          <p className="mt-4 flex gap-4 text-lg text-muted">
            <span className="tabular-nums">{number}</span>
            {category}
          </p>
        </div>

        <div className="aspect-[8/5] overflow-hidden border border-border bg-surface lg:col-span-2">
          <ProjectImage project={project} priority />
        </div>

        <div className="flex flex-col justify-between gap-8">
          <Detail heading="Concept">
            <p>{concept}</p>
          </Detail>
          <ExternalLink href={url} context={`for ${title}`} className="self-start text-lg">
            Live site
          </ExternalLink>
        </div>

        <Detail heading="My role">
          <p>{role}</p>
        </Detail>
        <Detail heading="AI collaboration">
          <p>{aiCollaboration}</p>
        </Detail>
        <Detail heading="Technologies">
          <ul role="list">
            {technologies.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </Detail>
      </main>

      <nav aria-label="Other works" className="mt-16 flex justify-between gap-6 border-t border-border pt-6">
        {previous && (
          <Link to={`/works/${previous.slug}`} className={linkStyles}>
            <span className="block text-sm text-muted">Previous</span>{' '}
            {previous.title}
          </Link>
        )}
        {next && (
          <Link to={`/works/${next.slug}`} className={`ml-auto text-right ${linkStyles}`}>
            <span className="block text-sm text-muted">Next</span>{' '}
            {next.title}
          </Link>
        )}
      </nav>
    </>
  );
}
