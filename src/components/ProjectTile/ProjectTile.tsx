import { Link } from 'react-router';
import type { Project } from '../../data/projects';
import { ExternalLink } from '../ExternalLink';
import { ProjectImage } from '../ProjectImage';

export type ProjectTileProps = {
  project: Project;
  /** Load the screenshot immediately, for tiles in the opening view. */
  priority?: boolean;
};

/** The tile opens the project's detail page. Only "Live site" leaves the gallery. */
export function ProjectTile({ project, priority }: ProjectTileProps) {
  const { number, slug, title, category, url } = project;

  return (
    <article className="group relative">
      <div className="aspect-[8/5] overflow-hidden border border-border bg-surface transition-colors duration-300 group-hover:border-primary">
        <ProjectImage
          project={project}
          priority={priority}
          className="duration-500 ease-out motion-safe:transition-transform motion-safe:group-hover:scale-[1.025]"
        />
      </div>

      <div className="flex items-baseline gap-4 pt-4">
        <span className="text-sm text-muted tabular-nums">{number}</span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg leading-tight font-medium">
            {/* The link's ::after covers the tile, so the whole tile is clickable. */}
            <Link
              to={`/works/${slug}`}
              className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-primary"
            >
              {title} <span className="sr-only">project details</span>
            </Link>
          </h2>
          <p className="mt-1 text-sm text-muted">{category}</p>
        </div>
        <ExternalLink href={url} context={`for ${title}`} className="relative z-10 -m-2 shrink-0 p-2 text-sm">
          Live site
        </ExternalLink>
      </div>
    </article>
  );
}
