'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useScrollReveal } from '@/components/useScrollReveal';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  useScrollReveal();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero pt-36 pb-20">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/" className="text-white/40 text-sm hover:text-white/70 transition">Home</Link>
            <span className="text-white/30">›</span>
            <span className="text-white/60 text-sm">Contact</span>
          </div>
          <p className="section-label mb-3">We Wanna Hear From You!</p>
          <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight">
            Contact Us
          </h1>
          <p className="text-white/60 mt-4 text-lg max-w-xl">
            Our technical experts are ready to help. Reach out for product guidance, project consultations, or general enquiries.
          </p>
        </div>
      </section>

      {/* Contact Info Bar */}
      <section className="bg-[#C0392B] py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6 text-center sm:text-left">
            <a href="https://maps.google.com/?q=Nagpur,Maharashtra,India" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 text-white hover:text-white/80 transition justify-center sm:justify-start">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm font-medium">Nagpur, Maharashtra, India</span>
            </a>
            <a href="mailto:sales@applechemie.com"
              className="flex items-center gap-3 text-white hover:text-white/80 transition justify-center sm:justify-start">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm font-medium">sales@applechemie.com</span>
            </a>
            <a href="tel:+919822471468"
              className="flex items-center gap-3 text-white hover:text-white/80 transition justify-center sm:justify-start">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-sm font-medium">+91 98224 71468</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Contact */}
      <section className="py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Form */}
            <div className="lg:col-span-3 reveal">
              <h2 className="font-display text-3xl font-bold text-[#0F1E30] mb-2">Send Us a Message</h2>
              <div className="section-divider" />
              <p className="text-gray-500 text-sm mb-8">
                Fill out the form below and our team will get back to you within one business day.
              </p>

              {submitted ? (
                <div className="bg-white border border-green-200 p-10 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0F1E30] mb-2">Message Sent!</h3>
                  <p className="text-gray-500">Thank you for reaching out. Our team will be in touch with you shortly.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', company: '', subject: '', message: '' }); }}
                    className="mt-6 text-[#C0392B] text-sm underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your company"
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className="form-input"
                    >
                      <option value="">Select a subject...</option>
                      <option>Product Enquiry</option>
                      <option>Technical Support</option>
                      <option>Distributor / Partnership</option>
                      <option>Quote Request</option>
                      <option>General Enquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project or query..."
                      className="form-input resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Side Info */}
            <div className="lg:col-span-2 space-y-6 reveal reveal-delay-2">

              {/* Quick Contact Cards */}
              <div className="bg-[#0F1E30] text-white p-7">
                <h3 className="font-display text-xl font-bold mb-5">Direct Contact</h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4 border-b border-white/10 pb-5">
                    <div className="w-10 h-10 bg-[#C0392B]/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-[#C0392B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Visit Us</p>
                      <p className="text-white text-sm">Nagpur, Maharashtra, India</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 border-b border-white/10 pb-5">
                    <div className="w-10 h-10 bg-[#C0392B]/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-[#C0392B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Email Us</p>
                      <a href="mailto:sales@applechemie.com" className="text-white text-sm hover:text-[#C0392B] transition">
                        sales@applechemie.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#C0392B]/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-[#C0392B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Call Us</p>
                      <a href="tel:+919822471468" className="text-white text-sm hover:text-[#C0392B] transition">
                        +91 98224 71468
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="relative h-52 bg-gray-200 overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d238019.79168895744!2d78.88427!3d21.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37cf76e922be!2sNagpur%2C+Maharashtra!5e0!3m2!1sen!2sin!4v1682000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Apple Chemie Location"
                />
              </div>

              {/* Business Hours */}
              <div className="bg-white border border-gray-100 p-6">
                <h4 className="font-semibold text-[#0F1E30] text-sm uppercase tracking-widest mb-4">Business Hours</h4>
                <div className="space-y-2">
                  {[
                    { day: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
                    { day: 'Saturday', time: '9:00 AM – 2:00 PM' },
                    { day: 'Sunday', time: 'Closed' },
                  ].map((h) => (
                    <div key={h.day} className="flex justify-between text-sm">
                      <span className="text-gray-500">{h.day}</span>
                      <span className="text-[#0F1E30] font-medium">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Distributors */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12 reveal">
            <p className="section-label mb-3">International Network</p>
            <div className="section-divider mx-auto" />
            <h2 className="font-display text-4xl font-bold text-[#0F1E30] mt-2">Our Distributors</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
            <div className="border border-gray-100 p-8 hover:border-[#C0392B]/30 hover:shadow-lg transition-all group">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#C0392B] flex items-center justify-center text-white font-bold text-sm">NP</div>
                <div>
                  <p className="font-bold text-[#0F1E30]">Nepal</p>
                  <p className="text-gray-400 text-xs">International Distributor</p>
                </div>
              </div>
              <h3 className="font-display font-bold text-[#0F1E30] mb-3">
                S.Tech Engineering and Construction Co (P) Ltd
              </h3>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#C0392B] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Bagdol-4, Lalitpur, Nepal — 380015</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#C0392B] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+9779851222352" className="hover:text-[#C0392B] transition">+977 985 122 2352</a>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#C0392B] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:sconsortium.ajay@gmail.com" className="hover:text-[#C0392B] transition text-xs">sconsortium.ajay@gmail.com</a>
                </div>
              </div>
            </div>

            {/* Tanzania placeholder */}
            <div className="border border-gray-100 p-8 hover:border-[#C0392B]/30 hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#0F1E30] flex items-center justify-center text-white font-bold text-sm">TZ</div>
                <div>
                  <p className="font-bold text-[#0F1E30]">Tanzania</p>
                  <p className="text-gray-400 text-xs">International Distributor</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                For distributor enquiries in Tanzania, please reach out to our main office.
              </p>
              <a href="mailto:sales@applechemie.com" className="mt-4 inline-flex items-center gap-1 text-[#C0392B] text-sm font-semibold hover:underline">
                Contact Us →
              </a>
            </div>

            {/* Sri Lanka placeholder */}
            <div className="border border-gray-100 p-8 hover:border-[#C0392B]/30 hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#0F1E30] flex items-center justify-center text-white font-bold text-sm">LK</div>
                <div>
                  <p className="font-bold text-[#0F1E30]">Sri Lanka</p>
                  <p className="text-gray-400 text-xs">International Distributor</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                For distributor enquiries in Sri Lanka, please reach out to our main office.
              </p>
              <a href="mailto:sales@applechemie.com" className="mt-4 inline-flex items-center gap-1 text-[#C0392B] text-sm font-semibold hover:underline">
                Contact Us →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
