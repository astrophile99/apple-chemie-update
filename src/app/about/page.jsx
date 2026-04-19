'use client';
import Link from 'next/link';
import { useScrollReveal } from '@/components/useScrollReveal';

const pillars = [
  {
    icon: '★',
    title: 'Quality',
    desc: 'We manufacture and deal only in superior construction chemical products. Sold with an assurance of quality and reliability across every application.',
  },
  {
    icon: '◈',
    title: 'Innovation',
    desc: 'We not only believe in great ideas but also trust in their implementation. We grow because of our commitment to innovate the products we offer.',
  },
  {
    icon: '◉',
    title: 'Expertise',
    desc: 'From our warehouse to a construction site, at every stage our products go through highly skilled hands — we prioritize customer problems.',
  },
  {
    icon: '✦',
    title: 'Product Service',
    desc: 'We believe our relationship with clients should be long lasting and full of trust — prioritizing their product needs and offering the best solutions.',
  },
];

const certs = [
  { name: 'BIS', full: 'Bureau of Indian Standards', img: 'https://www.applechemie.com/assets/images/cert-1.png' },
  { name: 'CE', full: 'European Conformity Mark', img: 'https://www.applechemie.com/assets/images/cert-2.png' },
  { name: 'Dun & Bradstreet', full: 'D&B Global Verification', img: 'https://www.applechemie.com/assets/images/cert-3.png' },
  { name: 'DNV-GL', full: 'Det Norske Veritas', img: 'https://www.applechemie.com/assets/images/cert-4.png' },
];

const clients = Array.from({ length: 24 }, (_, i) => ({
  img: `https://www.applechemie.com/assets/images/client-${i + 1}.${i === 19 ? 'jpeg' : i === 21 ? 'jpg' : 'png'}`,
  id: i + 1,
}));

export default function AboutPage() {
  useScrollReveal();

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero pt-36 pb-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Link href="/" className="text-white/40 text-sm hover:text-white/70 transition">Home</Link>
              <span className="text-white/30">›</span>
              <span className="text-white/60 text-sm">Corporate Profile</span>
            </div>
            <p className="section-label mb-3">All About Us</p>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight">
              Our Story
            </h1>
            <p className="text-white/60 mt-4 text-lg max-w-xl">
              The triumphant tale of how Make in India became real — powered by innovation, driven by excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            {/* Timeline / Content */}
            <div className="lg:col-span-3 reveal">
              <p className="text-gray-600 leading-[1.9] mb-6 text-[1.05rem]">
                Many years ago, an apple fell upon someone's head — and we all know what he discovered. When this company began, we didn't think of making it another construction chemical company. When we dived into this industry in 2009, there were already bigger fishes inside the water waiting for us. So what difference did we make which made us the biggest fish in Central India's Construction Chemical business?
              </p>
              <p className="text-gray-600 leading-[1.9] mb-6 text-[1.05rem]">
                Since India opened its market, it became tough for Indian companies to survive. It wasn't that indigenous products lacked expertise or quality — but local audiences' fascination with foreign products stemmed from a lack of innovation. Mr. Vivek Naik, the founder of Apple Chemie, had worked extensively in construction before founding this company. When he left his high-paying job, he knew exactly what he had to do.
              </p>
              <p className="text-gray-600 leading-[1.9] mb-6 text-[1.05rem]">
                Although Apple Chemie began by making waterproofing solutions, it made sure even those products were thoroughly researched and crafted with innovation. This approach became a huge success — and hence the tradition continued. Apple Chemie not only introduced other construction chemicals but also invested bountifully in its R&D. It further included admixtures, grouts, sealants, adhesives, surface treatment chemicals and more. Apple Chemie now produces and supplies <strong className="text-[#0F1E30]">more than 200 products all over India</strong>.
              </p>
              <p className="text-gray-600 leading-[1.9] mb-6 text-[1.05rem]">
                In all these years it has bagged <strong className="text-[#0F1E30]">six patents</strong> under its name — securing its first within just 4 years of inception, and filing at least one each year since. Innovation needs to be dynamic rather than stationary. Apple Chemie's incredible supply management has made innovatory products accessible to every person who needs them. Unlike the norm of bigger companies focusing solely on huge orders, we also prioritized smaller deals — handled with the same zeal.
              </p>
              <div className="mt-8 p-6 border-l-4 border-[#C0392B] bg-white">
                <p className="font-display text-xl text-[#0F1E30] italic leading-relaxed">
                  "Apple Chemie's story is the story of India — a triumphant tale about how <strong>Make in India</strong> is real and can be achieved with innovation."
                </p>
              </div>
            </div>

            {/* Side Info */}
            <div className="lg:col-span-2 space-y-6 reveal reveal-delay-2">
              <div className="bg-[#0F1E30] text-white p-8">
                <h3 className="font-display text-2xl font-bold mb-6">By The Numbers</h3>
                <div className="space-y-5">
                  {[
                    { val: '2009', label: 'Founded' },
                    { val: '200+', label: 'Products' },
                    { val: '6', label: 'Patents Filed' },
                    { val: '500+', label: 'Clients Served' },
                    { val: '15', label: 'Awards Won' },
                    { val: '3+', label: 'Countries Exported' },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center justify-between border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <span className="text-white/60 text-sm">{s.label}</span>
                      <span className="font-display font-bold text-xl text-[#C0392B]">{s.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-gray-100 p-6">
                <h4 className="font-semibold text-[#0F1E30] text-sm uppercase tracking-widest mb-4">Export Markets</h4>
                <div className="flex flex-wrap gap-2">
                  {['Nepal', 'Tanzania', 'Sri Lanka'].map((c) => (
                    <span key={c} className="px-3 py-1.5 bg-[#FAF8F4] border border-gray-200 text-sm text-gray-600">{c}</span>
                  ))}
                </div>
              </div>

              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80"
                alt="Construction Site"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <div className="reveal">
              <p className="section-label mb-3">Why Us</p>
              <div className="section-divider" />
              <h2 className="font-display text-4xl font-bold text-[#0F1E30] leading-tight">
                Apple Chemie is Central India's Largest Construction Chemical Manufacturer
              </h2>
            </div>
            <div className="reveal reveal-delay-2">
              <p className="text-gray-600 leading-relaxed">
                At Apple Chemie India Pvt. Ltd., we have always believed in collective and mutual progress. We achieve this by manufacturing superior quality construction chemicals, giving ample space to ideas so that innovation can always sustain, and assembling a great team where every individual has a defined role to make the company better than it was the day before.
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                Our technical team is always ready to take customer queries and provide solutions. That's why we have managed to work with many of the big giants — both in the Public and Private sector. Our products have a wide range of usability: Roads, Bridges, Irrigation, Infrastructure, Tunnels, Metros, Industries and more.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((p, i) => (
              <div
                key={p.title}
                className={`reveal reveal-delay-${i + 1} group border border-gray-100 p-8 hover:border-[#C0392B]/40 hover:shadow-xl transition-all duration-300`}
              >
                <div className="text-[#C0392B] text-3xl mb-4 group-hover:scale-110 transition-transform">{p.icon}</div>
                <h3 className="font-display font-bold text-[#0F1E30] text-xl mb-3">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <p className="section-label mb-2">Internationally Trusted</p>
            <div className="section-divider mx-auto" />
            <h2 className="font-display text-4xl font-bold text-[#0F1E30] mt-2">Certifications</h2>
            <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm">
              Over the years Apple Chemie has achieved the most pertinent certifications, issued by some of the world's major certifying bodies.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 reveal">
            {certs.map((c) => (
              <div key={c.name} className="cert-badge flex-col gap-4">
                <img src={c.img} alt={c.name} className="h-16 object-contain" />
                <div className="text-center">
                  <p className="font-semibold text-[#0F1E30] text-sm">{c.name}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{c.full}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <p className="section-label mb-2">They Always Trust Us</p>
            <div className="section-divider mx-auto" />
            <h2 className="font-display text-4xl font-bold text-[#0F1E30] mt-2">Our Clients</h2>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 reveal">
            {clients.map((c) => (
              <div
                key={c.id}
                className="h-20 border border-gray-100 flex items-center justify-center p-4 hover:border-gray-300 hover:shadow-sm transition-all"
              >
                <img
                  src={c.img}
                  alt={`Client ${c.id}`}
                  className="max-h-full max-w-full object-contain filter grayscale hover:grayscale-0 transition"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
