import { useLanguage } from '../../lib/language';
import { OrnamentCorners, OrnamentDivider } from '../ui/Ornament';
import { InView } from '../ui/InView';
import { Words } from '../ui/Words';

export function Invitation() {
  const { invitation } = useLanguage().text;
  return (
    <section className="relative overflow-hidden p-3 sm:p-6">
      <InView className="draw-in relative px-6 py-28 text-center sm:py-36">
        <OrnamentCorners />
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-[clamp(2.2rem,11.5vw,2.8rem)] sm:text-6xl"><Words text={invitation.heading} /></h2>
          <OrnamentDivider className="my-9" />
          {invitation.paragraphs.map((paragraph, index) => (
            <p key={index} className="mt-6 text-[1.125rem] font-normal leading-[1.8] text-pretty text-cocoa/85 sm:text-xl sm:leading-[1.8]">
              <Words text={paragraph} step={0.025} />
            </p>
          ))}
        </div>
      </InView>
    </section>
  );
}
