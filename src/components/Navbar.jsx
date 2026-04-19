'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '#',
    children: [
      { label: 'Corporate Profile', href: '/about' },
      { label: 'Leadership', href: '/leadership' },
      { label: 'Accolades', href: '/accolades' },
    ],
  },
  { label: 'Products', href: '/products' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navBg = scrolled || !isHome
    ? 'bg-[#0F1E30] shadow-2xl'
    : 'bg-transparent';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-[#C0392B] flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm font-display">AC</span>
                </div>
                <div>
                  <div className="text-white font-display font-bold text-lg leading-none tracking-wide">
                    Apple Chemie
                  </div>
                  <div className="text-[10px] text-white/50 tracking-[0.2em] uppercase leading-none mt-0.5">
                    India Pvt. Ltd.
                  </div>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) =>
                item.children ? (
                  <div key={item.label} className="relative dropdown-parent">
                    <button className="nav-link text-white/80 hover:text-white flex items-center gap-1.5">
                      {item.label}
                      <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    <div className="dropdown">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-3.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#C0392B] hover:pl-7 transition-all duration-200 border-b border-gray-100 last:border-0"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-link text-white/80 hover:text-white ${pathname === item.href ? 'text-white active' : ''}`}
                  >
                    {item.label}
                  </Link>
                )
              )}
              <a
                href="tel:+919822471468"
                className="ml-4 flex items-center gap-2 bg-[#C0392B] text-white px-5 py-2.5 text-sm font-semibold tracking-wide uppercase transition-all hover:bg-[#A93226]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>Call Us</span>
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div className={`menu-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button
          className="absolute top-6 right-6 text-white/60 hover:text-white"
          onClick={() => setMenuOpen(false)}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col gap-1">
          <Link href="/" onClick={() => setMenuOpen(false)}
            className="text-white/80 hover:text-white py-3 text-base font-medium border-b border-white/10">
            Home
          </Link>

          <div>
            <button
              className="w-full flex items-center justify-between text-white/80 hover:text-white py-3 text-base font-medium border-b border-white/10"
              onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
            >
              About
              <svg className={`w-4 h-4 transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {mobileAboutOpen && (
              <div className="pl-4 py-2 flex flex-col gap-2">
                {[{ label: 'Corporate Profile', href: '/about' }, { label: 'Leadership', href: '/leadership' }, { label: 'Accolades', href: '/accolades' }].map(l => (
                  <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                    className="text-white/60 hover:text-white text-sm py-1.5">
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/products" onClick={() => setMenuOpen(false)}
            className="text-white/80 hover:text-white py-3 text-base font-medium border-b border-white/10">
            Products
          </Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}
            className="text-white/80 hover:text-white py-3 text-base font-medium border-b border-white/10">
            Contact
          </Link>
        </div>

        <div className="mt-8">
          <a href="tel:+919822471468" className="btn-primary w-full justify-center">
            <span>+91 98224 71468</span>
          </a>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10">
          <p className="text-white/40 text-xs">© 2009 – 2025 Apple Chemie India Pvt. Ltd.</p>
        </div>
      </div>
    </>
  );
}
