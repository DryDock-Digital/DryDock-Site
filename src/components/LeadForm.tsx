import { FormEvent, useState } from 'react'
import { CONTACT_EMAIL, LEAD_FORM_ENDPOINT } from '../constants'
import { track } from '../lib/analytics'
import { useServicePath } from '../lib/servicePath'
import { submitForm } from '../lib/submitForm'

type Status = 'idle' | 'submitting' | 'success' | 'error'

// Copy per service path. Refit asks about an existing AI-built app and sells
// the audit; Shipyard asks about an idea and leads to a build proposal.
const COPY = {
  refit: {
    title: '2. Or tell us about your app first',
    selectLabel: 'Built with',
    selectName: 'stack',
    options: ['Lovable', 'Bolt', 'v0', 'Cursor', 'Replit', 'Not sure'],
    aboutLabel: 'What does your app do?',
    aboutPlaceholder: 'A booking tool for indie yoga studios…',
    submit: 'Request my audit',
    subjectTag: 'Refit',
  },
  build: {
    title: '2. Or tell us about your idea first',
    selectLabel: 'Where are you starting?',
    selectName: 'stage',
    options: [
      'Just an idea',
      'Sketches or a written spec',
      'A prototype to rebuild properly',
      'An internal tool for my team',
    ],
    aboutLabel: 'What do you want to build?',
    aboutPlaceholder: 'A client portal for our 12-person accounting firm…',
    submit: 'Request a build proposal',
    subjectTag: 'Shipyard',
  },
} as const

export function LeadForm() {
  const { path } = useServicePath()
  const copy = COPY[path]
  const [status, setStatus] = useState<Status>('idle')
  const [via, setVia] = useState<'http' | 'mailto' | null>(null)
  const [errMsg, setErrMsg] = useState<string | null>(null)
  const isPlaceholder =
    !LEAD_FORM_ENDPOINT || LEAD_FORM_ENDPOINT.includes('PLACEHOLDER')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.elements.namedItem('lf-name') as HTMLInputElement).value.trim()
    const email = (form.elements.namedItem('lf-email') as HTMLInputElement).value.trim()
    if (!name || !email) {
      const which = !name ? 'lf-name' : 'lf-email'
      ;(form.elements.namedItem(which) as HTMLInputElement).focus()
      return
    }
    setStatus('submitting')
    setErrMsg(null)

    const data = { ...Object.fromEntries(new FormData(form).entries()), path: copy.subjectTag }
    try {
      const result = await submitForm(data, {
        endpoint: LEAD_FORM_ENDPOINT,
        subject: `Drydock lead: ${name} (${copy.subjectTag})`,
      })
      setVia(result.via)
      setStatus('success')
      form.reset()
      track('lead_form_submitted', { via: result.via, path })
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Unknown error')
      setStatus('error')
    }
  }

  return (
    <div className="booking-card reveal">
      <h3>{copy.title}</h3>
      <p className="bk-sub">
        Prefer email? We&rsquo;ll reply within one business day at {CONTACT_EMAIL} and set up a
        call from there.
      </p>
      {/* key: remount on path switch so the select picks up its new default */}
      <form key={path} onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="lf-name">Your name</label>
          <input id="lf-name" name="name" type="text" placeholder="Alex Rivera" required />
        </div>
        <div className="field">
          <label htmlFor="lf-email">Email</label>
          <input id="lf-email" name="email" type="email" placeholder="you@startup.com" required />
        </div>
        <div className="field">
          <label htmlFor="lf-stack">{copy.selectLabel}</label>
          <select id="lf-stack" name={copy.selectName} defaultValue={copy.options[0]}>
            {copy.options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="lf-about">{copy.aboutLabel}</label>
          <textarea id="lf-about" name="description" placeholder={copy.aboutPlaceholder} />
        </div>
        <button
          type="submit"
          className="btn btn-teal btn-full"
          style={{ marginTop: 18 }}
          disabled={status === 'submitting'}
        >
          {status === 'submitting'
            ? 'Sending…'
            : status === 'success'
              ? 'Request received ✓'
              : isPlaceholder
                ? `Email ${CONTACT_EMAIL}`
                : copy.submit}
        </button>
        <div className={`form-ok ${status === 'success' ? 'show' : ''}`}>
          {via === 'mailto'
            ? `Your email client should now be open with the message drafted. Hit send, it goes to ${CONTACT_EMAIL}, and we'll reply within one business day.`
            : `Thanks, we'll be in touch within one business day at ${CONTACT_EMAIL}.`}
        </div>
        {status === 'error' && (
          <div
            className="form-ok show"
            style={{
              background: 'rgba(242,114,127,.1)',
              borderColor: 'rgba(242,114,127,.32)',
              color: '#b23a48',
            }}
          >
            Couldn&rsquo;t send. Email us directly at {CONTACT_EMAIL}.
            {errMsg && (
              <div
                style={{
                  marginTop: 8,
                  fontFamily: 'var(--mono)',
                  fontSize: 11,
                  opacity: 0.75,
                }}
              >
                {errMsg}
              </div>
            )}
          </div>
        )}
      </form>
    </div>
  )
}
