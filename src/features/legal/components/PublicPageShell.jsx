import { useEffect } from 'react'
import { Navbar } from '../../landing/sections/Navbar'
import { Footer } from '../../landing/sections/Footer'
import { CopyrightBar } from '../../landing/sections/CopyrightBar'
import { BottomNav } from '../../landing/sections/BottomNav'

/**
 * Shared chrome for every standalone trust/legal/production page (Privacy,
 * Terms, Disclaimer, Contact, Security, About, Roadmap, Changelog).
 *
 * Reuses the exact same Navbar/Footer/CopyrightBar/BottomNav as the public
 * landing page (src/features/landing/LandingPage.jsx) so these pages read
 * as part of the same site rather than a bolted-on afterthought, and stays
 * on the legacy `.landing`/`.landing-v2` background/typography scope. Page
 * bodies are built with the v9 Tailwind primitives (`src/components/ui/*`)
 * per docs/migration — new pages adopt the current layer directly instead
 * of the legacy `.ds-*`/hand-rolled CSS generations.
 */
export function PublicPageShell({ title, children }) {
  useEffect(() => {
    const previous = document.title
    if (title) document.title = `${title} | ARC_AGENT_HUB`
    return () => {
      document.title = previous
    }
  }, [title])

  return (
    <div className="landing landing-v2">
      <Navbar />
      <main id="top" className="legal-page">
        {children}
      </main>
      <Footer />
      <CopyrightBar />
      <BottomNav />
    </div>
  )
}
