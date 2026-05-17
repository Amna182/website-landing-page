import React, { useState } from 'react';
import { 
  ShoppingCart, ShoppingBag, Video, CheckCircle, ArrowRight, 
  TrendingUp, Search, Flame, Sparkles, RefreshCw
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function PremiumServicesGrid() {
  const [activeService, setActiveService] = useState<'amazon' | 'shopify' | 'tiktok'>('amazon');
  
  const [asinInput, setAsinInput] = useState(siteConfig.defaults.amazonAsin);
  const [optimizedOutcome, setOptimizedOutcome] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const [shopifyVisitors, setShopifyVisitors] = useState(siteConfig.defaults.shopifyVisitors);
  const [shopifyConvRate, setShopifyConvRate] = useState(siteConfig.defaults.shopifyConvRate);
  const [shopifyAov, setShopifyAov] = useState(siteConfig.defaults.shopifyAov);

  const [tiktokNiche, setTiktokNiche] = useState(siteConfig.defaults.tiktokProductTag);
  const [generatedHooks, setGeneratedHooks] = useState<string[]>([]);
  const [isGeneratingHooks, setIsGeneratingHooks] = useState(false);

  const handleScanAsin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asinInput.trim()) return;
    setIsScanning(true);
    setOptimizedOutcome(null);
    setTimeout(() => {
      setIsScanning(false);
      setOptimizedOutcome(`✓ ASIN "${asinInput.toUpperCase()}" analyzed. Found 14 missing high-value keywords. Estimated organic rank improvement: +38% within 14 days.`);
    }, 700);
  };

  const handleGenerateHooks = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tiktokNiche.trim()) return;
    setIsGeneratingHooks(true);
    setTimeout(() => {
      setGeneratedHooks([
        `"I sent this ${tiktokNiche} to 5 friends and every single one asked where to buy it..."`,
        `"Honest review: I tested this ${tiktokNiche} for 30 days and here's what actually happened..."`,
        `"This ${tiktokNiche} sold out 3 times already — here's why TikTok can't stop talking about it."`
      ]);
      setIsGeneratingHooks(false);
    }, 650);
  };

  const currentRevenue = Math.round(shopifyVisitors * (shopifyConvRate / 100) * shopifyAov);
  const boostedConvRate = Number((shopifyConvRate + 1.2).toFixed(2));
  const boostedRevenue = Math.round(shopifyVisitors * (boostedConvRate / 100) * (shopifyAov * 1.12));
  const extraRevenue = boostedRevenue - currentRevenue;

  const navy = siteConfig.primaryColor;
  const gold = siteConfig.accentColor;

  return (
    <div id="services-suite" className="bg-white rounded-[2rem] p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-lg shadow-slate-100/50">
      
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide" style={{ backgroundColor: '#F5EFE0', color: navy }}>
          <Sparkles className="w-3.5 h-3.5" style={{ color: gold }} />
          Our Professional Services
        </div>
        
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ color: navy }}>
          Everything You Need To <span style={{ color: gold }}>Scale Online</span>
        </h2>

        <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
          Select a service below to see exactly how we help your e-commerce brand grow — with interactive tools you can try right now.
        </p>

        {/* Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-100 p-2 rounded-2xl mt-6">
          <button type="button" onClick={() => setActiveService('amazon')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer ${activeService === 'amazon' ? 'text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            style={activeService === 'amazon' ? { backgroundColor: gold } : {}}>
            <ShoppingCart className="w-4 h-4" /> Amazon Growth
          </button>
          <button type="button" onClick={() => setActiveService('shopify')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer ${activeService === 'shopify' ? 'text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            style={activeService === 'shopify' ? { backgroundColor: navy } : {}}>
            <ShoppingBag className="w-4 h-4" /> Shopify Setup
          </button>
          <button type="button" onClick={() => setActiveService('tiktok')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer ${activeService === 'tiktok' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
            <Video className="w-4 h-4" /> TikTok Shop
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/60">
        
        {/* AMAZON */}
        {activeService === 'amazon' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-md text-xs font-bold" style={{ backgroundColor: '#F5EFE0', color: navy }}>Amazon Store Management</div>
              <h3 className="text-xl sm:text-2xl font-bold" style={{ color: navy }}>Get Found & Sell More Products Every Day</h3>
              <p className="text-slate-600 text-sm leading-relaxed">We optimize your product titles, bullet points, A+ content, backend keywords, and PPC campaigns to make your listing rank higher and convert better — saving you an average of {siteConfig.stats.acosReduction} on wasted ad spend.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {['Product listing & keyword optimization', 'A+ content & brand storefront design', 'PPC campaign management & ACoS reduction', 'Review generation & Vine enrollment', 'Inventory planning & FBA logistics', 'Brand protection & IP defense'].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: gold }} />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl p-4 shadow-xs space-y-1" style={{ borderLeft: `4px solid ${gold}` }}>
                <span className="text-xs font-bold block" style={{ color: navy }}>💡 Real Results:</span>
                <p className="text-xs text-slate-600">"Our clients see their wasted ad spend drop by <strong>{siteConfig.stats.acosReduction}</strong> while daily orders increase — simply by fixing titles and injecting the right keywords."</p>
              </div>
            </div>
            <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-xs font-bold uppercase tracking-wide" style={{ color: navy }}>
                <Search className="w-4 h-4" style={{ color: gold }} /> Amazon Listing Inspector
              </div>
              <p className="text-xs text-slate-600">Type an ASIN below to preview our listing optimization audit:</p>
              <form onSubmit={handleScanAsin} className="space-y-2">
                <input type="text" value={asinInput} onChange={(e) => setAsinInput(e.target.value)} placeholder="e.g. B09XYZ987" className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:outline-none focus:border-amber-500 font-bold uppercase" required />
                <button type="submit" disabled={isScanning} className="w-full py-2 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5" style={{ backgroundColor: navy }}>
                  {isScanning ? <><RefreshCw className="w-3.5 h-3.5 animate-spin" /> Analyzing...</> : <>Run Audit <ArrowRight className="w-3 h-3" /></>}
                </button>
              </form>
              {optimizedOutcome && <div className="p-2.5 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-900 font-medium animate-fade-in">{optimizedOutcome}</div>}
            </div>
          </div>
        )}

        {/* SHOPIFY */}
        {activeService === 'shopify' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-md text-xs font-bold" style={{ backgroundColor: '#E8F4FD', color: navy }}>Shopify Store Services</div>
              <h3 className="text-xl sm:text-2xl font-bold" style={{ color: navy }}>Faster Store, Higher Conversions, More Revenue</h3>
              <p className="text-slate-600 text-sm leading-relaxed">We build lightning-fast Shopify stores that convert visitors into buyers. By removing bloated apps and writing clean custom code, your checkout loads in under one second — boosting sales and saving subscription costs.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {['Lightning-fast page load speeds', 'One-click post-purchase upsells', 'Email marketing automation setup', 'Custom product bundles & variants', 'Remove expensive unused apps', 'Multi-currency & global shipping'].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: navy }} />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl p-4 shadow-xs space-y-1" style={{ borderLeft: `4px solid ${navy}` }}>
                <span className="text-xs font-bold block" style={{ color: navy }}>⚡ Speed Advantage:</span>
                <p className="text-xs text-slate-600">"By cleaning up code and removing heavy apps, our stores achieve <strong>1.8x higher conversion rates</strong> while saving clients thousands per year."</p>
              </div>
            </div>
            <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-xs font-bold uppercase tracking-wide" style={{ color: navy }}>
                <TrendingUp className="w-4 h-4" style={{ color: gold }} /> Revenue Growth Calculator
              </div>
              <p className="text-xs text-slate-600">Move the sliders to see how our optimizations increase your monthly revenue:</p>
              <div className="space-y-3 pt-1">
                <div className="space-y-1"><div className="flex justify-between text-xs font-medium"><span className="text-slate-700">Monthly Visitors:</span><span className="font-bold bg-slate-100 px-2 py-0.5 rounded" style={{ color: navy }}>{shopifyVisitors.toLocaleString()}</span></div><input type="range" min="5000" max="150000" step="5000" value={shopifyVisitors} onChange={(e) => setShopifyVisitors(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600" /></div>
                <div className="space-y-1"><div className="flex justify-between text-xs font-medium"><span className="text-slate-700">Conversion Rate:</span><span className="font-bold bg-slate-100 px-2 py-0.5 rounded" style={{ color: navy }}>{shopifyConvRate}%</span></div><input type="range" min="0.5" max="5.0" step="0.1" value={shopifyConvRate} onChange={(e) => setShopifyConvRate(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600" /></div>
                <div className="space-y-1"><div className="flex justify-between text-xs font-medium"><span className="text-slate-700">Avg Order Value:</span><span className="font-bold bg-slate-100 px-2 py-0.5 rounded" style={{ color: navy }}>${shopifyAov}</span></div><input type="range" min="20" max="300" step="5" value={shopifyAov} onChange={(e) => setShopifyAov(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600" /></div>
              </div>
              <div className="rounded-xl p-4 text-white space-y-2" style={{ backgroundColor: navy }}>
                <div className="grid grid-cols-2 gap-2 pb-2 border-b border-white/10 text-left">
                  <div><span className="text-[10px] text-white/50 block">Current</span><span className="text-sm font-bold text-white/70 line-through">${currentRevenue.toLocaleString()}/mo</span></div>
                  <div><span className="text-[10px] font-bold block" style={{ color: gold }}>Optimized</span><span className="text-lg font-extrabold" style={{ color: gold }}>${boostedRevenue.toLocaleString()}/mo</span></div>
                </div>
                <div className="flex items-center justify-between text-xs"><span className="text-white/70">Extra Revenue:</span><span className="font-bold px-2 py-0.5 rounded text-xs animate-pulse" style={{ backgroundColor: gold, color: navy }}>+${extraRevenue.toLocaleString()} / mo</span></div>
              </div>
            </div>
          </div>
        )}

        {/* TIKTOK */}
        {activeService === 'tiktok' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-1.5 bg-rose-100 text-rose-900 px-3 py-0.5 rounded-md text-xs font-bold">TikTok Shop Services</div>
              <h3 className="text-xl sm:text-2xl font-bold" style={{ color: navy }}>Partner With Video Creators To Sell Daily</h3>
              <p className="text-slate-600 text-sm leading-relaxed">TikTok Shop is the fastest way to get sales. We set up your seller account, send free product samples to active video creators, and manage the entire affiliate system so your brand goes viral organically.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {['Complete seller account setup', 'Free sample dispatch to creators', '500+ creator outreach per month', 'Viral video script ideas & hooks', 'Live stream setup & consulting', 'Policy compliance & appeals handling'].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-medium text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                    <CheckCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl p-4 border-l-4 border-rose-500 shadow-xs space-y-1">
                <span className="text-xs font-bold block" style={{ color: navy }}>🔥 Viral Sales:</span>
                <p className="text-xs text-slate-600">"One great creator video can easily sell <strong>2,500+ units</strong> within 72 hours. We manage all creator communication and commission payouts."</p>
              </div>
            </div>
            <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-xs font-bold uppercase tracking-wide text-rose-600">
                <Flame className="w-4 h-4" /> Video Hook Idea Generator
              </div>
              <p className="text-xs text-slate-600">Type your product below to get 3 proven video hook ideas:</p>
              <form onSubmit={handleGenerateHooks} className="space-y-2">
                <input type="text" value={tiktokNiche} onChange={(e) => setTiktokNiche(e.target.value)} placeholder="e.g. Scented Candle Set" className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:outline-none focus:border-rose-500 font-medium" required />
                <button type="submit" disabled={isGeneratingHooks} className="w-full py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5">
                  {isGeneratingHooks ? <><RefreshCw className="w-3.5 h-3.5 animate-spin" /> Generating...</> : <>Get Video Ideas <ArrowRight className="w-3 h-3" /></>}
                </button>
              </form>
              {generatedHooks.length > 0 && (
                <div className="space-y-2 pt-1 animate-fade-in">
                  {generatedHooks.map((hook, i) => (
                    <div key={i} className="p-2.5 bg-rose-50 text-slate-900 rounded-lg text-xs leading-snug border border-rose-100 font-medium italic">{hook}</div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
