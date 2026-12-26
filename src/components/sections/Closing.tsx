import { eventConfig } from '../../config/event.config';
import { formatEventDate } from '../../lib/date';
import { useLanguage } from '../../lib/language';
import { Ornament } from '../ui/Ornament';
import { InView } from '../ui/InView';
import { Reveal } from '../ui/Reveal';
import { Words } from '../ui/Words';

export function Closing() {
  const { closing, title, hosts, months } = useLanguage().text;
  const date = formatEventDate(eventConfig.startsAt, months);
  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden px-5 text-center">
      <div className="closing-shade absolute inset-0 -z-10" aria-hidden="true" />
      <InView className="draw-in mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center py-28">
        <Ornament className="w-20 text-gold sm:w-24" />
        <h2 className="mt-9 font-display text-[clamp(2.4rem,12.5vw,7rem)] text-balance"><Words text={closing.heading} wordClassName="gold-text" step={0.11} /></h2>
        <Reveal delay={0.4}>
        <p className="mt-8 font-display text-[2rem] text-ivory sm:text-4xl">
          {closing.regards}
          <br />
          {hosts}
        </p>
        </Reveal>
      </InView>
      <footer className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-2 border-t border-gold/25 py-8 text-[0.9375rem] text-muted sm:flex-row">
        <p>{date.day} {date.month} {date.year}</p>
        <p className="font-display text-2xl text-ivory">{title}</p>
        <p>© {date.year}</p>
      </footer>
    </section>
  );
}
