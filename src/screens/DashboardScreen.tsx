import { useState, useEffect } from 'react';
import { ScreenProps, Screen } from '../App';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, User, ShoppingCart, CreditCard, Droplets, Zap, Printer, Plane, GraduationCap, Flame, Building, Camera, FileText, Sun, Moon, ArrowRight, ShieldCheck, MapPin, Star, BookOpen, Scissors, PenTool, Pencil, Gift, Coffee, CircleDashed, Briefcase, Backpack } from 'lucide-react';

const SHOPPING_ICONS = [
  { icon: BookOpen, label: 'Khata', labelBN: 'খাতা' },
  { icon: Scissors, label: 'Scissors', labelBN: 'কাঁচি' },
  { icon: PenTool, label: 'Pen', labelBN: 'পেন' },
  { icon: Pencil, label: 'Pencil', labelBN: 'পেন্সিল' },
  { icon: Gift, label: 'Gift Box', labelBN: 'উপহার' },
  { icon: Coffee, label: 'Cup', labelBN: 'কাপ' },
  { icon: CircleDashed, label: 'Plate', labelBN: 'প্লেট' },
  { icon: FileText, label: 'Paper', labelBN: 'কাগজ' },
  { icon: Briefcase, label: 'Stationery', labelBN: 'স্টেশনারি' },
  { icon: Backpack, label: 'School Bag', labelBN: 'স্কুল ব্যাগ' },
];

const ORBITING_SERVICES = [
  { id: 'Funding', icon: CreditCard, labelEN: 'Funding', labelBN: 'ফান্ডিং', color: 'text-yellow-600 dark:text-yellow-400', screen: 'Funding' },
  { id: 'WaterJar', icon: Droplets, labelEN: 'Water', labelBN: 'জল', color: 'text-blue-500 dark:text-blue-400', screen: 'WaterJar' },
  { id: 'Recharge', icon: Zap, labelEN: 'Recharge', labelBN: 'রিচার্জ', color: 'text-yellow-500', screen: 'Service' },
  { id: 'Xerox', icon: Printer, labelEN: 'Xerox', labelBN: 'জেরক্স', color: 'text-slate-600 dark:text-gray-300', screen: 'Service' },
  { id: 'Flight', icon: Plane, labelEN: 'Flight', labelBN: 'ফ্লাইট', color: 'text-sky-500 dark:text-blue-300', screen: 'Service' },
  { id: 'Projects', icon: GraduationCap, labelEN: 'Projects', labelBN: 'প্রোজেক্ট', color: 'text-red-500 dark:text-red-400', screen: 'Service' },
  { id: 'Gas', icon: Flame, labelEN: 'Gas', labelBN: 'গ্যাস', color: 'text-orange-500', screen: 'Service' },
  { id: 'Bank', icon: Building, labelEN: 'Bank', labelBN: 'ব্যাংক', color: 'text-green-600 dark:text-green-400', screen: 'Service' },
  { id: 'Photo', icon: Camera, labelEN: 'Photo', labelBN: 'ফটোগ্রাফি', color: 'text-purple-500 dark:text-purple-400', screen: 'Service' },
  { id: 'Applications', icon: FileText, labelEN: 'Apps', labelBN: 'অ্যাপস', color: 'text-pink-500 dark:text-pink-400', screen: 'Service' },
];

const ANNOUNCEMENTS = {
  EN: [
    "🔥 Aadhar service running today",
    "⚡ Recharge available now",
    "🏦 Bank service closed tomorrow",
    "💧 Order Premium Water Jar for ₹20 (Store Pickup)",
  ],
  BN: [
    "🔥 আজ আধার পরিষেবা চলছে",
    "⚡ রিচার্জ এখন উপলব্ধ",
    "🏦 আগামীকাল ব্যাংক পরিষেবা বন্ধ",
    "💧 ২০ টাকায় প্রিমিয়াম জলের জার অর্ডার করুন (দোকান থেকে সংগ্রহ)",
  ]
};

export default function DashboardScreen({ navigateTo, theme, toggleTheme }: ScreenProps & { key?: string }) {
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [isOrbiting, setIsOrbiting] = useState(true);
  const [shoppingIconIdx, setShoppingIconIdx] = useState(0);
  const [language, setLanguage] = useState<'EN' | 'BN'>('EN');

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.EN.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const shoppingTimer = setInterval(() => {
      setShoppingIconIdx((prev) => (prev + 1) % SHOPPING_ICONS.length);
    }, 1000);
    return () => clearInterval(shoppingTimer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="absolute inset-0 flex flex-col pt-safe bg-slate-50 dark:bg-[#050505]"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-red-500/10 dark:bg-red-900/20 rounded-full blur-[120px] animate-[pulse_6s_ease-in-out_infinite]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/10 dark:bg-blue-900/20 rounded-full blur-[100px] animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,rgba(0,0,0,0)_80%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02)_0%,rgba(0,0,0,0)_80%)] mix-blend-overlay" />
      </div>

      {/* Header */}
      <header className="px-4 py-4 flex items-center justify-between glass-panel z-50 sticky top-0 shadow-sm dark:shadow-none border-b border-transparent dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 via-purple-500 to-blue-600 p-[2px] shadow-[0_0_15px_rgba(239,68,68,0.4)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[150%] animate-[shimmer_3s_infinite] skew-x-12 z-20" />
            <div className="w-full h-full rounded-full bg-white/90 dark:bg-[#050505]/90 backdrop-blur-md flex items-center justify-center relative overflow-hidden z-10">
               <span className="font-display font-black text-transparent bg-clip-text bg-gradient-to-br from-red-500 via-purple-500 to-blue-600 text-[15px] drop-shadow-sm">SK</span>
            </div>
          </div>
          <div className="relative group/logo flex-shrink-0">
            <h1 className="font-display font-black text-[18px] xs:text-[20px] sm:text-[22px] tracking-tight leading-none pb-1 relative z-10 flex items-center whitespace-nowrap">
              <span className="bg-[length:200%_auto] bg-clip-text text-transparent bg-gradient-to-r from-red-600 via-pink-500 via-purple-500 via-blue-500 to-red-600 dark:from-red-400 dark:via-yellow-300 dark:to-cyan-400 animate-[fast-hue_1s_linear_infinite] uppercase">
                 SK COMMUNICATION
              </span>
              {/* Shine effect passing over the text */}
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden rounded-md mix-blend-color-dodge dark:mix-blend-plus-lighter">
                 <div className="w-[50%] h-[200%] bg-gradient-to-r from-transparent via-white/80 to-transparent -skew-x-[20deg] animate-[shimmer_4s_infinite_ease-in-out_alternate]" />
              </div>
            </h1>
            <p className="text-[9px] text-slate-500 dark:text-blue-200/70 font-black uppercase tracking-[0.25em] leading-none mt-1">
               {language === 'EN' ? 'Bapon Digital Seva' : 'বাপন ডিজিটাল সেবা'}
            </p>
            {/* Cinematic Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-red-500/20 via-purple-500/20 to-blue-500/20 blur-xl opacity-50 dark:opacity-80 group-hover/logo:opacity-100 transition-opacity duration-1000 animate-[pulse_4s_ease-in-out_infinite] pointer-events-none" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setLanguage(l => l === 'EN' ? 'BN' : 'EN')}
            className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors shadow-sm font-black text-xs border border-slate-200 dark:border-white/10"
          >
            {language === 'EN' ? 'EN' : 'বাং'}
          </button>
          <button 
            onClick={() => navigateTo('Login')}
            className="w-10 h-10 rounded-full border border-red-200 dark:border-red-500/50 bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:scale-105 active:scale-95 transition-all"
          >
             <User size={18} />
          </button>
        </div>
      </header>

      {/* Main Scroller */}
      <div className="flex-1 overflow-y-auto custom-scroll relative w-full pb-28">
          
        {/* Announcement Slider */}
        <div className="mx-4 mt-4 glass-panel rounded-xl p-3 border border-red-500/20 relative overflow-hidden flex items-center gap-3 z-10 shadow-sm">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]" />
          <Bell className="text-red-500 animate-bounce shrink-0" size={16} />
          <motion.div 
            key={announcementIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-xs font-semibold text-slate-800 dark:text-white/90 truncate flex-1"
          >
            {ANNOUNCEMENTS[language][announcementIdx]}
          </motion.div>
        </div>

        {/* Orbit System */}
        <div className="relative w-full h-[450px] flex items-center justify-center shrink-0 my-4 touch-pan-y"
             onTouchStart={() => setIsOrbiting(false)}
             onTouchEnd={() => setIsOrbiting(true)}
             onMouseEnter={() => setIsOrbiting(false)}
             onMouseLeave={() => setIsOrbiting(true)}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05)_0%,rgba(0,0,0,0)_60%)] pointer-events-none" />

          {/* Orbit Rings */}
          <div className="absolute w-[320px] h-[320px] rounded-full border border-slate-300 dark:border-white/5 border-dashed pointer-events-none" />
          <div className="absolute w-[420px] h-[420px] rounded-full border border-blue-500/10 border-dashed animate-[spin-slow_40s_linear_infinite_reverse] pointer-events-none" />

          {/* Orbiting Elements Wrapper */}
          <div className="absolute top-1/2 left-1/2 w-[320px] h-[320px] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            {ORBITING_SERVICES.map((service, index) => {
              const delay = -(40 / ORBITING_SERVICES.length) * index;
              return (
                <div
                  key={service.id}
                  className="absolute inset-0 z-20 pointer-events-none"
                  style={{
                    animation: `orbit-rotate 40s linear infinite`,
                    animationDelay: `${delay}s`,
                    animationPlayState: isOrbiting ? 'running' : 'paused'
                  }}
                >
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 pointer-events-auto">
                    <button
                      onClick={() => navigateTo(service.screen as Screen, service.screen === 'Service' ? service.id : undefined)}
                      className="w-14 h-14 rounded-2xl glass-panel flex flex-col items-center justify-center gap-1 active:scale-95 hover:scale-110 shadow-md transition-all group"
                      style={{
                        animation: `counter-rotate 40s linear infinite`,
                        animationDelay: `${delay}s`,
                        animationPlayState: isOrbiting ? 'running' : 'paused'
                      }}
                    >
                      <service.icon className={`w-5 h-5 ${service.color} group-hover:scale-110 transition-transform`} />
                      <span className="text-[8px] uppercase font-bold text-slate-600 dark:text-white/80">
                         {language === 'EN' ? service.labelEN : service.labelBN}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Main Action */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
            <button 
              onClick={() => navigateTo('Shopping')}
              className="w-44 h-44 rounded-full flex flex-col items-center justify-center group transition-transform hover:scale-105 active:scale-95 glass-panel border border-red-500/30 dark:border-white/20 shadow-[0_0_30px_rgba(239,68,68,0.2)] dark:shadow-[0_0_50px_rgba(255,0,0,0.3)] animate-[float_4s_ease-in-out_infinite] overflow-hidden"
            >
              {/* Inner Content */}
              <div className="absolute inset-0 bg-gradient-to-tr from-red-500/5 to-blue-500/5 dark:from-red-600/10 dark:to-blue-600/10 opacity-50 rounded-full" />
              <div className="z-10 flex flex-col items-center justify-center pt-2 w-full">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/30 mb-2 transition-[transform,filter] relative group-hover:scale-110">
                   <AnimatePresence mode="popLayout">
                       {SHOPPING_ICONS.map((item, i) => i === shoppingIconIdx && (
                         <motion.div
                             key={item.label}
                             initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                             animate={{ opacity: 1, scale: 1, rotate: 0 }}
                             exit={{ opacity: 0, scale: 1.5, filter: 'blur(4px)' }}
                             transition={{ duration: 0.4 }}
                             className="absolute inset-0 flex items-center justify-center"
                         >
                             <item.icon className="w-7 h-7 text-white drop-shadow-md" />
                         </motion.div>
                       ))}
                   </AnimatePresence>
                </div>
                <span className="text-xl font-black text-slate-800 dark:text-white tracking-tighter">{language === 'EN' ? 'SHOPPING' : 'শপিং'}</span>
                <div className="h-6 mt-1 flex items-center justify-center relative w-full">
                  <AnimatePresence mode="popLayout">
                     {SHOPPING_ICONS.map((item, i) => i === shoppingIconIdx && (
                       <motion.div 
                          key={item.label}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute inline-block px-3 py-1 bg-gradient-to-r from-red-600 to-red-500 rounded-full text-[9px] font-black tracking-wider text-white uppercase shadow-lg shadow-red-600/40"
                        >
                         {language === 'EN' ? item.label : item.labelBN}
                       </motion.div>
                     ))}
                  </AnimatePresence>
                </div>
              </div>
              
              {/* Pulse Rings */}
              <div className="absolute -inset-4 rounded-full border border-red-500/20 dark:border-white/10 animate-[ping_3s_linear_infinite] opacity-30 pointer-events-none" />
            </button>
          </div>
        </div>

        {/* --- RICHER HOMEPAGE CONTENT --- */}
        <div className="px-4 space-y-6">
            
           {/* Highlight Banner: Water Jar */}
           <section 
              className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-sky-500 rounded-2xl p-5 text-white shadow-[0_10px_30px_rgba(59,130,246,0.3)]"
           >
              <div className="absolute right-0 top-0 opacity-20 transform translate-x-4 -translate-y-4">
                  <Droplets size={100} />
              </div>
              <div className="relative z-10 flex flex-col gap-2">
                 <div className="flex items-center gap-2 mb-1">
                    <span className="bg-white/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                       {language === 'EN' ? 'Featured Offer' : 'বিশেষ অফার'}
                    </span>
                 </div>
                 <h3 className="font-display font-black text-2xl leading-none">
                    {language === 'EN' ? 'Premium Filter Water' : 'প্রিমিয়াম ফিল্টার জল'}
                 </h3>
                 <p className="text-sm text-blue-100 font-medium">
                    {language === 'EN' ? 'Store pickup available at only ₹20' : 'দোকান থেকে সংগ্রহ করুন মাত্র ২০ টাকায়'}
                 </p>
                 <button onClick={() => navigateTo('WaterJar')} className="mt-2 self-start flex items-center gap-2 px-5 py-2.5 bg-yellow-400 text-black font-bold uppercase tracking-widest rounded-xl hover:scale-105 active:scale-95 transition-transform shadow-[0_5px_15px_rgba(250,204,21,0.4)] text-xs">
                     {language === 'EN' ? 'Order Now' : 'অর্ডার করুন'} <ArrowRight size={16} />
                 </button>
              </div>
           </section>

           {/* Featured Services Grid */}
           <section>
              <h2 className="text-sm font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
                 <Star size={16} className="text-yellow-500" /> {language === 'EN' ? 'Hot Services' : 'জনপ্রিয় পরিষেবা'}
              </h2>
              <div className="grid grid-cols-2 gap-3">
                 <button onClick={() => navigateTo('Service', 'Recharge')} className="glass-panel p-4 rounded-2xl flex flex-col items-start gap-3 border-transparent hover:border-blue-400 dark:hover:border-blue-500 transition-colors group text-left shadow-sm dark:shadow-md">
                     <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                         <Zap size={20} />
                     </div>
                     <div>
                         <h4 className="font-bold text-slate-800 dark:text-white text-sm">{language === 'EN' ? 'Instant Recharge' : 'মোবাইল রিচার্জ'}</h4>
                         <p className="text-[10px] text-slate-500 dark:text-white/50 uppercase mt-0.5">Mobile & DTH</p>
                     </div>
                 </button>
                 <button onClick={() => navigateTo('Service', 'Xerox')} className="glass-panel p-4 rounded-2xl flex flex-col items-start gap-3 border-transparent hover:border-purple-400 dark:hover:border-purple-500 transition-colors group text-left shadow-sm dark:shadow-md">
                     <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                         <Printer size={20} />
                     </div>
                     <div>
                         <h4 className="font-bold text-slate-800 dark:text-white text-sm">{language === 'EN' ? 'Print & Xerox' : 'জেরক্স ও প্রিন্ট'}</h4>
                         <p className="text-[10px] text-slate-500 dark:text-white/50 uppercase mt-0.5">Color & B/W</p>
                     </div>
                 </button>
              </div>
           </section>

           {/* Savings Banner */}
           <section className="glass-panel p-5 rounded-2xl border-l-4 border-l-green-500 border-t-0 border-r-0 border-b-0 shadow-sm dark:shadow-md">
              <div className="flex items-center justify-between mb-2">
                 <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white flex items-center gap-2">
                    <ShieldCheck className="text-green-500" /> Trust Savings Plan
                 </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">Join our secure monthly funding system. Earn high value rewards like free annual gas cylinders and beautiful plant gifts!</p>
              <button onClick={() => navigateTo('Funding')} className="w-full py-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-800 dark:text-white font-bold text-xs uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-white/10 transition-colors active:scale-95 shadow-sm dark:shadow-none">View Funding Details</button>
           </section>

           {/* Quick Info Box */}
           <section className="grid grid-cols-2 gap-3 pb-8">
              <div className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm dark:shadow-md">
                 <MapPin className="text-red-500 mb-2" size={24} />
                 <h4 className="font-bold text-slate-800 dark:text-white text-sm">Delivery Areas</h4>
                 <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Magrahat, Bakipur, Bilandapur & more</p>
              </div>
              <div className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm dark:shadow-md">
                 <Building className="text-blue-500 mb-2" size={24} />
                 <h4 className="font-bold text-slate-800 dark:text-white text-sm">Visit Store</h4>
                 <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Magrahat II, WB<br/>9775523950</p>
              </div>
           </section>

           {/* About Store & Trust */}
           <section className="glass-panel p-6 rounded-2xl relative overflow-hidden shadow-sm dark:shadow-md border border-slate-200 dark:border-white/10 mb-8">
               <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <ShieldCheck size={80} className="text-blue-500" />
               </div>
               <h3 className="font-display font-black text-xl text-slate-800 dark:text-white mb-2 relative z-10">Bapon Digital Seva</h3>
               <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4 relative z-10">Your one-stop premium digital service point in Magrahat. We provide fast, secure, and reliable cyber services, mobile repairing, bill payments, and daily utilities under one roof.</p>
               <div className="flex gap-4 relative z-10">
                   <div className="flex flex-col items-center flex-1 p-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                       <span className="font-black text-blue-600 dark:text-blue-400">10k+</span>
                       <span className="text-[9px] uppercase tracking-wider text-slate-500">Happy Users</span>
                   </div>
                   <div className="flex flex-col items-center flex-1 p-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                       <span className="font-black text-green-600 dark:text-green-400">100%</span>
                       <span className="text-[9px] uppercase tracking-wider text-slate-500">Secure</span>
                   </div>
               </div>
           </section>

        </div>
      </div>
    </motion.div>
  );
}
