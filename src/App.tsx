import { MotionConfig } from 'framer-motion';
import { GoldDust } from './components/GoldDust';
import { LanguageProvider } from './lib/language';
import { Navbar } from './components/Navbar';
import { SilkBackground } from './components/SilkBackground';
import { Closing } from './components/sections/Closing';
import { Countdown } from './components/sections/Countdown';
import { Hero } from './components/sections/Hero';
import { Invitation } from './components/sections/Invitation';
import { Location } from './components/sections/Location';
import { Program } from './components/sections/Program';
import { Rsvp } from './components/sections/Rsvp';

export function App({ liveMap = true }: { liveMap?: boolean }) {
  return (
    <LanguageProvider>
    <MotionConfig reducedMotion="user">
      <Navbar />
      <SilkBackground tone="dark" scope="page" />
      <GoldDust />
      <main>
        <Hero />
        <Invitation />
        <Countdown />
        <Program />
        <Location liveMap={liveMap} />
        <Rsvp />
        <Closing />
      </main>
    </MotionConfig>
    </LanguageProvider>
  );
}
