import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../lib/language';
import { Ornament } from './ui/Ornament';

export function Navbar() {
  const { language, setLanguage, text } = useLanguage();
  const { nav } = text;
  const links = [
    { href: '#home', label: nav.home },
    { href: '#program', label: nav.program },
    { href: '#location', label: nav.location },
  ];
  const [open, setOpen] = useState(false);
  const [overPage, setOverPage] = useState(false);

  // Light glass over the bright film, dark glass over the page and behind the open menu.
  const light = !overPage && !open;

  useEffect(() => {
    const onScroll = () => setOverPage(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className={`liquid-glass mx-auto max-w-5xl rounded-[1.75rem] pr-2 pl-5 transition-colors duration-500 ${light ? 'bg-ivory/70 text-night' : 'bg-night/75 text-ivory'}`} aria-label={nav.openMenu}>
        <div className="flex h-14 items-center justify-between">
          <a href="#home" className="flex h-11 items-center gap-3" onClick={() => setOpen(false)}>
            <Ornament className={`w-8 ${light ? 'text-bronze' : 'text-gold'}`} />
            <span className="font-display text-[1.7rem] font-normal">{text.title}</span>
          </a>

          <div className="flex items-center">
          <ul className="hidden items-center gap-1 sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="flex h-11 items-center rounded-full px-5 text-[0.9375rem] font-normal opacity-85 transition-opacity duration-300 hover:opacity-100">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button type="button" lang={language === 'kk' ? 'en' : 'kk'} onClick={() => setLanguage(language === 'kk' ? 'en' : 'kk')}
            aria-label={language === 'kk' ? 'English' : 'Қазақша'}
            className={`h-11 min-w-12 cursor-pointer rounded-full px-3 text-[0.9375rem] transition-colors duration-300 ${light ? 'font-semibold text-bronze hover:text-night' : 'font-medium text-gold-light hover:text-ivory'}`}>
            {language === 'kk' ? 'EN' : 'ҚАЗ'}
          </button>

          <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-full sm:hidden"
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? nav.closeMenu : nav.openMenu} onClick={() => setOpen(!open)}>
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.ul id="mobile-menu" className="overflow-hidden pr-3 sm:hidden"
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 0.7, 0.25, 1] }}>
              {links.map((link) => (
                <li key={link.href} className="border-t border-ivory/10 last:pb-2">
                  <a href={link.href} className="flex h-14 items-center font-display text-2xl text-ivory" onClick={() => setOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
