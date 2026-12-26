import { useLanguage } from '../lib/language';

const OPTIONS = [
  { code: 'kk', label: 'ҚАЗ', name: 'Қазақша' },
  { code: 'en', label: 'EN', name: 'English' },
] as const;

/** Sits in the corner of the first screen and scrolls away with it. */
export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  return (
    <div role="group" aria-label="Тіл / Language" className="absolute top-4 right-4 z-10 flex rounded-full bg-champagne/90 ring-1 ring-white/70 p-0.5 sm:top-6 sm:right-6">
      {OPTIONS.map(({ code, label, name }) => {
        const active = code === language;
        return (
          <button key={code} type="button" lang={code} aria-label={name} aria-pressed={active} onClick={() => setLanguage(code)}
            className="group grid h-11 min-w-12 cursor-pointer place-items-center rounded-full p-1">
            <span className={`grid size-full place-items-center rounded-full px-2.5 text-[0.8125rem] font-semibold transition-colors duration-300 ${active ? 'bg-coffee text-ivory' : 'text-cocoa group-hover:text-bronze'}`}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
