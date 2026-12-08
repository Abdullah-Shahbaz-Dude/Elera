import { FormEvent, useState } from 'react';

interface FieldState {
  invalid: boolean;
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const EnquiryForm = () => {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [invalid, setInvalid] = useState<Record<string, FieldState>>({});
  const [interests, setInterests] = useState<string[]>(['Mind Sync']);
  const [want, setWant] = useState('A demo');

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as
    | string
    | undefined;

  const toggleInterest = (label: string) =>
    setInterests((prev) =>
      prev.includes(label)
        ? prev.filter((i) => i !== label)
        : [...prev, label]
    );

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) || '').trim();

    const checks: [string, boolean][] = [
      ['f-name', !get('name')],
      ['f-school', !get('school')],
      ['f-email', !get('email') || !EMAIL_RE.test(get('email'))],
    ];
    const nextInvalid: Record<string, FieldState> = {};
    let first: string | null = null;
    checks.forEach(([wrapperId, bad]) => {
      if (bad) {
        nextInvalid[wrapperId] = { invalid: true };
        if (!first) first = wrapperId;
      }
    });
    setInvalid(nextInvalid);
    if (first) {
      form.querySelector<HTMLElement>(`#${CSS.escape(first)}`)?.focus();
      return;
    }
    if (!endpoint) {
      setError(
        'The contact form is not configured yet. Please email hello@elara.org.uk instead.'
      );
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: get('name'),
          role: get('role'),
          school: get('school'),
          email: get('email'),
          roll: get('roll'),
          interests,
          want,
          message: get('message'),
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setSent(true);
    } catch {
      setError(
        'Sorry, something went wrong sending your request. Please try again or email hello@elara.org.uk.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <form
        className="enq"
        noValidate
        onSubmit={onSubmit}
        style={sent ? { display: 'none' } : undefined}
      >
        <div className={invalid['f-name'] ? 'f invalid' : 'f'}>
          <label htmlFor="f-name">Your name</label>
          <input id="f-name" name="name" autoComplete="name" required />
          <p className="err">Enter your name</p>
        </div>
        <div>
          <label htmlFor="f-role">Your role</label>
          <select id="f-role" name="role" defaultValue="Headteacher">
            <option>Headteacher</option>
            <option>Deputy or assistant head</option>
            <option>SENCo</option>
            <option>Pastoral or behaviour lead</option>
            <option>Trust leader</option>
            <option>Governor</option>
            <option>Other</option>
          </select>
        </div>
        <div className={invalid['f-school'] ? 'f invalid' : 'f'}>
          <label htmlFor="f-school">School or trust</label>
          <input
            id="f-school"
            name="school"
            autoComplete="organization"
            required
          />
          <p className="err">Enter your school or trust</p>
        </div>
        <div className={invalid['f-email'] ? 'f invalid' : 'f'}>
          <label htmlFor="f-email">Work email</label>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
          <p className="err">Enter an email address, like name@school.org.uk</p>
        </div>
        <div className="full">
          <label htmlFor="f-roll">Pupils on roll</label>
          <select id="f-roll" name="roll" defaultValue="Up to 800">
            <option>Up to 800</option>
            <option>800 to 1,200</option>
            <option>1,200 to 1,500</option>
            <option>More than 1,500</option>
          </select>
        </div>
        <fieldset className="full">
          <legend>I&apos;m interested in</legend>
          <div className="opts">
            {['Mind Sync', 'The Other Side', 'Evidence for Ofsted and the DfE'].map(
              (label) => (
                <label key={label}>
                  <input
                    type="checkbox"
                    checked={interests.includes(label)}
                    onChange={() => toggleInterest(label)}
                  />{' '}
                  {label}
                </label>
              )
            )}
          </div>
        </fieldset>
        <fieldset className="full">
          <legend>I&apos;d like</legend>
          <div className="opts">
            {['A demo', 'A discussion', 'A quote'].map((label) => (
              <label key={label}>
                <input
                  type="radio"
                  name="want"
                  checked={want === label}
                  onChange={() => setWant(label)}
                />{' '}
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="full">
          <label htmlFor="f-msg">
            Anything else we should know?{' '}
            <span className="small" style={{ fontWeight: 500 }}>
              Optional
            </span>
          </label>
          <textarea
            id="f-msg"
            name="message"
            rows={4}
            placeholder="For example, when you expect your next inspection, or your current priorities"
          />
        </div>
        <div className="full">
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send request'}
          </button>
          {error && (
            <p className="err" style={{ display: 'block' }}>
              {error}
            </p>
          )}
        </div>
      </form>
      <div
        className="sent"
        role="status"
        style={sent ? { display: 'block' } : undefined}
      >
        <div className="bubble">✓</div>
        <h3>Request sent.</h3>
        <p style={{ marginInline: 'auto' }}>
          Thank you. We will be in touch within two working days to arrange a
          time.
        </p>
      </div>
    </>
  );
};

export default EnquiryForm;
