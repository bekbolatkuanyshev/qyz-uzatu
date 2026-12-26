import { motion } from 'framer-motion';
import { eventConfig } from '../../config/event.config';
import { formatEventDate } from '../../lib/date';
import { useLanguage } from '../../lib/language';
import { BackgroundVideo } from '../BackgroundVideo';
import { ButtonLink } from '../ui/Button';
import { Ornament } from '../ui/Ornament';


const rise = (order: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.1 + order * 0.1, ease: [0.22, 0.7, 0.25, 1] as [number, number, number, number] },
});

export function Hero() {
  const { text } = useLanguage();
  const { hero } = text;
  const date = formatEventDate(eventConfig.startsAt, text.months);
  return (
    <section id="home" className="relative flex min-h-svh flex-col justify-end overflow-hidden px-5 pt-40 pb-9 landscape:justify-center landscape:pt-28 landscape:pb-14">
      <BackgroundVideo />
      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center landscape:items-start landscape:text-left">
        <Ornament draw className="hidden w-20 text-bronze landscape:block" />
        <motion.p {...rise(0)} className="max-w-[19rem] landscape:mt-7 text-[0.8125rem] leading-relaxed font-medium tracking-[0.14em] text-balance text-night/80 uppercase sm:max-w-none">
          {hero.label}
        </motion.p>
        <motion.h1 {...rise(1)} className="gold-text gold-sweep bronze-text mt-1 font-display text-[clamp(3.5rem,20vw,9rem)] landscape:-ml-[0.06em] landscape:text-[clamp(3.4rem,9.5vw,9rem)] whitespace-nowrap">
          {text.title}
        </motion.h1>
        <motion.p {...rise(2)} className="mt-1 font-display text-[2.75rem] text-night sm:text-6xl">
          {text.bride}
        </motion.p>
        <motion.p {...rise(3)} className="mt-5 flex items-center gap-5 text-base font-medium text-night/85">
          <span>{date.day}</span>
          <span className="h-5 w-px bg-gold" aria-hidden="true" />
          <span className="uppercase tracking-[0.08em]">{date.month}</span>
          <span className="h-5 w-px bg-gold" aria-hidden="true" />
          <span>{date.year}</span>
        </motion.p>
        <motion.p {...rise(4)} className="mt-5 max-w-md text-[1.0625rem] leading-relaxed font-normal text-pretty text-night/75">
          {hero.subtitle}
        </motion.p>
        <motion.div {...rise(5)} className="mt-7">
          <ButtonLink variant="gold" href="#rsvp" className="sheen">{hero.cta}</ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
