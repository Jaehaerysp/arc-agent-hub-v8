import { Link } from 'react-router-dom'
import { IconArrowUpRight } from '../../../ui/icons'
import { AppLogo } from '../../../ui/AppLogo'
import { FOOTER_LINKS, BRAND_NOTICE, REPO_URL, LICENSE_NAME } from '../landing.data'

function FooterLink({ href, label, external }) {
  if (external) {
    return <a href={href} target="_blank" rel="noreferrer">{label}</a>
  }
  return <Link to={href}>{label}</Link>
}

export function Footer() {
  return (
    <footer className="landing-footer-v2">
      <div className="landing-shell-wide landing-footer-v2-row">
        <Link to="/dashboard" className="btn btn-primary btn-lg landing-btn-layered">
          Launch App
        </Link>

        <div className="landing-footer-v2-links">
          <IconArrowUpRight width={18} height={18} className="landing-footer-v2-arrow" />
          <div className="landing-footer-v2-col">
            <span className="landing-footer-v2-heading">Platform</span>
            {FOOTER_LINKS.platform.map((l) => (
              <FooterLink key={l.label} {...l} />
            ))}
          </div>
          <div className="landing-footer-v2-col">
            <span className="landing-footer-v2-heading">Resources</span>
            {FOOTER_LINKS.resources.map((l) => (
              <FooterLink key={l.label} {...l} />
            ))}
          </div>
          <div className="landing-footer-v2-col">
            <span className="landing-footer-v2-heading">Legal</span>
            {FOOTER_LINKS.legal.map((l) => (
              <FooterLink key={l.label} {...l} />
            ))}
          </div>
        </div>
      </div>

      <div className="landing-shell-wide landing-footer-v2-legal">
        <div className="landing-footer-v2-brand">
          <AppLogo variant="horizontal" size={28} />
          <span className="landing-footer-v2-brand-line">Built on Arc &middot; Powered by Circle CCTP</span>
        </div>
        <p className="landing-footer-v2-notice">
          {BRAND_NOTICE}{' '}
          <a href={`${REPO_URL}#-brand-notice`} target="_blank" rel="noreferrer">
            Read the full Brand Notice
          </a>
          . Open source under the {LICENSE_NAME} License &mdash;{' '}
          <a href={`${REPO_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer">
            view the license
          </a>
          .
        </p>
      </div>
    </footer>
  )
}
