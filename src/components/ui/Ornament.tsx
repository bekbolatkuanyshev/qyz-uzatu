import { eventConfig } from '../../config/event.config';

/** Қошқар мүйіз: one horn, mirrored. */
const HORN = 'M60 74 C60 46 68 16 90 16 C106 16 113 29 110 41 C107 53 94 56 88 49 C83 43 87 35 93 37';
const LEAF = 'M60 4 L66 13 L60 22 L54 13 Z';

interface Props {
  className?: string;
  /** Draws itself once on load. */
  draw?: boolean;
}

export function Ornament({ className = '', draw = false }: Props) {
  if (!eventConfig.showOrnaments) return null;
  return (
    <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"
      className={`${draw ? 'ornament-draw' : ''} ${className}`}>
      <path pathLength={1} d={HORN} />
      <path pathLength={1} d={HORN} transform="matrix(-1 0 0 1 120 0)" />
      <path pathLength={1} d={LEAF} strokeLinejoin="round" />
    </svg>
  );
}

/** Hairline – ornament – hairline. */
export function OrnamentDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 text-gold ${className}`} aria-hidden="true">
      <span className="hairline origin-right h-px w-16 bg-linear-to-r from-transparent to-current opacity-60" />
      <Ornament className="w-9" />
      <span className="hairline origin-left h-px w-16 bg-linear-to-l from-transparent to-current opacity-60" />
    </div>
  );
}

/** Fine frame corner with a small ornament set on its diagonal. */
const CORNERS = ['left-0 top-0', 'right-0 top-0 rotate-90', 'right-0 bottom-0 rotate-180', 'left-0 bottom-0 -rotate-90'];

export function OrnamentCorners() {
  if (!eventConfig.showOrnaments) return null;
  return (
    <>
      {CORNERS.map((position) => (
        <svg key={position} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true"
          className={`pointer-events-none absolute size-24 text-gold sm:size-32 ${position}`}>
          <path pathLength={1} d="M4 98 V16 C4 9 9 4 16 4 H98" />
          <g transform="translate(36 36) rotate(-45) scale(.5) translate(-60 -44)" strokeWidth="2.8">
            <path pathLength={1} d={HORN} />
            <path pathLength={1} d={HORN} transform="matrix(-1 0 0 1 120 0)" />
            <path pathLength={1} d={LEAF} strokeLinejoin="round" />
          </g>
        </svg>
      ))}
    </>
  );
}
