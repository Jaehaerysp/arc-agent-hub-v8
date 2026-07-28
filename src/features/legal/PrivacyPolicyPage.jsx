import { PublicPageShell } from './components/PublicPageShell'
import { PageHero } from './components/PageHero'
import { LegalProse } from './components/LegalProse'
import { PRIVACY_SECTIONS, LEGAL_LAST_UPDATED } from './legal.data'

export default function PrivacyPolicyPage() {
  return (
    <PublicPageShell title="Privacy Policy">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Arc Agent Hub is a non-custodial, client-side application. This page explains exactly what data that does — and doesn't — mean for you, in plain language."
        meta={`Last updated ${LEGAL_LAST_UPDATED}`}
      />
      <LegalProse sections={PRIVACY_SECTIONS} />
    </PublicPageShell>
  )
}
