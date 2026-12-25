import type { ReactNode } from 'react';

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  /** Completes the link name for screen readers, such as "for UNWRITTEN". */
  context: string;
  className?: string;
};

export function ExternalLink({ href, children, context, className = '' }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={`group/link inline-block transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${className}`}
    >
      {children} <span className="sr-only">{context} (opens in a new tab)</span>{' '}
      <span
        aria-hidden="true"
        className="inline-block duration-300 motion-safe:transition-transform motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5"
      >
        ↗
      </span>
    </a>
  );
}
