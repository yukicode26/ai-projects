import { Link } from 'react-router';

export function Brand() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 py-1 text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <span aria-hidden="true" className="size-2.5 bg-primary" />
      YUKI WORKS
    </Link>
  );
}
