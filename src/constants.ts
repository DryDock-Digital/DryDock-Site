// Centralized integration endpoints / URLs. Swap each when ready.

// Google Calendar Appointment Scheduling embed URL — the full schedule link
// from Google Calendar's "Appointment schedules" page.
//
// The booking represents the FREE 20-min intro call — there is no upfront
// payment. The $750 audit is invoiced manually after the call, only if both
// sides agree it's a fit.
export const BOOKING_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2WTjJgnsjeDyUm7yCMhEacNYf2vBmtF6IMTYV-Va40zw38jIcGU1vF8vshRGs3V6bccaPv4Bv5?gv=true'

// Formspree endpoints. Each form has its own so submissions arrive in
// dedicated threads, with their own subject prefixes / inbox rules.
//
// While either is left as 'PLACEHOLDER', submitForm() falls back to opening
// a pre-filled mailto:CONTACT_EMAIL instead of POSTing — so the form still
// reaches you with zero backend setup.
export const LEAD_FORM_ENDPOINT = 'https://formspree.io/f/xbdeyrzk'
export const TRIAGE_FORM_ENDPOINT = 'https://formspree.io/f/xjgdrbaa'

// Public download link for the sample audit report PDF (drop the file in /public).
export const SAMPLE_REPORT_URL = '/sample-audit-report.pdf'

// Single email for ALL comms — leads, triage, footer, mailto fallbacks.
export const CONTACT_EMAIL = 'hello@drydock.digital'

// Convenience alias used by the emergency triage flow. Same inbox — the
// "URGENT" prefix in the subject is what surfaces priority.
export const EMERGENCY_EMAIL = CONTACT_EMAIL

// The in-page anchor every "book" CTA points at — drops the visitor onto
// the Google Calendar booking embed at the bottom of the page. No automatic
// payments.
export const BOOK_HREF = '#book'

// Published starting price for 48-hour emergency triage. Shown on the
// emergency strip and the /triage page.
export const TRIAGE_FROM_PRICE = '$1,500'

// Founder photo shown in the "Why Drydock" founder line. Drop a square image
// (at least 160x160) in /public and set the path, e.g. '/aaron.jpg'. While
// empty, an initials avatar is shown instead.
export const FOUNDER_PHOTO_URL: string = '/aaron-gopp.jpg'

// Social profiles, linked from the footer.
export const X_URL = 'https://x.com/DryDockDigital'
export const REDDIT_URL = 'https://www.reddit.com/user/DryDockDigital/'

// Free public exposure scanner — the top-of-funnel self-serve tool. Lives on
// its own subdomain so it can be sandboxed (separate Fly app, separate runbook)
// while still feeding leads into the main pipeline.
export const SCANNER_URL = 'https://scan.drydock.digital'
