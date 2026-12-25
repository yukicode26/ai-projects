import type { Project } from '../data/projects';

type ProjectImageProps = {
  project: Project;
  /** Load immediately, for images in the opening view. */
  priority?: boolean;
  className?: string;
};

/** Screenshot, or the temporary placeholder when a project has none. */
export function ProjectImage({ project, priority = false, className = '' }: ProjectImageProps) {
  if (!project.image) {
    return (
      <div className="flex size-full items-center justify-center text-sm text-muted">
        Screenshot to come
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`Screenshot of ${project.title}`}
      width={1440}
      height={900}
      loading={priority ? 'eager' : 'lazy'}
      className={`size-full object-cover object-top ${className}`}
    />
  );
}
