import { useLanguage } from '../../lib/language';
import { OrnamentCorners, OrnamentDivider } from '../ui/Ornament';
import { SilkBackground } from '../SilkBackground';
import { InView } from '../ui/InView';
import { Words } from '../ui/Words';

export function Invitation() {
  const { invitation } = useLanguage().text;
  return (
    <section className="relative isolate overflow-hidden bg-ivory p-3 text-night sm:p-6">
      <SilkBackground tone="ivory" scope="section" />
      <div className="absolute inset-0 -z-10 bg-ivory/40" aria-hidden="true" />
      <InView className="draw-in relative px-6 py-28 text-center sm:py-36">
        <OrnamentCorners />
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-[clamp(2.2rem,11.5vw,2.8rem)] sm:text-6xl"><Words text={invitation.heading} /></h2>
          <OrnamentDivider className="my-9" />
          {invitation.paragraphs.map((paragraph, index) => (
            <p key={index} className="mt-6 text-[1.125rem] font-normal leading-[1.8] text-pretty text-night/80 sm:text-xl sm:leading-[1.8]">
              <Words text={paragraph} step={0.025} />
            </p>
          ))}
        </div>
      </InView>
    </section>
  );
}
