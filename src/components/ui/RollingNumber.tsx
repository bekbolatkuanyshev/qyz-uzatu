import { useEffect, useRef } from 'react';

function Digit({ value }: { value: string }) {
  const previous = useRef(value);
  const old = previous.current;
  useEffect(() => {
    previous.current = value;
  }, [value]);
  return (
    <span className="relative inline-block w-[0.6em] overflow-hidden text-center">
      {old !== value && <span key={`out-${value}`} className="digit-out gold-digit absolute inset-0">{old}</span>}
      <span key={value} className={`gold-digit block ${old !== value ? 'digit-in' : ''}`}>{value}</span>
    </span>
  );
}

/** Each digit rolls only when it changes. */
export function RollingNumber({ value }: { value: number }) {
  const text = String(value).padStart(2, '0');
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="flex justify-center">
        {text.split('').map((digit, index) => <Digit key={text.length - index} value={digit} />)}
      </span>
    </>
  );
}
