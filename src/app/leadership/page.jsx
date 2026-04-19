'use client';
import Link from 'next/link';
import { useScrollReveal } from '@/components/useScrollReveal';

export default function LeadershipPage() {
  useScrollReveal();

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero pt-36 pb-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/" className="text-white/40 text-sm hover:text-white/70 transition">Home</Link>
            <span className="text-white/30">›</span>
            <span className="text-white/60 text-sm">Leadership</span>
          </div>
          <p className="section-label mb-3">Our Visionaries</p>
          <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight">
            Leadership
          </h1>
          <p className="text-white/60 mt-4 text-lg max-w-xl">
            Driven by vision, guided by expertise — the minds behind India's construction chemical revolution.
          </p>
        </div>
      </section>

      {/* Vivek Naik */}
      <section className="py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            {/* Photo + Quick Facts */}
            <div className="lg:col-span-2 reveal">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#C0392B]/30" />
                <img
                  src="https://www.applechemie.com/assets/images/team-vn.jpg"
                  alt="Vivek Naik"
                  className="relative z-10 w-full h-[440px] object-cover object-top"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80';
                  }}
                />
                <div className="relative z-10 bg-[#0F1E30] text-white p-6 mt-0">
                  <p className="font-display text-2xl font-bold">Vivek Naik</p>
                  <p className="text-[#C0392B] text-sm font-semibold tracking-widest uppercase mt-1">Founder & Managing Director</p>
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                    <p className="text-white/50 text-xs">B.E. Civil — VJIT, Mumbai</p>
                    <p className="text-white/50 text-xs">IIM Ahmedabad Alumni</p>
                    <p className="text-white/50 text-xs">Former President, Indian Concrete Institute (ICI)</p>
                    <p className="text-white/50 text-xs">300+ Research Papers</p>
                    <p className="text-white/50 text-xs">FICCI Best Innovator Award, 2014</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:col-span-3 reveal reveal-delay-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-px bg-[#C0392B]" />
                <span className="text-[#C0392B] text-xs font-bold tracking-widest uppercase">Founder's Vision</span>
              </div>
              <p className="text-gray-600 leading-[1.9] mb-5 text-[1.05rem]">
                Few years ago, a small contractor based in Nagpur had an idea that completely revolutionized the Construction Chemical Business in India. In the year 2009, when Vivek Naik started his own company, India used to import most of the chemicals that were used in construction. India not only had a huge void in innovation but no one even dared to compete with the ideas that India gravely relied upon.
              </p>
              <p className="text-gray-600 leading-[1.9] mb-5 text-[1.05rem]">
                Vivek Naik entered the construction chemicals business — severely dominated by foreign companies — with a promise of innovation. He realized that for India to emphasize its power to innovate, someone had to begin. Thus, he left a highly recognized job to create Apple Chemie.
              </p>
              <p className="text-gray-600 leading-[1.9] mb-5 text-[1.05rem]">
                Mr. Naik is a civil engineer from VJIT, Mumbai, an IIM Ahmedabad alumnus, and the former President of the Indian Concrete Institute (ICI). He has also written more than 300 research papers on varied topics. Having been recognized not only by India's biggest institutions but also by some of the most prominent foreign entities, Mr. Naik has a stature that his clients extremely revere.
              </p>
              <p className="text-gray-600 leading-[1.9] mb-5 text-[1.05rem]">
                The year 2014 became a turning point for Apple Chemie. Mr. Naik, with his innovatory capabilities, seized a patent to manufacture <strong className="text-[#0F1E30]">PCE in India</strong> — making Apple Chemie the first indigenous manufacturers of PCE in the country. The Government of India honoured Mr. Naik for the same and Apple Chemie was given the <strong className="text-[#0F1E30]">Best Innovator Award by FICCI</strong>. After the huge success of 2014, Apple Chemie filed a patent for its product every year — currently holding six patents.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { val: '6', label: 'Patents Filed' },
                  { val: '300+', label: 'Research Papers' },
                  { val: '2009', label: 'Founded' },
                ].map((s) => (
                  <div key={s.label} className="text-center bg-white border border-gray-100 p-5">
                    <div className="font-display text-3xl font-bold text-[#C0392B]">{s.val}</div>
                    <div className="text-gray-400 text-xs mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="bg-white py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="border-t border-gray-100" />
        </div>
      </div>

      {/* Rohit Naik */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            {/* Bio - reversed on large screen */}
            <div className="lg:col-span-3 lg:order-1 reveal">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-px bg-[#C0392B]" />
                <span className="text-[#C0392B] text-xs font-bold tracking-widest uppercase">Next Generation</span>
              </div>
              <p className="text-gray-600 leading-[1.9] mb-5 text-[1.05rem]">
                Rohit Naik often says that Concrete runs in his blood — and there's a good reason for it. At the innocent age of six, Rohit could effortlessly tell names of all the chemicals that his father used to work with. He had seen his father grow as an entrepreneur and his liking to the world of construction and chemicals grew with it.
              </p>
              <p className="text-gray-600 leading-[1.9] mb-5 text-[1.05rem]">
                Rohit did his civil engineering at YCCE and Project Engineering Management from NICMR, Pune. When he concluded his studies, he had different plans. Right after Post Grad studies, he was selected to work with <strong className="text-[#0F1E30]">Leighton Group, Australia's biggest Construction Company</strong> — joining as Business Development and Value Engineer. Here he interacted and dealt with some of the giants of the construction space, learning how to add value to every project.
              </p>
              <p className="text-gray-600 leading-[1.9] mb-5 text-[1.05rem]">
                Rohit Naik's primary goal is to put Apple Chemie on a global map and make it one of the best indigenous manufacturers. Right after he joined, Apple Chemie started doing business beyond its horizon. Today, Apple Chemie has not only become Central India's largest Construction Chemical producer and supplier but also an <strong className="text-[#0F1E30]">exporter to Nepal, Tanzania, and Sri Lanka</strong>.
              </p>
              <div className="mt-6 p-6 border border-gray-100 bg-[#FAF8F4]">
                <p className="font-display text-lg text-[#0F1E30] italic leading-relaxed">
                  "It's amazing to work with your father — but even better to work with your hero."
                </p>
                <p className="text-[#C0392B] text-sm font-semibold mt-3">— Rohit Naik</p>
              </div>
            </div>

            {/* Photo */}
            <div className="lg:col-span-2 lg:order-2 reveal reveal-delay-2">
              <div className="relative">
                <div className="absolute -top-4 -right-4 w-full h-full border-2 border-[#C0392B]/30" />
                <img
                  src="https://www.applechemie.com/assets/images/team-rn.jpg"
                  alt="Rohit Naik"
                  className="relative z-10 w-full h-[440px] object-cover object-top"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80';
                  }}
                />
                <div className="relative z-10 bg-[#0F1E30] text-white p-6">
                  <p className="font-display text-2xl font-bold">Rohit Naik</p>
                  <p className="text-[#C0392B] text-sm font-semibold tracking-widest uppercase mt-1">Director — Global Operations</p>
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                    <p className="text-white/50 text-xs">B.E. Civil — YCCE</p>
                    <p className="text-white/50 text-xs">Project Engineering Management — NICMR, Pune</p>
                    <p className="text-white/50 text-xs">Former: Leighton Group, Australia</p>
                    <p className="text-white/50 text-xs">Business Development & Value Engineering</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0F1E30]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h3 className="font-display text-3xl font-bold text-white mb-4">
            Guided by Vision, Driven by Innovation
          </h3>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Want to know more about Apple Chemie's journey or explore our product range?
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/about" className="btn-primary">
              <span>Our Story</span>
            </Link>
            <Link href="/products" className="btn-outline">
              <span>Our Products</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
