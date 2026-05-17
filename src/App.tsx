import { useState } from 'react';
import { 
  ArrowRight, 
  PhoneCall, 
  ChevronRight,
  Star,
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight
} from 'lucide-react';

import InstagramIcon from './components/InstagramIcon';

import { siteConfig } from './config/siteConfig';
import PremiumServicesGrid from './components/PremiumServicesGrid';
import StrategyScheduler from './components/StrategyScheduler';

export default function App() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const navy = siteConfig.primaryColor;
  const gold = siteConfig.accentColor;

  const faqs = [
    {
      q: "What services do you provide for Amazon sellers?",
      a: "We handle everything from product listing optimization, backend keyword research, A+ content design, PPC ad management, to brand registry protection. Our clients see an average 34% reduction in wasted ad spend while growing their organic rankings."
    },
    {
      q: "Can I hire you for just one platform like only Shopify or only TikTok?",
      a: "Absolutely! All three services — Amazon, Shopify, and TikTok Shop — are completely separate. You can pick exactly the help you need. Many clients start with one platform and expand later as they grow."
    },
    {
      q: "How does the TikTok Shop creator program work?",
      a: "We set up your TikTok seller account, send free product samples to hundreds of active video creators, and manage the entire affiliate commission system. One great creator video can sell thousands of units within days."
    },
    {
      q: "Why is a custom Shopify setup better than using lots of apps?",
      a: "Too many monthly apps slow down your store and cost a fortune. We replace them with clean, fast custom code that loads in under one second — saving you money while converting more visitors into buyers."
    },
    {
      q: "What happens during the free consultation call?",
      a: "During our 30-minute call, we review your current store or listings together, identify quick wins, and create a simple growth plan tailored to your business. It's completely free with zero pressure to sign up."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-amber-600 selection:text-white pb-12">
      
      {/* ─── NAVIGATION ──────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/90 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo + Brand Name */}
          <a href="#" className="flex items-center gap-3 group">
            <img src={siteConfig.logoImage} alt={siteConfig.companyName} className="w-12 h-12 object-contain group-hover:scale-105 transition-transform" />
            <div className="hidden sm:block">
              <span className="font-extrabold text-[15px] tracking-tight block leading-tight" style={{ color: navy }}>ECOMMERCE WITH</span>
              <span className="font-extrabold text-[15px] tracking-tight block leading-tight" style={{ color: gold }}>IQRA NADEEM</span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold tracking-wide text-slate-600 uppercase">
            <a href="#services-suite" className="hover:text-slate-900 transition-colors flex items-center gap-1.5" style={{ color: navy }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: gold }} />
              {siteConfig.nav.services}
            </a>
            <a href="#consultation-intake" className="hover:text-slate-900 transition-colors">{siteConfig.nav.booking}</a>
            <a href="#contact" className="hover:text-slate-900 transition-colors">Contact</a>
            <a href="#faqs" className="hover:text-slate-900 transition-colors">{siteConfig.nav.faqs}</a>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Instagram quick link */}
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-500 flex items-center justify-center text-white hover:opacity-90 transition-opacity shadow-sm" title="Follow on Instagram">
              <InstagramIcon className="w-4 h-4" />
            </a>

            <a href={`tel:${siteConfig.phoneNumber}`} className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all border border-slate-200">
              <PhoneCall className="w-3.5 h-3.5" style={{ color: gold }} />
              <span>{siteConfig.phoneNumber}</span>
            </a>

            <a href={`mailto:${siteConfig.contactEmail}`} className="px-4 py-2.5 rounded-xl text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1 cursor-pointer uppercase tracking-wide" style={{ backgroundColor: navy }}>
              <Mail className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Email Us</span>
            </a>
          </div>

        </div>
      </header>

      {/* ─── HERO SECTION ────────────────────────────────────────────── */}
      <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden bg-grid-pattern">
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white via-white/80 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs text-xs font-bold" style={{ color: navy }}>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: gold }}></span>
                  <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: gold }}></span>
                </span>
                {siteConfig.tagline}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1]" style={{ color: navy }}>
                {siteConfig.heroHeadline.split('Amazon')[0]}
                <span style={{ color: gold }}>Amazon, Shopify & TikTok Shop</span>
              </h1>

              <p className="text-slate-600 text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {siteConfig.heroSubtext}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <a href="#services-suite" className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-white font-bold text-sm tracking-wide uppercase shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer hover:opacity-90" style={{ backgroundColor: navy }}>
                  Explore Our Services <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#contact" className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 font-bold text-sm transition-all text-center shadow-2xs" style={{ color: navy }}>
                  Get In Touch
                </a>
              </div>

              {/* Stats */}
              <div className="pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center lg:text-left">
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                  <span className="text-xl font-extrabold block" style={{ color: navy }}>{siteConfig.stats.capitalManaged}</span>
                  <span className="text-[11px] text-slate-500 block font-medium mt-0.5">Sales Managed</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                  <span className="text-xl font-extrabold block" style={{ color: gold }}>{siteConfig.stats.acosReduction}</span>
                  <span className="text-[11px] text-slate-500 block font-medium mt-0.5">Ad Cost Savings</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                  <span className="text-xl font-extrabold block" style={{ color: navy }}>{siteConfig.stats.activeCreators}</span>
                  <span className="text-[11px] text-slate-500 block font-medium mt-0.5">Active Creators</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                  <span className="text-xl font-extrabold block" style={{ color: gold }}>{siteConfig.stats.happyClients}</span>
                  <span className="text-[11px] text-slate-500 block font-medium mt-0.5">Happy Clients</span>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium" style={{ backgroundColor: '#F5EFE0', color: navy }}>
                <Star className="w-4 h-4 fill-current" style={{ color: gold }} />
                Trusted by e-commerce brands across Pakistan, UAE, US & UK.
              </div>

            </div>

            {/* Right — Hero Card */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-4 rounded-[2.5rem] transform rotate-1 -z-10" style={{ backgroundColor: navy, opacity: 0.06 }} />
              <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xl space-y-3">
                <div className="flex items-center justify-between px-3 py-2 rounded-xl border border-slate-100" style={{ backgroundColor: '#FAFBFD' }}>
                  <div className="flex items-center gap-2 text-xs font-bold" style={{ color: navy }}>
                    <img src={siteConfig.logoImage} alt="Logo" className="w-5 h-5 object-contain" />
                    <span>Multi-Channel Dashboard</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide" style={{ backgroundColor: '#E8F5E9', color: '#2E7D32' }}>Active</span>
                </div>
                <div className="rounded-2xl overflow-hidden border border-slate-100 aspect-[4/3] bg-slate-100 relative">
                  <img src="/images/hero-ecommerce.jpg" alt="Ecommerce Dashboard" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }} />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm p-2 rounded-lg border border-slate-200 text-xs font-bold shadow-xs" style={{ color: navy }}>⚡ Amazon Rankings Boosted</div>
                  <div className="absolute bottom-3 right-3 p-2 rounded-lg text-xs font-bold text-white shadow-xs" style={{ backgroundColor: navy }}>🔥 TikTok Creators Active</div>
                </div>
                <div className="p-3 rounded-xl text-center text-xs space-y-1" style={{ backgroundColor: '#F5EFE0' }}>
                  <span className="font-bold block" style={{ color: navy }}>Complete E-Commerce Operations</span>
                  <span className="text-slate-600">Amazon · Shopify · TikTok Shop</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── SERVICES SECTION ────────────────────────────────────────── */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PremiumServicesGrid />
      </section>

      {/* ─── BOOKING SECTION ─────────────────────────────────────────── */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StrategyScheduler />
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/* ─── CONTACT SECTION (Direct Email / Instagram / Phone) ────── */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="contact" className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide" style={{ backgroundColor: '#F5EFE0', color: navy }}>
            <MessageCircle className="w-3.5 h-3.5" style={{ color: gold }} />
            Let's Connect
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ color: navy }}>
            Get In Touch <span style={{ color: gold }}>Directly</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Have a question or ready to start? Reach out through any of these channels — we typically respond within a few hours.
          </p>
        </div>

        {/* 3 Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* EMAIL */}
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all text-center space-y-3 group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto shadow-sm" style={{ backgroundColor: '#F5EFE0' }}>
              <Mail className="w-6 h-6" style={{ color: navy }} />
            </div>
            <h3 className="text-sm font-bold" style={{ color: navy }}>Email Us</h3>
            <p className="text-xs text-slate-500">Send us your query anytime and we'll get back to you quickly.</p>
            <span className="inline-flex items-center gap-1 text-xs font-bold group-hover:underline" style={{ color: gold }}>
              {siteConfig.contactEmail}
              <ArrowUpRight className="w-3 h-3" />
            </span>
          </a>

          {/* INSTAGRAM */}
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all text-center space-y-3 group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-500 flex items-center justify-center mx-auto shadow-sm">
              <InstagramIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-sm font-bold" style={{ color: navy }}>Instagram DM</h3>
            <p className="text-xs text-slate-500">Follow us and send a direct message — we're very active on Instagram.</p>
            <span className="inline-flex items-center gap-1 text-xs font-bold group-hover:underline" style={{ color: gold }}>
              {siteConfig.instagramHandle}
              <ArrowUpRight className="w-3 h-3" />
            </span>
          </a>

          {/* PHONE / WHATSAPP */}
          <a
            href={`https://wa.me/${siteConfig.phoneNumber.replace(/[\s\-\(\)]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all text-center space-y-3 group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto shadow-sm" style={{ backgroundColor: '#E8F5E9' }}>
              <Phone className="w-6 h-6 text-emerald-700" />
            </div>
            <h3 className="text-sm font-bold" style={{ color: navy }}>WhatsApp / Call</h3>
            <p className="text-xs text-slate-500">Tap to call or message us directly on WhatsApp for instant support.</p>
            <span className="inline-flex items-center gap-1 text-xs font-bold group-hover:underline" style={{ color: gold }}>
              {siteConfig.phoneNumber}
              <ArrowUpRight className="w-3 h-3" />
            </span>
          </a>

        </div>

        {/* Quick bottom CTA */}
        <div className="mt-6 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ backgroundColor: navy }}>
          <div className="flex items-center gap-3 text-left">
            <img src={siteConfig.logoImage} alt="Logo" className="w-10 h-10 object-contain flex-shrink-0" />
            <div>
              <span className="text-white font-bold text-sm block">Ready to scale your e-commerce brand?</span>
              <span className="text-white/60 text-xs block">Pick any channel above or book a free strategy call today.</span>
            </div>
          </div>
          <a href="#consultation-intake" className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wide transition-all hover:opacity-90 whitespace-nowrap" style={{ backgroundColor: gold, color: navy }}>
            Book Free Call
          </a>
        </div>

      </section>

      {/* ─── FAQs ────────────────────────────────────────────────────── */}
      <section id="faqs" className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide" style={{ backgroundColor: '#F5EFE0', color: navy }}>Common Questions</div>
          <h2 className="text-3xl font-extrabold tracking-tight" style={{ color: navy }}>Frequently Asked Questions</h2>
          <p className="text-slate-600 text-sm">Everything you need to know about our services and how we work.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all shadow-2xs hover:border-slate-300">
                <button type="button" onClick={() => setActiveFaq(isOpen ? null : idx)} className="w-full text-left p-5 font-bold text-sm sm:text-base flex items-center justify-between gap-4 cursor-pointer" style={{ color: navy }}>
                  <span className="leading-snug">{faq.q}</span>
                  <span className={`w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 transition-transform ${isOpen ? 'rotate-90' : ''}`} style={{ color: isOpen ? gold : '#94A3B8' }}>
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 border-t border-slate-100 leading-relaxed animate-fade-in">{faq.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── FOOTER ──────────────────────────────────────────────────── */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 border-t border-slate-200 text-slate-500 text-xs mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-200">
          
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img src={siteConfig.logoImage} alt="Logo" className="w-8 h-8 object-contain" />
              <div>
                <span className="font-extrabold text-xs block" style={{ color: navy }}>ECOMMERCE WITH</span>
                <span className="font-extrabold text-xs block" style={{ color: gold }}>IQRA NADEEM</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">Professional e-commerce scaling services for Amazon, Shopify, and TikTok Shop by Iqra Nadeem.</p>
          </div>

          {/* Services */}
          <div className="space-y-2">
            <h5 className="font-bold uppercase tracking-wide text-[11px]" style={{ color: navy }}>Services</h5>
            <ul className="space-y-1.5 text-xs">
              <li><a href="#services-suite" className="hover:text-slate-900 transition-colors">Amazon FBA Management</a></li>
              <li><a href="#services-suite" className="hover:text-slate-900 transition-colors">Amazon PPC & Advertising</a></li>
              <li><a href="#services-suite" className="hover:text-slate-900 transition-colors">Shopify Store Setup</a></li>
              <li><a href="#services-suite" className="hover:text-slate-900 transition-colors">TikTok Shop & Creators</a></li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="space-y-2">
            <h5 className="font-bold uppercase tracking-wide text-[11px]" style={{ color: navy }}>Contact Us Directly</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <a href={`mailto:${siteConfig.contactEmail}`} className="flex items-center gap-2 hover:text-slate-900 transition-colors">
                  <Mail className="w-3.5 h-3.5" style={{ color: gold }} />
                  {siteConfig.contactEmail}
                </a>
              </li>
              <li>
                <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-slate-900 transition-colors">
                  <InstagramIcon className="w-3.5 h-3.5 text-pink-500" />
                  {siteConfig.instagramHandle}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phoneNumber}`} className="flex items-center gap-2 hover:text-slate-900 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  {siteConfig.phoneNumber}
                </a>
              </li>
            </ul>
          </div>

          {/* Promise */}
          <div className="space-y-2">
            <h5 className="font-bold uppercase tracking-wide text-[11px]" style={{ color: navy }}>Our Promise</h5>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>Transparent Reporting</li>
              <li>Dedicated Account Manager</li>
              <li>No Long-Term Lock-In</li>
              <li>Proven Track Record</li>
              <li>100% Data Confidentiality</li>
            </ul>
          </div>

        </div>

        <div className="pt-6 pb-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div>{siteConfig.footerText}</div>
          <div className="flex items-center gap-3">
            <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-slate-900 transition-colors"><Mail className="w-3.5 h-3.5" /></a>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors"><InstagramIcon className="w-3.5 h-3.5" /></a>
            <a href={`tel:${siteConfig.phoneNumber}`} className="hover:text-slate-900 transition-colors"><Phone className="w-3.5 h-3.5" /></a>
          </div>
        </div>
      </footer>

    </div>
  );
}
