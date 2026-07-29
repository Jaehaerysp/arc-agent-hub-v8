import { FOOTER_LINKS, REPO_URL, PLATFORM_VERSION, LICENSE_NAME, BRAND_NOTICE } from '../landing.data'

function FooterLinkList({ title, links }) {
  return (
    <div>
      <h3 className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-4">{title}</h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="text-[13px] text-gray-400 hover:text-white hover:underline underline-offset-4 decoration-white/25 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 rounded"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function LandingFooter() {
  return (
    <footer className="px-6 sm:px-8 xl:px-16 py-16 sm:py-20 border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 mb-12">
          <div className="col-span-2 sm:col-span-1">
            <span className="text-[15px] font-semibold tracking-tight bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
              Arc Agent Hub
            </span>
            <p className="text-[13px] text-gray-400 mt-2.5">
              {PLATFORM_VERSION} &middot; {LICENSE_NAME} licensed &middot; open source
            </p>
          </div>
          <FooterLinkList title="Platform" links={FOOTER_LINKS.platform} />
          <FooterLinkList title="Community" links={FOOTER_LINKS.community} />
        </div>

        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row gap-3 sm:gap-6 items-start sm:items-center justify-between">
          <p className="text-[11px] text-gray-400 max-w-2xl leading-relaxed">{BRAND_NOTICE}</p>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] text-gray-400 hover:text-white transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 rounded"
          >
            Source on GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
