import { useEffect } from 'react'
import { BlogIndex } from './components/blog/BlogIndex'
import { BlogPost } from './components/blog/BlogPost'
import { BuildFAQ } from './components/shipyard/BuildFAQ'
import { BuildHero } from './components/shipyard/BuildHero'
import { BuildPricing } from './components/shipyard/BuildPricing'
import { BuildProblem } from './components/shipyard/BuildProblem'
import { BuildProcess } from './components/shipyard/BuildProcess'
import { BuildScope } from './components/shipyard/BuildScope'
import { Emergency } from './components/Emergency'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Pricing } from './components/Pricing'
import { Problem } from './components/Problem'
import { SampleReport } from './components/SampleReport'
import { SiteHeader } from './components/SiteHeader'
import { SocialProof } from './components/SocialProof'
import { Triage } from './components/Triage'
import { WhatWeDo } from './components/WhatWeDo'
import { WhyDrydock } from './components/WhyDrydock'
import { TRIAGE_FROM_PRICE } from './constants'
import { usePageInteractions } from './hooks/usePageInteractions'
import { navigate, useRoute } from './lib/router'
import { useServicePath } from './lib/servicePath'

// Keep in sync with the static tags in index.html (what crawlers and link
// previews see before JS runs).
const LANDING_TITLE = 'Drydock | You built it with AI. We make it real.'
const LANDING_DESC =
  'Built it with Lovable, Bolt, or v0? Senior React + Supabase engineers make it production-ready. $750 audit, 3-business-day report, fixed-price fix sprints.'
const TRIAGE_TITLE = 'Emergency triage | Drydock'
const TRIAGE_DESC = `App leaking data or down right now? 48-hour emergency triage for React + Supabase apps, from ${TRIAGE_FROM_PRICE}.`

function setPageMeta(title: string, desc: string, url: string) {
  document.title = title
  setMeta('description', desc)
  setOg('og:title', title)
  setOg('og:description', desc)
  setOg('og:type', 'website')
  setOg('og:url', url)
  setMeta('twitter:title', title)
  setMeta('twitter:description', desc)
}

export default function App() {
  const { path } = useRoute()
  const { path: servicePath } = useServicePath()

  // Wire up scroll-progress, scroll reveal, html.anim toggle. Re-runs per
  // route AND per selected service path, because each mounts a fresh tree
  // of .reveal elements.
  usePageInteractions(`${path}:${servicePath}`)

  // Reset meta when we land on a route that doesn't set its own (a blog
  // post overwrites the title and OG/Twitter tags, and they would otherwise
  // stick when navigating on to / or /triage).
  useEffect(() => {
    if (path === '/') {
      setPageMeta(LANDING_TITLE, LANDING_DESC, 'https://www.drydock.digital/')
    } else if (path === '/triage') {
      setPageMeta(TRIAGE_TITLE, TRIAGE_DESC, 'https://www.drydock.digital/triage')
    }
  }, [path])

  // ----- Route table -----

  if (path === '/triage') {
    return <Triage onBack={() => navigate('/')} />
  }

  if (path === '/blog') {
    return (
      <>
        <SiteHeader />
        <BlogIndex />
        <Footer />
      </>
    )
  }

  // /blog/<slug>
  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length).replace(/\/$/, '')
    return (
      <>
        <SiteHeader />
        <BlogPost slug={slug} />
        <Footer />
      </>
    )
  }

  // Default — landing page
  return (
    <>
      <SiteHeader />
      <main id="top">
        {/* Refit is the default view; picking Shipyard in the path rail
            swaps in its own hero + section stack. Both heroes carry the
            path switcher in the right half of their split, and the booking
            CTA (#book / FinalCTA) is shared. */}
        {servicePath === 'refit' ? (
          <div role="tabpanel" id="panel-refit" aria-labelledby="tab-refit">
            <Hero />
            <Problem />
            {/* Emergency strip surfaced HIGH on the page, right after the Problem
                section (per the design's final iteration — not buried near the FAQ). */}
            <Emergency />
            <WhatWeDo />
            {/* The interactive centerpiece. */}
            <SampleReport />
            <WhyDrydock />
            <SocialProof />
            <Pricing />
            <HowItWorks />
            <FAQ />
          </div>
        ) : (
          <div role="tabpanel" id="panel-build" aria-labelledby="tab-build">
            <BuildHero />
            <BuildProblem />
            <BuildScope />
            <BuildProcess />
            <BuildPricing />
            <BuildFAQ />
          </div>
        )}
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

function setMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setOg(property: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('property', property)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}
