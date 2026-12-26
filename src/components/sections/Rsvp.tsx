import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { useLanguage } from '../../lib/language';
import { RsvpForm } from '../rsvp/RsvpForm';
import { RsvpSuccess } from '../rsvp/RsvpSuccess';
import { InView } from '../ui/InView';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Rsvp() {
  const { rsvp } = useLanguage().text;
  const [sent, setSent] = useState<{ attending: boolean } | null>(null);

  return (
    <Section id="rsvp" heading={rsvp.heading} subtitle={rsvp.subtitle} className="bg-surface/65">
      <Reveal delay={0.1} className="mx-auto mt-12 max-w-xl">
        <InView className="liquid-glass glass-solid rounded-[1.75rem] px-5 py-8 sm:p-11">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={sent ? 'success' : 'form'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              {sent ? (
                <RsvpSuccess attending={sent.attending} onReset={() => setSent(null)} />
              ) : (
                <RsvpForm onSuccess={(attending) => setSent({ attending })} />
              )}
            </motion.div>
          </AnimatePresence>
        </InView>
      </Reveal>
    </Section>
  );
}
