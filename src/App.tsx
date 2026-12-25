import { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router';
import { Brand } from './components/Brand/Brand';
import { Container } from './components/Container/Container';
import { projects } from './data/projects';
import { Gallery } from './pages/Gallery';
import { ProjectPage } from './pages/ProjectPage';

const siteTitle = 'AI PROJECTS — YUKI WORKS';

function NotFound() {
  return (
    <>
      <header>
        <Brand />
      </header>
      <main className="mt-14">
        <h1 tabIndex={-1} className="text-5xl font-medium tracking-[-0.03em] outline-none">
          Page not found
        </h1>
        <Link
          to="/"
          className="mt-6 inline-block text-lg underline underline-offset-4 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          See all works
        </Link>
      </main>
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const lastPath = useRef(pathname);

  const path = pathname.replace(/\/+$/, '');
  const project = projects.find(({ slug }) => path === `/works/${slug}`);

  useEffect(() => {
    document.title = project
      ? `${project.title} — YUKI WORKS`
      : path === ''
        ? siteTitle
        : 'Page not found — YUKI WORKS';

    if (lastPath.current === pathname) return; // First load: leave focus and scroll alone.
    lastPath.current = pathname;
    // Back and forward keep the browser's restored scroll position.
    if (navigationType !== 'POP') window.scrollTo(0, 0);
    document.querySelector('h1')?.focus({ preventScroll: true });
  }, [path, pathname, project, navigationType]);

  return (
    <Container size="full" className="py-6 sm:py-8">
      {project ? <ProjectPage key={project.slug} project={project} /> : path === '' ? <Gallery /> : <NotFound />}
    </Container>
  );
}
