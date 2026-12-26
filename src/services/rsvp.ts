/**
 * The form only knows submitRsvp(). Where answers go is decided by an adapter,
 * so moving from Supabase to anything else touches this folder and nothing more.
 */
import { supabaseAdapter } from './supabaseAdapter';

export interface RsvpFormValues {
  fullName: string;
  attending: boolean | null;
  guests: number;
  message: string;
}

export interface RsvpRecord {
  id: string;
  full_name: string;
  attending: boolean;
  guests: number;
  message: string | null;
}

export interface RsvpAdapter {
  isConfigured(): boolean;
  save(record: RsvpRecord): Promise<void>;
}

export class RsvpNotConfiguredError extends Error {}

let adapter: RsvpAdapter = supabaseAdapter;
export const setRsvpAdapter = (next: RsvpAdapter) => {
  adapter = next;
};

export function createRsvpId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-');
}

/** Pass the same id when retrying: the answer is stored once. */
export async function submitRsvp(id: string, values: RsvpFormValues): Promise<void> {
  if (!adapter.isConfigured()) throw new RsvpNotConfiguredError();
  const attending = values.attending === true;
  await adapter.save({
    id,
    full_name: values.fullName.trim(),
    attending,
    guests: attending ? values.guests : 0,
    message: values.message.trim() || null,
  });
}
