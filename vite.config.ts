import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { eventConfig, siteText } from './src/config/event.config';
import { formatEventDate } from './src/lib/date';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = (env.VITE_SITE_URL ?? '').replace(/\/$/, '');
  const text = siteText[eventConfig.defaultLanguage];
  const date = formatEventDate(eventConfig.startsAt, text.months);

  // Messengers do not run JavaScript, so the link preview is written at build time.
  const meta: Record<string, string> = {
    '%TITLE%': `${text.title} · ${text.bride}`,
    '%DESCRIPTION%': `${date.day} ${date.month} ${date.year} · ${eventConfig.venue.name}, ${text.address}`,
    '%OG_IMAGE%': `${siteUrl}/media/og-champagne.jpg`,
  };

  return {
    base: './', // relative paths: works on GitHub Pages, Netlify, Vercel or any folder
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'event-meta',
        transformIndexHtml: (html: string) =>
          Object.entries(meta).reduce((out, [key, value]) => out.split(key).join(value), html),
      },
    ],
  };
});
