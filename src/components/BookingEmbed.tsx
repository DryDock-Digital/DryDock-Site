import { BOOKING_URL } from '../constants'
import { track } from '../lib/analytics'
import { useOnceInView } from '../hooks/useGaugeAndCounter'
import { useServicePath } from '../lib/servicePath'

// Copy per service path: Refit books an intro call about an existing app,
// Shipyard books a discovery call about an idea.
const COPY = {
  refit: {
    title: '1. Book your free intro call',
    sub: 'Grab any open slot. 20 minutes, no slides, no sales pitch. We talk through your app and figure out whether the audit’s a fit. Zero commitment, nothing charged.',
    note: 'Free intro call · the $750 audit is invoiced only if we agree it’s a fit',
  },
  build: {
    title: '1. Book your free discovery call',
    sub: 'Grab any open slot. 20 minutes, no slides, no sales pitch. We talk through your idea and the smallest version worth building. Zero commitment, nothing charged.',
    note: 'Free discovery call · you get a fixed-price proposal in writing before anything is invoiced',
  },
} as const

/**
 * Inline Google Calendar appointment-scheduling embed.
 *
 * Google's scheduling page is just an iframe — no external script needed.
 *
 * Replace BOOKING_URL in src/constants.ts with your real schedule link.
 */
export function BookingEmbed() {
  const { path } = useServicePath()
  const copy = COPY[path]

  // Fire an analytics event the first time the booking widget enters view —
  // gives us the "saw the booking widget" denominator for the booking funnel.
  // The event keeps its old Calendly-era name so the funnel history in
  // Vercel Analytics stays continuous.
  const viewRef = useOnceInView(() => track('calendly_viewed'), 0.3)

  const isPlaceholder = BOOKING_URL.includes('YOUR-')

  return (
    <div
      className="booking-card reveal booking-embed-card"
      ref={viewRef as React.RefObject<HTMLDivElement>}
    >
      <h3>{copy.title}</h3>
      <p className="bk-sub">{copy.sub}</p>

      {isPlaceholder ? (
        // Honest placeholder until BOOKING_URL is set.
        <div className="cal-placeholder">
          <p className="mono">Booking URL not yet configured.</p>
          <p>
            Paste your full Google Calendar appointment schedule link into{' '}
            <code>BOOKING_URL</code> in <code>src/constants.ts</code> and the embed will appear
            here.
          </p>
        </div>
      ) : (
        <iframe
          className="booking-embed"
          title="Book a call with Drydock"
          src={BOOKING_URL}
          style={{ minWidth: 320, border: 0 }}
          width="100%"
          height={680}
          frameBorder={0}
        />
      )}

      <div className="cal-note">
        <span className="tz">All times shown in your local timezone</span>
        <span>{copy.note}</span>
      </div>
    </div>
  )
}
