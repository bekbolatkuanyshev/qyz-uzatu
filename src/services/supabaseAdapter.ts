import type { RsvpAdapter } from './rsvp';

const url = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
const TIMEOUT_MS = 15000;

/** Plain REST call instead of the Supabase SDK: keeps the page light on mobile data. */
export const supabaseAdapter: RsvpAdapter = {
  isConfigured: () => Boolean(url && key),

  async save(record) {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(`${url}/rest/v1/rsvps`, {
        method: 'POST',
        signal: abort.signal,
        headers: {
          apikey: key!,
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(record),
      });
      // 409: this id is already stored, i.e. an earlier try did get through.
      if (!response.ok && response.status !== 409) throw new Error(`Supabase answered ${response.status}`);
    } finally {
      clearTimeout(timer);
    }
  },
};
