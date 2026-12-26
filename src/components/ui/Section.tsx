import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { Words } from './Words';

interface Props {
  id?: string;
  heading: string;
  subtitle?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, heading, subtitle, className = '', children }: Props) {
  return (
    <section id={id} className={`scroll-mt-16 px-5 py-24 sm:py-32 ${className}`}>
      <div className="relative mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[clamp(2.1rem,11vw,2.9rem)] text-balance text-cocoa sm:text-6xl"><Words text={heading} /></h2>
          {subtitle && (
            <Reveal delay={0.25}>
              <p className="mt-5 text-[1.0625rem] text-pretty text-muted">{subtitle}</p>
            </Reveal>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
