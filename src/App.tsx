import { MotionConfig } from 'framer-motion';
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

export function App() {
  return (
    <LanguageProvider>
    <MotionConfig reducedMotion="user">
      <Navbar />
      <SilkBackground />
      <main>
        <Hero />
        <Invitation />
        <Countdown />
        <Program />
        <Location />
        <Rsvp />
        <Closing />
      </main>
    </MotionConfig>
    </LanguageProvider>
  );
}
