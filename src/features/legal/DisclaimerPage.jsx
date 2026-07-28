import { PublicPageShell } from './components/PublicPageShell'
import { PageHero } from './components/PageHero'
import { LegalProse } from './components/LegalProse'
import { DISCLAIMER_SECTIONS, LEGAL_LAST_UPDATED } from './legal.data'

export default function DisclaimerPage() {
  return (
    <PublicPageShell title="Disclaimer">
      <PageHero
        eyebrow="Legal"
        title="Disclaimer"
        description="What Arc Agent Hub is, what it isn't, and the limitations we'd rather tell you about directly than let you discover the hard way."
        meta={`Last updated ${LEGAL_LAST_UPDATED}`}
      />
      <LegalProse sections={DISCLAIMER_SECTIONS} />
    </PublicPageShell>
  )
}
