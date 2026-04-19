'use client';
import Link from 'next/link';
import { useScrollReveal } from '@/components/useScrollReveal';

const certificates = [
  { id: 1, img: 'https://www.applechemie.com/assets/images/acco-1.png', title: 'Certificate of Achievement', year: '2014' },
  { id: 2, img: 'https://www.applechemie.com/assets/images/acco-2.png', title: 'FICCI Best Innovator Award', year: '2014' },
  { id: 3, img: 'https://www.applechemie.com/assets/images/acco-3.png', title: 'Excellence in Manufacturing', year: '2016' },
  { id: 4, img: 'https://www.applechemie.com/assets/images/acco-4.png', title: 'Industry Recognition Award', year: '2018' },
  { id: 5, img: 'https://www.applechemie.com/assets/images/acco-5.png', title: 'Innovation Leadership', year: '2020' },
];

const milestones = [
  { year: '2009', title: 'Apple Chemie Founded', desc: 'Mr. Vivek Naik establishes Apple Chemie in Nagpur, starting with waterproofing solutions.' },
  { year: '2013', title: 'First Patent Filed', desc: 'In just 4 years, Apple Chemie secures its first patent — beginning an unbroken streak of annual filings.' },
  { year: '2014', title: 'FICCI Best Innovator Award', desc: 'First indigenous manufacturers of PCE in India. Government of India and FICCI recognise the achievement.' },
  { year: '2016', title: 'International Expansion', desc: 'Apple Chemie begins exporting to Nepal, Tanzania and Sri Lanka — putting India on the global construction chemicals map.' },
  { year: '2018', title: '200+ Products', desc: 'Product range grows to over 200 SKUs, covering every major construction application.' },
  { year: '2021', title: '6 Patents, 500+ Clients', desc: 'Six filed patents, 15 awards, 1000+ completed projects and 500+ clients across India and internationally.' },
];

export default function AccoladesPage() {
  useScrollReveal();

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero pt-36 pb-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/" className="text-white/40 text-sm hover:text-white/70 transition">Home</Link>
            <span className="text-white/30">›</span>
            <span className="text-white/60 text-sm">Accolades</span>
          </div>
          <p className="section-label mb-3">Recognition & Awards</p>
          <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight">
            Accolades
          </h1>
          <p className="text-white/60 mt-4 text-lg max-w-xl">
            Recognised by India's most respected institutions and international bodies — a testament to relentless innovation and quality.
          </p>
        </div>
      </section>

      {/* Stats Highlight */}
      <section className="bg-[#C0392B] py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: '15', label: 'Awards Won' },
              { val: '6', label: 'Patents Filed' },
              { val: '4', label: 'Certifications' },
              { val: '2014', label: 'FICCI Award Year' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl font-bold text-white">{s.val}</div>
                <div className="text-white/70 text-sm mt-1 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <p className="section-label mb-3">Official Recognition</p>
            <div className="section-divider mx-auto" />
            <h2 className="font-display text-4xl font-bold text-[#0F1E30] mt-2">Certificates & Awards</h2>
            <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm">
              Each certificate represents years of dedicated effort, breakthrough innovation, and an unwavering commitment to quality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
            {certificates.map((cert, i) => (
              <div
                key={cert.id}
                className={`bg-white border border-gray-100 p-6 hover:shadow-2xl hover:border-[#C0392B]/20 transition-all duration-400 group ${i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="bg-[#FAF8F4] p-6 mb-4 flex items-center justify-center min-h-[220px]">
                  <img
                    src={cert.img}
                    alt={cert.title}
                    className="max-h-48 max-w-full object-contain group-hover:scale-102 transition-transform duration-300"
                    onError={(e) => {
                      e.target.parentElement.innerHTML = `<div class="text-gray-300 text-center"><div class="text-5xl mb-2">🏆</div><p class="text-sm">${cert.title}</p></div>`;
                    }}
                  />
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display font-bold text-[#0F1E30] text-lg">{cert.title}</h3>
                    <p className="text-gray-400 text-sm mt-1">Year of Recognition</p>
                  </div>
                  <span className="text-[#C0392B] font-display font-bold text-2xl">{cert.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <p className="section-label mb-3">Our Journey</p>
            <div className="section-divider mx-auto" />
            <h2 className="font-display text-4xl font-bold text-[#0F1E30] mt-2">Milestones</h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2" />

            <div className="space-y-12">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`reveal reveal-delay-${(i % 4) + 1} relative flex gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}
                >
                  {/* Content */}
                  <div className="flex-1 pl-16 md:pl-0">
                    <div className={`bg-white border border-gray-100 p-6 hover:shadow-lg transition-shadow ${i % 2 === 0 ? 'md:mr-10' : 'md:ml-10'}`}>
                      <span className="text-[#C0392B] font-bold text-sm tracking-widest">{m.year}</span>
                      <h3 className="font-display font-bold text-[#0F1E30] text-xl mt-1 mb-2">{m.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
                    </div>
                  </div>

                  {/* Dot — hidden on mobile, shown on md+ */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#C0392B] border-4 border-white shadow-md z-10" />

                  {/* Spacer for alternate side */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Summary */}
      <section className="py-16 bg-[#0F1E30]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-10 reveal">
            <p className="text-white/40 text-xs uppercase tracking-[0.2em]">Certification Marks</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 reveal">
            {[
              { name: 'BIS', full: 'Bureau of Indian Standards', img: 'https://www.applechemie.com/assets/images/cert-1.png' },
              { name: 'CE', full: 'European Conformity', img: 'https://www.applechemie.com/assets/images/cert-2.png' },
              { name: 'D&B', full: 'Dun & Bradstreet', img: 'https://www.applechemie.com/assets/images/cert-3.png' },
              { name: 'DNV-GL', full: 'Det Norske Veritas', img: 'https://www.applechemie.com/assets/images/cert-4.png' },
            ].map((c) => (
              <div key={c.name} className="glass-card p-6 flex flex-col items-center gap-4 text-center">
                <img src={c.img} alt={c.name} className="h-12 object-contain filter brightness-0 invert opacity-70" />
                <div>
                  <p className="text-white font-semibold text-sm">{c.name}</p>
                  <p className="text-white/40 text-xs mt-0.5">{c.full}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
