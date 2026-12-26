import { eventConfig } from '../../config/event.config';
import { useCountdown } from '../../hooks/useCountdown';
import { useLanguage } from '../../lib/language';
import { Reveal } from '../ui/Reveal';
import { RollingNumber } from '../ui/RollingNumber';
import { Section } from '../ui/Section';

export function Countdown() {
  const { heading, units, finished } = useLanguage().text.countdown;
  const left = useCountdown(eventConfig.startsAt);
  const items = [
    { value: left.days, label: units.days },
    { value: left.hours, label: units.hours },
    { value: left.minutes, label: units.minutes },
    { value: left.seconds, label: units.seconds },
  ];

  return (
    <Section heading={left.finished ? finished : heading} className="bg-night/45">
      {!left.finished && (
        <Reveal delay={0.15} className="mt-14">
          <dl className="mx-auto grid max-w-4xl grid-cols-4 divide-x divide-gold/25 border-y border-gold/25" role="timer">
            {items.map(({ value, label: [one, other] }) => (
              <div key={other} className="flex flex-col-reverse items-center py-7 sm:py-10">
                <dt className="mt-2 text-[0.8125rem] text-muted sm:text-base">{value === 1 ? one : other}</dt>
                <dd className="font-digits text-[clamp(3.25rem,15vw,8.5rem)]">
                  <RollingNumber value={value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}
    </Section>
  );
}
