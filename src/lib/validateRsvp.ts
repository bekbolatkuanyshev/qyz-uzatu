import type { RsvpFormValues } from '../services/rsvp';

export type RsvpErrors = Partial<Record<'fullName' | 'attending', boolean>>;

export function validateRsvp(values: RsvpFormValues): RsvpErrors {
  const result: RsvpErrors = {};
  if (values.fullName.trim().length < 2) result.fullName = true;
  if (values.attending === null) result.attending = true;
  return result;
}
