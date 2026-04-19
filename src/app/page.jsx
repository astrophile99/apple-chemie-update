'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useScrollReveal } from '@/components/useScrollReveal';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=85&auto=format&fit=crop',
    tag: 'Manufacturing Quality Construction Chemicals',
    heading: 'We Create the Chemistry Between Construction and Chemicals',
    sub: 'India\'s most trusted construction chemical innovator since 2009',
  },
  {
    image: 'https://images.unsplash.com/photo-1590959651373-a3db0f38a961?w=1920&q=85&auto=format&fit=crop',
    tag: 'Building Relationships',
    heading: 'Quality Products That Build Customer Relationships That Last',
    sub: 'Trusted by 500+ clients across India and internationally',
  },
  {
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=85&auto=format&fit=crop',
    tag: 'Commitment to Innovation',
    heading: 'More Than 200 Products Crafted with Research and Innovation',
    sub: '6 patents filed — pioneering indigenous PCE manufacturing in India',
  },
  {
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=85&auto=format&fit=crop',
    tag: 'The Better Chemical Creators',
    heading: "We Don't Build It — We Perfect It",
    sub: 'From Roads & Bridges to Metros & Tunnels — engineered for excellence',
  },
];

const stats = [
  { value: 1000, suffix: '+', label: 'Projects Completed', icon: '🏗️' },
  { value: 15, suffix: '', label: 'Awards Won', icon: '🏆' },
  { value: 6, suffix: '', label: 'Patents Filed', icon: '📋' },
  { value: 500, suffix: '+', label: 'Clients Served', icon: '🤝' },
];

const productCategories = [
  {
    name: 'Waterproofing',
    description: 'Crystalline and elastomeric waterproofing systems for any substrate',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80&auto=format',
    tag: 'Category',
  },
  {
    name: 'Admixtures',
    description: 'High-performance PCE-based admixtures for superior concrete',
    image: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=600&q=80&auto=format',
    tag: 'Category',
  },
  {
    name: 'Sealants & Grouts',
    description: 'Non-shrink cementitious and epoxy grouts for critical joints',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80&auto=format',
    tag: 'Category',
  },
];

const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Inhouse R&D',
    desc: 'A dedicated R&D facility driving continuous innovation. Research-based excellence — first indigenous PCE manufacturer in India.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Technical Support',
    desc: 'Expert technical team always ready to resolve queries. Partnering with public and private sector giants across India.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Sustainability',
    desc: 'Resources best used in service of society. A sustainable business approach as the cornerstone of every decision we make.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: 'Quality First',
    desc: 'Compliance with all National & International Standards. BIS, CE, DNV-GL certified — quality that goes beyond specification.',
  },
];

const clients = [
  'https://www.applechemie.com/assets/images/client-1.png',
  'https://www.applechemie.com/assets/images/client-2.png',
  'https://www.applechemie.com/assets/images/client-3.png',
  'https://www.applechemie.com/assets/images/client-4.png',
  'https://www.applechemie.com/assets/images/client-5.png',
  'https://www.applechemie.com/assets/images/client-6.png',
  'https://www.applechemie.com/assets/images/client-7.png',
  'https://www.applechemie.com/assets/images/client-8.png',
  'https://www.applechemie.com/assets/images/client-9.png',
  'https://www.applechemie.com/assets/images/client-10.png',
  'https://www.applechemie.com/assets/images/client-11.png',
  'https://www.applechemie.com/assets/images/client-12.png',
];

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 2000;
          const step = target / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  useScrollReveal();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ═══ HERO SLIDER ═══ */}
      <section className="relative h-screen min-h-[680px] overflow-hidden">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`hero-slide ${i === currentSlide ? 'active' : ''}`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[8000ms]"
              style={{
                backgroundImage: `url(${slide.image})`,
                transform: i === currentSlide ? 'scale(1)' : 'scale(1.05)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F1E30]/90 via-[#0F1E30]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E30]/40 to-transparent" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="w-8 h-px bg-[#C0392B]" />
                <span className="text-[#C0392B] text-xs font-bold tracking-[0.25em] uppercase">
                  {slides[currentSlide].tag}
                </span>
              </div>
              <h1
                key={currentSlide}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                style={{ animation: 'fadeUp 0.8s ease forwards' }}
              >
                {slides[currentSlide].heading}
              </h1>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                {slides[currentSlide].sub}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/products" className="btn-primary">
                  <span>Explore Products</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
                <Link href="/contact" className="btn-outline">
                  <span>Get in Touch</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === currentSlide ? 'w-10 bg-[#C0392B]' : 'w-4 bg-white/30'
              }`}
            />
          ))}
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-10 right-10 z-10 hidden lg:flex flex-col items-center gap-2">
          <span className="text-white/40 text-[10px] uppercase tracking-[0.2em] -rotate-90 mb-2">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <section className="bg-[#0F1E30] py-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {stats.map((s, i) => (
              <div key={i} className="py-10 px-6 text-center group">
                <div className="text-4xl lg:text-5xl font-display font-bold text-white mb-1">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <div className="text-white/40 text-xs uppercase tracking-widest">{s.label}</div>
                <div className="w-6 h-0.5 bg-[#C0392B] mx-auto mt-3 group-hover:w-12 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ INTRO SECTION ═══ */}
      <section className="py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <p className="section-label mb-3">What We Can Do</p>
              <div className="section-divider" />
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-[#0F1E30] leading-tight mb-6">
                Innovative Product Range
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Apple Chemie is the leading manufacturer and supplier of superior construction chemicals. We manufacture more than 200 products which are supplied to some of the biggest construction companies, widely used in Residential, Industrial, Commercial and Infrastructural projects.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                From Roads & Bridges to Irrigation, Metro Systems to Tunnels — our chemistry powers the infrastructure of modern India. All products comply with National & International Standards.
              </p>
              <Link href="/products" className="btn-primary inline-flex">
                <span>View All Products</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 reveal reveal-delay-2">
              <div className="space-y-4">
                <div className="relative h-56 overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=500&q=80"
                    alt="Construction"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0F1E30]/80 to-transparent">
                    <p className="text-white text-sm font-semibold">Waterproofing</p>
                  </div>
                </div>
                <div className="relative h-36 overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1565008576549-57569a49371d?w=500&q=80"
                    alt="Admixtures"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#0F1E30]/80 to-transparent">
                    <p className="text-white text-sm font-semibold">Admixtures</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="relative h-36 overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1590959651373-a3db0f38a961?w=500&q=80"
                    alt="Sealants"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#0F1E30]/80 to-transparent">
                    <p className="text-white text-sm font-semibold">Sealants</p>
                  </div>
                </div>
                <div className="relative h-56 overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500&q=80"
                    alt="Grouts"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0F1E30]/80 to-transparent">
                    <p className="text-white text-sm font-semibold">Grouts & Repair</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ WHY APPLE CHEMIE ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <p className="section-label mb-3">Great & Awesome Features</p>
            <div className="section-divider mx-auto" />
            <h2 className="font-display text-4xl font-bold text-[#0F1E30] mt-2">
              Why Apple Chemie
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} p-8 border border-gray-100 hover:border-[#C0392B]/30 hover:shadow-xl transition-all duration-400 group`}
              >
                <div className="w-14 h-14 bg-[#FAF8F4] group-hover:bg-[#C0392B] text-[#C0392B] group-hover:text-white flex items-center justify-center mb-5 transition-all duration-300">
                  {f.icon}
                </div>
                <h3 className="font-display font-bold text-[#0F1E30] text-lg mb-3">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ QUOTE / CTA SECTION ═══ */}
      <section className="relative py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1513828583688-c52646db42da?w=1920&q=80)' }}
        />
        <div className="absolute inset-0 bg-[#0F1E30]/88" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="reveal">
            <svg className="w-10 h-10 text-[#C0392B] mx-auto mb-6 opacity-70" fill="currentColor" viewBox="0 0 32 32">
              <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
            </svg>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Quality Comes First
            </h2>
            <p className="text-white/70 text-lg mb-4 leading-relaxed max-w-2xl mx-auto">
              Quality is never an accident; it is always the result of high intention, sincere effort, intelligent direction and skillful execution.
            </p>
            <p className="text-[#C0392B] font-semibold tracking-widest text-sm uppercase">— Vivek Naik, Founder</p>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <Link href="/about" className="btn-primary">
                <span>Our Story</span>
              </Link>
              <Link href="/contact" className="btn-outline">
                <span>Get a Quote</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SECTORS SERVED ═══ */}
      <section className="py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal">
            <p className="section-label mb-3">Our Reach</p>
            <div className="section-divider mx-auto" />
            <h2 className="font-display text-4xl font-bold text-[#0F1E30] mt-2">
              Sectors We Serve
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 reveal">
            {[
              { label: 'Roads & Bridges', icon: '🛣️' },
              { label: 'Irrigation', icon: '💧' },
              { label: 'Infrastructure', icon: '🏗️' },
              { label: 'Industries', icon: '🏭' },
              { label: 'Real Estate', icon: '🏢' },
              { label: 'Metro & Tunnels', icon: '🚇' },
            ].map((s) => (
              <div key={s.label} className="bg-white border border-gray-100 p-6 text-center hover:border-[#C0392B]/30 hover:shadow-lg transition-all group">
                <div className="text-3xl mb-3">{s.icon}</div>
                <p className="text-[#0F1E30] font-semibold text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CERTIFICATIONS ═══ */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center section-label mb-10 reveal">Internationally Trusted — Certified Excellence</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 reveal">
            {[
              { name: 'BIS', full: 'Bureau of Indian Standards', img: 'https://www.applechemie.com/assets/images/cert-1.png' },
              { name: 'CE', full: 'European Conformity', img: 'https://www.applechemie.com/assets/images/cert-2.png' },
              { name: 'Dun & Bradstreet', full: 'D&B Verified', img: 'https://www.applechemie.com/assets/images/cert-3.png' },
              { name: 'DNV-GL', full: 'DNV-GL Certified', img: 'https://www.applechemie.com/assets/images/cert-4.png' },
            ].map((c) => (
              <div key={c.name} className="cert-badge flex-col gap-3">
                <img src={c.img} alt={c.name} className="h-12 object-contain grayscale hover:grayscale-0 transition" />
                <p className="text-xs text-gray-400 text-center mt-2">{c.full}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CLIENT MARQUEE ═══ */}
      <section className="py-16 bg-[#0F1E30] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-8">
          <p className="text-center text-white/40 text-xs uppercase tracking-[0.2em]">They Always Trust Us</p>
        </div>
        <div className="overflow-hidden">
          <div className="marquee-track">
            {[...clients, ...clients].map((src, i) => (
              <div key={i} className="flex-shrink-0 w-36 h-16 mx-6 flex items-center justify-center">
                <img
                  src={src}
                  alt={`Client ${i}`}
                  className="max-h-12 max-w-full object-contain filter brightness-0 invert opacity-50 hover:opacity-80 transition"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONTACT CTA ═══ */}
      <section className="py-20 bg-[#C0392B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center reveal">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Our technical team is standing by. Get expert guidance on the right construction chemicals for your specific application.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="bg-white text-[#C0392B] px-8 py-3.5 font-bold text-sm uppercase tracking-wide hover:bg-[#FAF8F4] transition inline-block">
              Contact Us Today
            </Link>
            <a href="tel:+919822471468" className="border-2 border-white text-white px-8 py-3.5 font-bold text-sm uppercase tracking-wide hover:bg-white/10 transition inline-block">
              +91 98224 71468
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
