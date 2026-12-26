import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

const BASE =
  'inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-full px-8 text-base font-semibold ' +
  'transition duration-300 active:scale-[.98] disabled:pointer-events-none disabled:opacity-60 bronze-surface text-ivory hover:brightness-110';

interface Common {
  className?: string;
  children: ReactNode;
}

export function ButtonLink({ className = '', ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`${BASE} ${className}`} {...rest} />;
}

export function Button({ className = '', ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`${BASE} ${className}`} {...rest} />;
}
