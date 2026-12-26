import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface Props {
  text: string;
  className?: string;
  /** Classes for each word, e.g. gold-text: a gradient must sit on the word that moves. */
  wordClassName?: string;
  /** Seconds between words. */
  step?: number;
}

/** Text that comes into focus word by word. */
export function Words({ text, className = '', wordClassName = '', step = 0.08 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  return (
    <span ref={ref} className={`words block ${seen ? 'is-seen' : ''} ${className}`}>
      {text.split(' ').map((word, index) => (
        <span key={index}>
          <span className={`word ${wordClassName}`} style={{ transitionDelay: `${index * step}s` }}>{word}</span>{' '}
        </span>
      ))}
    </span>
  );
}
