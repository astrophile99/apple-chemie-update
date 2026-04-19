import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0A1525] text-white">
      {/* Top bar */}
      <div className="bg-[#C0392B] py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/90 text-sm font-medium">
            Central India's Largest Construction Chemical Manufacturer
          </p>
          <a
            href="tel:+919822471468"
            className="flex items-center gap-2 text-white font-bold text-sm hover:text-white/80 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +91 98224 71468
          </a>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#C0392B] flex items-center justify-center">
                <span className="text-white font-bold font-display">AC</span>
              </div>
              <div>
                <div className="text-white font-display font-bold text-xl">Apple Chemie</div>
                <div className="text-white/40 text-xs tracking-widest uppercase">India Pvt. Ltd.</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              Since 2009, Apple Chemie has been crafting superior construction chemicals with relentless innovation and research. Trusted by 500+ clients across India and beyond.
            </p>
            <div className="flex gap-3">
              {['facebook', 'linkedin', 'twitter', 'youtube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-[#C0392B] hover:bg-[#C0392B]/10 transition-all"
                  aria-label={s}
                >
                  <span className="text-xs font-bold uppercase">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-5 pb-3 border-b border-white/10">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Leadership', href: '/leadership' },
                { label: 'Our Products', href: '/products' },
                { label: 'Accolades', href: '/accolades' },
                { label: 'Contact', href: '/contact' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="footer-link flex items-center gap-2 hover:gap-3 transition-all">
                    <span className="text-[#C0392B] text-xs">›</span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-5 pb-3 border-b border-white/10">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-[#C0392B] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-white/50 text-sm">Nagpur, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[#C0392B] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:sales@applechemie.com" className="footer-link text-sm">sales@applechemie.com</a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[#C0392B] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+919822471468" className="footer-link text-sm">+91 98224 71468</a>
              </li>
            </ul>

            <div className="mt-6 p-4 border border-white/10 bg-white/5">
              <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Certifications</p>
              <div className="flex gap-3 mt-2">
                {['BIS', 'CE', 'D&B', 'DNV'].map((c) => (
                  <span key={c} className="text-xs text-white/60 border border-white/20 px-2 py-1">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © 2009 – 2025 Apple Chemie India Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Make in India · 6 Patents · BIS Certified
          </p>
        </div>
      </div>
    </footer>
  );
}
