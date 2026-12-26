import { Check, LoaderCircle, Minus, Plus } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { eventConfig } from '../../config/event.config';
import { useLanguage } from '../../lib/language';
import { validateRsvp, type RsvpErrors } from '../../lib/validateRsvp';
import { createRsvpId, RsvpNotConfiguredError, submitRsvp, type RsvpFormValues } from '../../services/rsvp';
import { Button } from '../ui/Button';

const { rsvp: limits } = eventConfig;
const EMPTY: RsvpFormValues = { fullName: '', attending: null, guests: 1, message: '' };
const FIELD =
  'w-full rounded-2xl border bg-night/40 px-4 text-[1.0625rem] text-ivory placeholder:text-muted outline-none transition-colors duration-300 focus:border-gold';
const STEP = 'grid size-12 cursor-pointer place-items-center rounded-full text-gold-light transition-colors hover:bg-gold/15 disabled:cursor-default disabled:opacity-30';

export function RsvpForm({ onSuccess }: { onSuccess: (attending: boolean) => void }) {
  const text = useLanguage().text.rsvp;
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<RsvpErrors>({});
  const [failure, setFailure] = useState<'network' | 'notConfigured' | null>(null);
  const [sending, setSending] = useState(false);
  const id = useRef(createRsvpId());
  const nameRef = useRef<HTMLInputElement>(null);
  const yesRef = useRef<HTMLInputElement>(null);

  const change = (patch: Partial<RsvpFormValues>) => {
    const next = { ...values, ...patch };
    setValues(next);
    setFailure(null);
    if (Object.keys(errors).length) setErrors(validateRsvp(next)); // clear errors as they are fixed
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    const found = validateRsvp(values);
    setErrors(found);
    if (found.fullName) return nameRef.current?.focus();
    if (found.attending) return yesRef.current?.focus();

    setSending(true);
    setFailure(null);
    try {
      await submitRsvp(id.current, values);
      onSuccess(values.attending === true);
    } catch (error) {
      console.error('RSVP was not saved:', error);
      setFailure(error instanceof RsvpNotConfiguredError ? 'notConfigured' : 'network');
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="stagger grid gap-8">
      <div>
        <label htmlFor="rsvp-name" className="mb-2.5 block font-medium text-ivory">{text.name}</label>
        <input id="rsvp-name" ref={nameRef} type="text" autoComplete="name" maxLength={120} value={values.fullName}
          onChange={(event) => change({ fullName: event.target.value })}
          aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? 'rsvp-name-error' : undefined}
          className={`${FIELD} h-14 ${errors.fullName ? 'border-alert' : 'border-ivory/15'}`} />
        <FieldError id="rsvp-name-error" message={errors.fullName && text.errors.name} />
      </div>

      <fieldset aria-describedby={errors.attending ? 'rsvp-attending-error' : undefined}>
        <legend className="mb-2.5 font-medium text-ivory">{text.attendance}</legend>
        <div className="grid gap-3">
          {[
            { value: true, label: text.yes },
            { value: false, label: text.no },
          ].map(({ value, label }) => {
            const selected = values.attending === value;
            return (
              <label key={String(value)}
                className={`flex min-h-15 cursor-pointer items-center gap-4 rounded-2xl border px-4 py-3 text-[1.0625rem] leading-snug transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold-light ${
                  selected ? 'border-gold bg-gold/15 text-ivory' : `${errors.attending ? 'border-alert' : 'border-ivory/15'} text-ivory/85 hover:border-gold/50`
                }`}>
                <input ref={value ? yesRef : undefined} type="radio" name="attending" className="sr-only" checked={selected} onChange={() => change({ attending: value })} />
                <span aria-hidden="true" className={`grid size-6 shrink-0 place-items-center rounded-full border ${selected ? 'gold-surface border-transparent text-night' : 'border-ivory/35'}`}>
                  {selected && <Check size={14} strokeWidth={3} />}
                </span>
                {label}
              </label>
            );
          })}
        </div>
        <FieldError id="rsvp-attending-error" message={errors.attending && text.errors.attendance} />
      </fieldset>

      {values.attending !== false && (
        <div className="flex items-center justify-between gap-4">
          <div>
            <p id="rsvp-guests" className="font-medium text-ivory">{text.guests}</p>
            <p className="mt-0.5 text-[0.9375rem] text-muted">{text.guestsHint}</p>
          </div>
          <div className="flex shrink-0 items-center rounded-full border border-ivory/15 p-0.5" role="group" aria-labelledby="rsvp-guests">
            <button type="button" className={STEP} aria-label={text.less} disabled={values.guests <= 1} onClick={() => change({ guests: values.guests - 1 })}>
              <Minus size={18} strokeWidth={1.8} />
            </button>
            <output className="w-9 text-center font-digits text-3xl text-ivory" aria-live="polite">{values.guests}</output>
            <button type="button" className={STEP} aria-label={text.more} disabled={values.guests >= limits.maxGuests} onClick={() => change({ guests: values.guests + 1 })}>
              <Plus size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="rsvp-message" className="mb-2.5 block font-medium text-ivory">
          {text.message} <span className="font-normal text-muted">({text.optional})</span>
        </label>
        <textarea id="rsvp-message" rows={3} maxLength={limits.maxMessageLength} value={values.message}
          onChange={(event) => change({ message: event.target.value })} className={`${FIELD} block resize-y border-ivory/15 py-3.5 leading-relaxed`} />
      </div>

      <div>
        <Button type="submit" disabled={sending} className="sheen w-full">
          {sending && <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />}
          {sending ? text.sending : text.submit}
        </Button>
        <p role="alert" className="text-center text-alert not-empty:mt-4">{failure && text.errors[failure]}</p>
      </div>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string | false }) {
  return message ? <p id={id} className="mt-2 text-[0.9375rem] text-alert">{message}</p> : null;
}
