import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

const BASE =
  'inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-full px-8 text-base font-semibold ' +
  'transition duration-300 active:scale-[.98] disabled:pointer-events-none disabled:opacity-60';
const VARIANTS = {
  glass: 'liquid-glass text-ivory hover:bg-gold/20',
  bronze: 'bronze-surface text-ivory hover:brightness-110',
  gold: 'gold-surface text-night hover:brightness-110',
};

interface Common {
  variant?: keyof typeof VARIANTS;
  className?: string;
  children: ReactNode;
}

export function ButtonLink({ variant = 'glass', className = '', ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest} />;
}

export function Button({ variant = 'gold', className = '', ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest} />;
}
