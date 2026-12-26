import { useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
}

/** Adds `is-seen` once the block is on screen; the CSS in index.css draws lines, corners and fields from there. */
export function InView({ children, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  return (
    <div ref={ref} className={`${className} ${seen ? 'is-seen' : ''}`}>
      {children}
    </div>
  );
}
