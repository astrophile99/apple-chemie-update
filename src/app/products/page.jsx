'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useScrollReveal } from '@/components/useScrollReveal';

const categories = ['All Products', 'Roads & Bridges', 'Irrigation Sector', 'Infrastructure', 'Industries', 'Real Estate'];

const products = [
  { id: 1, name: 'AC-CURE-S(W)', desc: 'Water Based Curing Compound', img: 'https://www.applechemie.com/assets/images/products/prod-2.jpg', cats: ['Roads & Bridges', 'Infrastructure'] },
  { id: 2, name: 'AC-CURE-R(M)', desc: 'Resin Based Aluminised Curing Compound', img: 'https://www.applechemie.com/assets/images/products/prod-3.JPG', cats: ['Roads & Bridges'] },
  { id: 3, name: 'AC-CURE-R(MS)', desc: 'Resin Based Aluminised Curing Compound', img: 'https://www.applechemie.com/assets/images/products/prod-4.jpg', cats: ['Roads & Bridges'] },
  { id: 4, name: 'AC-PQC-PATCH-GROUT', desc: 'Fast setting, Non Shrink, Early High Strength Grout', img: 'https://www.applechemie.com/assets/images/products/prod-5.JPG', cats: ['Roads & Bridges', 'Infrastructure'] },
  { id: 5, name: 'AC-BOND-AID', desc: 'Single Component Acrylic Polymer Bonding Agent', img: 'https://www.applechemie.com/assets/images/products/prod-6.jpg', cats: ['Roads & Bridges', 'Infrastructure', 'Real Estate'] },
  { id: 6, name: 'AC-DUR-BOND', desc: 'Epoxy Resin Concrete Bonding Agent', img: 'https://www.applechemie.com/assets/images/products/prod-7.jpg', cats: ['Infrastructure', 'Industries'] },
  { id: 7, name: 'AC-BREAK-BOND', desc: 'Bond Breaker for Match Casting Segment', img: 'https://www.applechemie.com/assets/images/products/prod-8.jpg', cats: ['Infrastructure'] },
  { id: 8, name: 'AC-DUR-REP(S)', desc: 'Epoxy Resin for Concrete Repairs', img: 'https://www.applechemie.com/assets/images/products/prod-9.jpg', cats: ['Roads & Bridges', 'Infrastructure', 'Industries'] },
  { id: 9, name: 'AC-REPAIR-10', desc: 'Cementitious Repair Mortar for RCC Repair', img: 'https://www.applechemie.com/assets/images/products/prod-10.jpg', cats: ['Infrastructure', 'Real Estate'] },
  { id: 10, name: 'AC-ACRYLATE-REPAIR', desc: 'Acrylic Repair Mortar System', img: 'https://www.applechemie.com/assets/images/products/prod-11.jpg', cats: ['Infrastructure', 'Real Estate'] },
  { id: 11, name: 'AC-POLYCRETE', desc: 'Universal Polymer Agent', img: 'https://www.applechemie.com/assets/images/products/prod-12.jpg', cats: ['Infrastructure', 'Real Estate'] },
  { id: 12, name: 'AC-PQC-INJECTO', desc: 'Low Viscous Injectable Resin', img: 'https://www.applechemie.com/assets/images/products/prod-13.jpg', cats: ['Roads & Bridges', 'Infrastructure'] },
  { id: 13, name: 'AC-PQC-PATCHGROUT', desc: 'Fast Setting, High Strength Patch Grout', img: 'https://www.applechemie.com/assets/images/products/prod-14.JPG', cats: ['Roads & Bridges'] },
  { id: 14, name: 'AQUAGUARD FLEX', desc: 'Elastomeric Flexible Slurry Coating', img: 'https://www.applechemie.com/assets/images/products/prod-15.jpg', cats: ['Irrigation Sector', 'Real Estate'] },
  { id: 15, name: 'AQUAGUARD-2G', desc: 'Crystalline Penetrating Waterproofing Slurry', img: 'https://www.applechemie.com/assets/images/products/prod-16.jpeg', cats: ['Irrigation Sector', 'Real Estate'] },
  { id: 16, name: 'AC-WPM-300', desc: 'Water Based Epoxy Coating', img: 'https://www.applechemie.com/assets/images/products/prod-17.JPG', cats: ['Industries', 'Real Estate'] },
  { id: 17, name: 'AC-IMPRO-L', desc: 'Waterproofing and Plasticizing Admixture', img: 'https://www.applechemie.com/assets/images/products/prod-18.jpg', cats: ['Irrigation Sector', 'Real Estate'] },
  { id: 18, name: 'AC-FLEX-CL', desc: 'Anti Carbonation Coating', img: 'https://www.applechemie.com/assets/images/products/prod-19.jpg', cats: ['Infrastructure', 'Industries'] },
  { id: 19, name: 'AC-CORROGUARD', desc: 'Corrosion Inhibitor', img: 'https://www.applechemie.com/assets/images/products/prod-20.jpg', cats: ['Roads & Bridges', 'Infrastructure'] },
  { id: 20, name: 'AC-CORROGUARD (BP)', desc: 'Bipolar Concrete Penetrating Corrosion Inhibitor', img: 'https://www.applechemie.com/assets/images/products/prod-21.jpg', cats: ['Roads & Bridges', 'Infrastructure'] },
  { id: 21, name: 'AC-DUR-CRE', desc: 'Anti Corrosive Epoxy Coating', img: 'https://www.applechemie.com/assets/images/products/prod-22.jpg', cats: ['Industries'] },
  { id: 22, name: 'AC-POLYSEAL', desc: 'Polysulphide Sealant', img: 'https://www.applechemie.com/assets/images/products/prod-23.jpg', cats: ['Roads & Bridges', 'Irrigation Sector', 'Infrastructure'] },
  { id: 23, name: 'AC-DUR-SBA-G', desc: 'Precast Segment Bonding Adhesive', img: 'https://www.applechemie.com/assets/images/products/prod-24.jpg', cats: ['Infrastructure'] },
  { id: 24, name: 'AC-LOK-FIX', desc: 'Epoxy Resin Anchor Grout for Bars & Bolts', img: 'https://www.applechemie.com/assets/images/products/prod-25.JPG', cats: ['Infrastructure', 'Industries'] },
  { id: 25, name: 'AC-DUR-BS', desc: 'Bituminous Sealant', img: 'https://www.applechemie.com/assets/images/products/prod-26.JPG', cats: ['Roads & Bridges'] },
  { id: 26, name: 'AC-PLAST-BV-M4', desc: 'Plasticizer for Concreting', img: 'https://www.applechemie.com/assets/images/products/prod-27.PNG', cats: ['Roads & Bridges', 'Infrastructure', 'Real Estate'] },
  { id: 27, name: 'AC-MENT-BV-430-A3', desc: 'Super Plasticizing Retarder', img: 'https://www.applechemie.com/assets/images/products/prod-28.jpg', cats: ['Infrastructure'] },
  { id: 28, name: 'ViscoFlux-2203+', desc: 'Mid PCE Base High Performance Admixture', img: 'https://www.applechemie.com/assets/images/products/prod-29.jpg', cats: ['Roads & Bridges', 'Infrastructure'] },
  { id: 29, name: 'ViscoFlux-5507', desc: 'Hyper Plasticizer on Modified PCE Base', img: 'https://www.applechemie.com/assets/images/products/prod-30.jpg', cats: ['Roads & Bridges', 'Infrastructure'] },
  { id: 30, name: 'AC-PLAST-AEA-C', desc: 'Air Entraining & Plasticising Admixture', img: 'https://www.applechemie.com/assets/images/products/prod-31.jpg', cats: ['Roads & Bridges'] },
  { id: 31, name: 'AC-SPRAYSET-163', desc: 'Alkali Free Set Accelerator', img: 'https://www.applechemie.com/assets/images/products/prod-32.jpg', cats: ['Infrastructure'] },
  { id: 32, name: 'AC-SETFAST-P', desc: 'Accelerator (Powder)', img: 'https://www.applechemie.com/assets/images/products/prod-33.jpg', cats: ['Infrastructure'] },
  { id: 33, name: 'AC-SETFAST-L', desc: 'Accelerator (Liquid)', img: 'https://www.applechemie.com/assets/images/products/prod-34.jpg', cats: ['Infrastructure'] },
  { id: 34, name: 'AC-W(08)', desc: 'Pumping Aid', img: 'https://www.applechemie.com/assets/images/products/prod-34-2.jpg', cats: ['Infrastructure', 'Real Estate'] },
  { id: 35, name: 'AC-MOULD-KOTE (O)', desc: 'Oil Based Mould Release Agent', img: 'https://www.applechemie.com/assets/images/products/prod-35.jpg', cats: ['Infrastructure', 'Industries'] },
  { id: 36, name: 'AC-MOULD-KOTE (W)', desc: 'Water Based Mould Release Agent', img: 'https://www.applechemie.com/assets/images/products/prod-36.jpg', cats: ['Infrastructure', 'Industries'] },
  { id: 37, name: 'AC-GROUT-H1', desc: 'Non Shrink, High Strength Grout', img: 'https://www.applechemie.com/assets/images/products/prod-37.bmp', cats: ['Infrastructure', 'Industries'] },
  { id: 38, name: 'AC-CABLE-GROUT', desc: 'Non Shrink Cementitious Grout', img: 'https://www.applechemie.com/assets/images/products/prod-38.bmp', cats: ['Roads & Bridges', 'Infrastructure'] },
  { id: 39, name: 'AC-CABLE-GROUT (HF)', desc: 'Hydrogen Free Expansion Grouting Admixture', img: 'https://www.applechemie.com/assets/images/products/prod-39.jpg', cats: ['Roads & Bridges', 'Infrastructure'] },
  { id: 40, name: 'AC-HARDTOP', desc: 'Non-metallic Floor Hardener', img: 'https://www.applechemie.com/assets/images/products/prod-40.bmp', cats: ['Industries', 'Real Estate'] },
  { id: 41, name: 'AC-CRYSTACRETE', desc: 'Crystalline Concrete Additive', img: 'https://www.applechemie.com/assets/images/products/prod-41.jpg', cats: ['Irrigation Sector', 'Real Estate'] },
  { id: 42, name: 'AC-PROSEAL', desc: 'Penetrating Concrete Sealer', img: 'https://www.applechemie.com/assets/images/products/prod-42.jpg', cats: ['Infrastructure', 'Industries', 'Real Estate'] },
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [search, setSearch] = useState('');
  useScrollReveal();

  const filtered = products.filter((p) => {
    const catMatch = activeCategory === 'All Products' || p.cats.includes(activeCategory);
    const searchMatch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase());
    return catMatch && searchMatch;
  });

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero pt-36 pb-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/" className="text-white/40 text-sm hover:text-white/70 transition">Home</Link>
            <span className="text-white/30">›</span>
            <span className="text-white/60 text-sm">Products</span>
          </div>
          <p className="section-label mb-3">Great & Awesome Works</p>
          <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight">
            Our Products
          </h1>
          <p className="text-white/60 mt-4 text-lg max-w-xl">
            200+ superior construction chemicals — engineered for every application, backed by 6 patents and decades of R&D.
          </p>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          {/* Search */}
          <div className="mb-8 reveal">
            <div className="relative max-w-md">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="form-input pl-12"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-10 reveal">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
            <div className="ml-auto flex items-center text-gray-400 text-sm">
              <span className="font-semibold text-[#0F1E30]">{filtered.length}</span>
              <span className="ml-1">products</span>
            </div>
          </div>

          {/* Product Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg">No products found matching your search.</p>
              <button onClick={() => { setSearch(''); setActiveCategory('All Products'); }} className="mt-4 text-[#C0392B] text-sm underline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
              {filtered.map((p, i) => (
                <div key={p.id} className="product-card bg-white border border-gray-100 group">
                  <div className="relative h-44 overflow-hidden bg-gray-50">
                    <img
                      src={p.img}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=60';
                      }}
                    />
                    <div className="card-overlay" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-xs leading-snug">{p.desc}</p>
                    </div>
                    {/* Category badges */}
                    <div className="absolute top-2 left-2 z-10">
                      {p.cats.slice(0, 1).map((c) => (
                        <span key={c} className="bg-[#C0392B] text-white text-[10px] px-1.5 py-0.5 font-semibold uppercase tracking-wide">
                          {c.split(' ')[0]}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">{p.desc}</p>
                    <h3 className="font-display font-bold text-[#0F1E30] text-sm leading-tight">{p.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0F1E30]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="font-display text-3xl font-bold text-white mb-3">
              Need Help Choosing the Right Product?
            </h3>
            <p className="text-white/60 leading-relaxed">
              Our technical team is always ready to assist. We'll help you identify the perfect construction chemical solution for your specific application and project requirements.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 lg:justify-end">
            <Link href="/contact" className="btn-primary">
              <span>Talk to Our Experts</span>
            </Link>
            <a href="tel:+919822471468" className="btn-outline">
              <span>+91 98224 71468</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
