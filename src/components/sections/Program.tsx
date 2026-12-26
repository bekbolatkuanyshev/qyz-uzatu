import { useInView } from 'framer-motion';
import { DoorOpen, Gem, HeartHandshake, Music, type LucideIcon } from 'lucide-react';
import { useRef } from 'react';
import { eventConfig, type ProgramIcon, type ProgramItem } from '../../config/event.config';
import { useLanguage } from '../../lib/language';
import { Section } from '../ui/Section';

const ICONS: Record<ProgramIcon, LucideIcon> = {
  welcome: DoorOpen,
  ceremony: Gem,
  wishes: HeartHandshake,
  party: Music,
};

/** Lights up as the guest scrolls to it, then sends the gold line on to the next hour. */
function ProgramStep({ time, icon }: ProgramItem) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -28% 0px' });
  const { title, description } = useLanguage().text.program.items[icon];
  const Icon = ICONS[icon];
  return (
    <li ref={ref} className={`step group relative flex gap-6 pb-14 last:pb-0 sm:gap-10 ${seen ? 'is-seen' : ''}`}>
      <span aria-hidden="true" className="absolute top-16 bottom-2 left-7 w-px bg-gold/15 group-last:hidden">
        <span className="step-line block size-full bg-linear-to-b from-gold-light to-gold/50" />
      </span>
      <span className="step-icon grid size-14 shrink-0 place-items-center rounded-full border border-gold/50 text-gold">
        <Icon size={22} strokeWidth={1.4} aria-hidden="true" />
      </span>
      <div className="step-text">
        <p className="font-digits text-[2.75rem] text-gold-light sm:text-5xl">{time}</p>
        <h3 className="mt-3 text-xl leading-snug font-semibold text-ivory">{title}</h3>
        <p className="mt-2 leading-relaxed text-pretty text-muted">{description}</p>
      </div>
    </li>
  );
}

export function Program() {
  const { heading } = useLanguage().text.program;
  return (
    <Section id="program" heading={heading} className="bg-surface/65">
      <ol className="mx-auto mt-16 max-w-2xl">
        {eventConfig.program.map((item) => <ProgramStep key={item.time} {...item} />)}
      </ol>
    </Section>
  );
}
