import { useState } from 'react';
import { Calendar, Clock, CheckCircle, ArrowRight, User, Mail, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function StrategyScheduler() {
  const [selectedDate, setSelectedDate] = useState('Tomorrow');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [platformFocus, setPlatformFocus] = useState(['Amazon Setup', 'TikTok Creators']);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientMessage, setClientMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navy = siteConfig.primaryColor;
  const gold = siteConfig.accentColor;

  const togglePlatform = (p: string) => {
    if (platformFocus.includes(p)) {
      if (platformFocus.length > 1) setPlatformFocus(platformFocus.filter(x => x !== p));
    } else {
      setPlatformFocus([...platformFocus, p]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientEmail.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => { setIsSubmitting(false); setIsSubmitted(true); }, 800);
  };

  const dates = ['Today', 'Tomorrow', 'In 2 Days', 'Next Monday', 'Next Friday'];
  const times = ['09:00 AM', '10:00 AM', '01:00 PM', '03:30 PM', '05:00 PM'];

  return (
    <div id="consultation-intake" className="bg-white rounded-[2rem] border border-slate-200 p-6 sm:p-10 lg:p-12 shadow-lg shadow-slate-100/50 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1.5" style={{ background: `linear-gradient(to right, ${navy}, ${gold})` }} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide" style={{ backgroundColor: '#F5EFE0', color: navy }}>
            <Calendar className="w-3.5 h-3.5" style={{ color: gold }} /> Free Consultation
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug" style={{ color: navy }}>
            Book A Free Strategy Call With Iqra
          </h3>

          <p className="text-slate-600 text-sm leading-relaxed">
            On this 30-minute call, we'll review your current store together, identify quick growth opportunities, and build a clear action plan — completely free, no strings attached.
          </p>

          <div className="space-y-3 pt-2">
            {[
              { icon: '📊', title: 'Store & Listing Review', desc: 'We look at your current product pages and find areas for improvement.' },
              { icon: '💰', title: 'Ad Spend Analysis', desc: 'See where your advertising budget might be going to waste.' },
              { icon: '🎥', title: 'Creator Strategy Plan', desc: 'Get a blueprint for partnering with TikTok video creators.' }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-base">{item.icon}</span>
                <div>
                  <h5 className="text-xs font-bold" style={{ color: navy }}>{item.title}</h5>
                  <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl flex items-center gap-2" style={{ backgroundColor: '#F5EFE0' }}>
            <Sparkles className="w-5 h-5 flex-shrink-0" style={{ color: gold }} />
            <p className="text-xs font-medium" style={{ color: navy }}>
              <strong>100% Free:</strong> No pressure, no commitment. You'll receive a full action plan sent to your email.
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-6 lg:p-8 border border-slate-200">
          
          {isSubmitted ? (
            <div className="text-center py-10 space-y-4 animate-fade-in">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto border-2" style={{ backgroundColor: '#E8F5E9', borderColor: '#A5D6A7', color: '#2E7D32' }}>
                <CheckCircle className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold" style={{ color: navy }}>Call Confirmed! ✨</h4>
              <div className="bg-white p-4 rounded-xl max-w-md mx-auto text-xs space-y-2 text-left border border-slate-200">
                <p className="text-slate-600"><strong>Name:</strong> <span className="font-bold" style={{ color: navy }}>{clientName}</span></p>
                <p className="text-slate-600"><strong>Time:</strong> <span className="font-bold" style={{ color: gold }}>{selectedDate} at {selectedTime}</span></p>
                <p className="text-slate-600"><strong>Services:</strong> <span className="font-bold text-emerald-700">{platformFocus.join(', ')}</span></p>
              </div>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">We sent a calendar invite and preparation guide to <strong style={{ color: navy }}>{clientEmail}</strong>. See you soon!</p>
              <button type="button" onClick={() => { setIsSubmitted(false); setClientName(''); setClientEmail(''); }} className="text-xs font-bold underline cursor-pointer" style={{ color: gold }}>← Book another slot</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in">
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wide" style={{ color: navy }}>
                  <Clock className="w-3.5 h-3.5 inline mr-1" style={{ color: gold }} /> 1. Pick A Day & Time
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                  {dates.map((d) => (
                    <button key={d} type="button" onClick={() => setSelectedDate(d)}
                      className={`p-2 rounded-lg text-center text-xs font-medium transition-all cursor-pointer border ${selectedDate === d ? 'text-white font-bold border-transparent shadow-xs' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'}`}
                      style={selectedDate === d ? { backgroundColor: navy } : {}}>
                      {d}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 pt-1">
                  {times.map((t) => (
                    <button key={t} type="button" onClick={() => setSelectedTime(t)}
                      className={`p-2 rounded-lg text-center text-xs transition-all cursor-pointer border ${selectedTime === t ? 'text-slate-950 font-bold border-transparent shadow-xs' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100'}`}
                      style={selectedTime === t ? { backgroundColor: gold } : {}}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wide" style={{ color: navy }}>2. What Do You Need Help With?</label>
                <div className="flex flex-wrap gap-1.5">
                  {['Amazon Setup', 'Shopify Speed', 'TikTok Creators', 'General Help'].map((p) => {
                    const isActive = platformFocus.includes(p);
                    return (
                      <button key={p} type="button" onClick={() => togglePlatform(p)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${isActive ? 'text-white font-bold border-transparent' : 'bg-white border-slate-300 text-slate-600 hover:border-slate-400'}`}
                        style={isActive ? { backgroundColor: navy } : {}}>
                        {isActive ? '✓ ' : '+ '}{p}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wide" style={{ color: navy }}>3. Your Details</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="relative">
                    <User className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400 w-6 h-6 mt-1.5 pointer-events-none" />
                    <input type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Your Name" className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-slate-900 text-xs focus:outline-none focus:border-amber-600" required />
                  </div>
                  <div className="relative">
                    <Mail className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400 w-6 h-6 mt-1.5 pointer-events-none" />
                    <input type="email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} placeholder="Your Best Email" className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-slate-900 text-xs focus:outline-none focus:border-amber-600" required />
                  </div>
                </div>
                <textarea value={clientMessage} onChange={(e) => setClientMessage(e.target.value)} placeholder="Tell us about your business or ask any question..." rows={2} className="w-full p-2 bg-white border border-slate-300 rounded-lg text-slate-900 text-xs focus:outline-none focus:border-amber-600 placeholder:text-slate-400" />
              </div>

              <button type="submit" disabled={isSubmitting}
                className="w-full py-3 text-white font-bold text-xs rounded-xl transition-colors shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 uppercase tracking-wide"
                style={{ backgroundColor: navy }}>
                {isSubmitting ? <><span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Booking...</>
                  : <><Sparkles className="w-3.5 h-3.5" style={{ color: gold }} /> Confirm Free Consultation <ArrowRight className="w-3 h-3" /></>}
              </button>
              <p className="text-[10px] text-center text-slate-400">🔒 Your information is safe. We never share or sell your contact details.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
