import { PublicPageShell } from './components/PublicPageShell'
import { PageHero } from './components/PageHero'
import { LegalProse } from './components/LegalProse'
import { TERMS_SECTIONS, LEGAL_LAST_UPDATED } from './legal.data'

export default function TermsOfServicePage() {
  return (
    <PublicPageShell title="Terms of Service">
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="The terms that apply to using Arc Agent Hub — an open-source, non-custodial interface running on Arc Testnet."
        meta={`Last updated ${LEGAL_LAST_UPDATED}`}
      />
      <LegalProse sections={TERMS_SECTIONS} />
    </PublicPageShell>
  )
}
