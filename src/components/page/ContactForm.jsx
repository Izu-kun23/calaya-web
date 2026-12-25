'use client';

import { useRef, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { CircleAlert, CircleCheck, LoaderCircle, Send } from 'lucide-react';

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const empty = { name: '', email: '', phone: '', subject: '', message: '' };
const input = 'mt-2 block w-full rounded-lg border border-ink/20 bg-white px-5 text-base outline-none transition-colors placeholder:text-ink/60 focus:border-ink focus:ring-1 focus:ring-ink';

const fields = [
  { name: 'name', label: 'Full name', placeholder: 'Enter your full name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email address', placeholder: 'Enter your email address', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone number', placeholder: 'Enter your phone number', type: 'tel', autoComplete: 'tel' },
  { name: 'subject', label: 'Subject', placeholder: 'What’s this about?', type: 'text', required: true },
];

function Notice({ tone, children }) {
  const Icon = tone === 'success' ? CircleCheck : CircleAlert;
  return <p role={tone === 'success' ? 'status' : 'alert'} className={`flex gap-3 rounded-lg p-4 text-base leading-snug ${tone === 'success' ? 'bg-steel-tint' : 'bg-brand-tint'}`}><Icon aria-hidden="true" className="size-5 shrink-0" />{children}</p>;
}

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [token, setToken] = useState(null);
  const [status, setStatus] = useState(null);
  const [nudge, setNudge] = useState(false);
  const captcha = useRef(null);
  const incomplete = !values.name || !values.email || !values.subject || !values.message;
  const sending = status === 'sending';

  const change = ({ target }) => setValues((current) => ({ ...current, [target.name]: target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!token) return;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, captchaToken: token }),
      });
      if (!response.ok) throw new Error(`Contact request failed with status ${response.status}`);
      setValues(empty);
      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
    } finally {
      // Google accepts each token once, so a retry needs a fresh one.
      captcha.current?.reset();
      setToken(null);
    }
  };

  return (
    <form onSubmit={submit} className="mt-10 grid gap-6 md:grid-cols-2">
      {fields.map(({ label, ...field }) => (
        <label key={field.name} className="block text-[15px] font-medium">
          {label}{field.required && <span aria-hidden="true"> *</span>}
          <input {...field} value={values[field.name]} onChange={change} className={`${input} h-14 font-normal`} />
        </label>
      ))}
      <label className="block text-[15px] font-medium md:col-span-2">
        Message<span aria-hidden="true"> *</span>
        <textarea name="message" required rows={6} value={values.message} onChange={change} placeholder="Tell us about your project or inquiry" className={`${input} resize-y py-4 font-normal leading-relaxed`} />
      </label>

      <div className="md:col-span-2">
        <p className="text-[15px] font-medium">Human verification *</p>
        {siteKey ? (
          <div className="relative mt-2 w-fit">
            {/* The check expires, so it opens once the form is ready to send. */}
            {incomplete && <button type="button" aria-label="Fill in the required fields first" onClick={() => setNudge(true)} className="absolute inset-0 z-10 cursor-not-allowed" />}
            <div className={`transition-opacity ${incomplete ? 'opacity-50' : ''}`}>
              <ReCAPTCHA ref={captcha} sitekey={siteKey} onChange={(value) => { setToken(value); setNudge(false); }} onExpired={() => setToken(null)} onErrored={() => setToken(null)} />
            </div>
          </div>
        ) : (
          <p className="mt-2 rounded-lg bg-steel-tint p-4 text-base">Online verification is being configured. Please email info@calayaengineering.com in the meantime.</p>
        )}
        {nudge && incomplete && <div className="mt-4"><Notice tone="error">Please fill out all required fields above before verifying.</Notice></div>}
      </div>

      <div className="grid gap-5 md:col-span-2">
        {status === 'success' && <Notice tone="success">Message sent. Thank you for contacting us. Our team will get back to you within 24 hours.</Notice>}
        {status === 'error' && <Notice tone="error">Your message was not sent. Please complete the verification and try again, or email us directly.</Notice>}
        <button type="submit" disabled={sending || !token} className="inline-flex h-14 items-center justify-center gap-3 justify-self-start rounded-full bg-brand px-8 text-[15px] font-medium text-white transition-colors duration-300 hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-ink/60">
          {sending ? <><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />Sending</> : <><Send aria-hidden="true" className="size-4" />Send message</>}
        </button>
      </div>
    </form>
  );
}
