import { Brand } from '../components/Brand/Brand';
import { ProjectTile } from '../components/ProjectTile/ProjectTile';
import { projects } from '../data/projects';

export function Gallery() {
  return (
    // The intro spans two desktop columns, so ten tiles fill four even rows.
    <main className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
      <header className="flex flex-col gap-10 pb-2 md:col-span-2 lg:justify-between lg:pb-0">
        <Brand />
        <div>
          <h1 tabIndex={-1} className="text-[clamp(2.75rem,6.5vw,7.25rem)] leading-[0.95] font-medium tracking-[-0.04em] outline-none">
            AI PROJECTS
          </h1>
          <p className="mt-4 text-lg text-muted lg:mt-6">Selected works in AI-assisted design &amp; development.</p>
        </div>
      </header>

      <ul role="list" className="contents">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <ProjectTile project={project} priority={index < 4} />
          </li>
        ))}
      </ul>
    </main>
  );
}
