import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useLanguage } from '../../lib/language';

interface Props {
  attending: boolean;
  onReset: () => void;
}

export function RsvpSuccess({ attending, onReset }: Props) {
  const text = useLanguage().text.rsvp;
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: false }), []);

  return (
    <div ref={ref} tabIndex={-1} role="status" className="flex scroll-mt-28 flex-col items-center py-8 text-center outline-none">
      <div className="relative grid size-24 place-items-center">
        <span className="success-ring absolute inset-0 rounded-full border border-gold" aria-hidden="true" />
        <motion.span className="grid size-20 place-items-center rounded-full gold-surface text-night"
          initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, ease: [0.2, 1.3, 0.4, 1] }}>
          <Check size={34} strokeWidth={1.8} className="success-check" aria-hidden="true" />
        </motion.span>
      </div>
      <p className="mt-8 font-display text-5xl text-ivory">{text.thanks}</p>
      <p className="mt-4 max-w-xs text-[1.0625rem] leading-relaxed text-pretty text-muted">{attending ? text.successYes : text.successNo}</p>
      <button type="button" onClick={onReset}
        className="mt-6 min-h-12 cursor-pointer px-4 text-base text-ivory/80 underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold-light">
        {text.again}
      </button>
    </div>
  );
}
