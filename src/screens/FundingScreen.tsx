import { useState } from 'react';
import { ScreenProps, Screen } from '../App';
import { motion } from 'motion/react';
import { ChevronLeft, ShieldCheck, Gift, Leaf, Flame, ArrowRight, UserCheck, CheckCircle } from 'lucide-react';

const HISTORY = [
  { date: '12 Jan 2026', amount: 500, status: 'Completed', reward: 'Extra points' },
  { date: '12 Dec 2025', amount: 500, status: 'Completed', reward: 'None' },
  { date: '12 Nov 2025', amount: 500, status: 'Completed', reward: 'Tree planted' },
];

export default function FundingScreen({ navigateTo, theme, toggleTheme }: ScreenProps & { key?: string }) {
  const [tab, setTab] = useState<'overview' | 'join'>('overview');

  const totalDeposited = 1500;
  const targetAmount = 6000;
  const progress = (totalDeposited / targetAmount) * 100;

  return (
    <div className="h-full w-full flex flex-col relative pb-24 text-slate-800 dark:text-white overflow-hidden bg-slate-50 dark:bg-[#050505] transition-colors duration-500">
      
      {/* Premium Header */}
      <header className="relative z-20 px-5 py-4 w-full">
         <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between glass-panel px-3 py-3 rounded-2xl border border-white/60 dark:border-white/10 shadow-[0_8px_32px_rgba(0,255,255,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative overflow-hidden bg-gradient-to-br from-white/95 to-white/60 dark:from-[#0a1128]/90 dark:to-[#050505]/60"
         >
            {/* Soft background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-yellow-300/5 to-blue-400/10 dark:from-cyan-500/10 dark:via-yellow-500/5 dark:to-blue-500/10 animate-[shimmer_4s_infinite_linear]" />
            
            <button 
                onClick={() => navigateTo('Dashboard')} 
                className="relative z-10 w-10 h-10 flex items-center justify-center rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 text-slate-700 dark:text-cyan-100 hover:bg-white dark:hover:bg-cyan-900/30 transition-all shadow-sm group hover:scale-105 active:scale-95"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            
            <div className="flex flex-col items-center justify-center relative z-10">
               <span className="font-display font-black text-[17px] tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-cyan-300 dark:to-blue-300 flex items-center gap-2 drop-shadow-sm">
                 <ShieldCheck size={18} className="text-cyan-500" />
                 SAVINGS SYSTEM
               </span>
               <div className="relative h-[2px] w-16 mt-1 overflow-hidden rounded-full">
                  <div className="absolute inset-0 bg-slate-200 dark:bg-white/10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-yellow-400 to-blue-400 animate-[shimmer_2s_infinite_linear]" />
               </div>
            </div>
            
            <div className="w-10"></div>
         </motion.div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scroll">
        
        {/* Tabs */}
        <div className="px-4 py-4">
             <div className="flex glass-panel p-1 rounded-xl border border-slate-200 dark:border-white/5 shadow-sm dark:shadow-md">
                <button 
                  onClick={() => setTab('overview')} 
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${tab === 'overview' ? 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border border-yellow-300 dark:border-yellow-500/30 shadow-sm dark:shadow-[0_0_10px_rgba(255,234,0,0.2)]' : 'text-slate-500 dark:text-white/50'}`}
                >
                  My Account
                </button>
                <button 
                  onClick={() => setTab('join')} 
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${tab === 'join' ? 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border border-yellow-300 dark:border-yellow-500/30 shadow-sm dark:shadow-[0_0_10px_rgba(255,234,0,0.2)]' : 'text-slate-500 dark:text-white/50'}`}
                >
                  Join New
                </button>
             </div>
        </div>

        {tab === 'overview' ? (
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="px-4 space-y-6">
            
            {/* Main Card */}
            <div className="glass-panel rounded-2xl p-5 border border-yellow-400/50 dark:border-yellow-500/20 relative overflow-hidden shadow-md">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-400/20 dark:bg-yellow-500/10 blur-2xl rounded-full" />
                <p className="text-slate-500 dark:text-white/60 text-xs uppercase tracking-widest mb-1">Total Deposited</p>
                <h2 className="text-4xl font-display font-bold text-slate-800 dark:text-white mb-4">₹{totalDeposited}</h2>
                
                <div className="mb-2 flex justify-between text-xs text-slate-600 dark:text-white/80">
                    <span>Progress to Target (₹{targetAmount})</span>
                    <span className="text-yellow-600 dark:text-yellow-400 font-bold">{progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      animate={{ width: `${progress}%` }} 
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-yellow-500 to-yellow-300 shadow-[0_0_10px_rgba(255,234,0,0.5)] relative"
                    >
                        <div className="absolute inset-0 bg-white/40 dark:bg-white/20 animate-pulse" />
                    </motion.div>
                </div>

                <div className="mt-5 p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] text-red-500 dark:text-red-300 uppercase tracking-wider">Next Due Date</p>
                        <p className="text-sm font-bold text-red-600 dark:text-red-400">12 Feb 2026</p>
                    </div>
                    <button className="px-4 py-2 bg-red-600 dark:bg-red-500 text-white rounded-lg text-xs font-bold shadow-[0_0_10px_rgba(255,0,60,0.3)] hover:scale-105 active:scale-95 transition-transform">
                        PAY NOW
                    </button>
                </div>
            </div>

            {/* Benefits Banner */}
            <div className="grid grid-cols-2 gap-3">
                <div className="glass-panel p-3 rounded-xl border border-slate-200 dark:border-white/5 flex flex-col items-center text-center gap-2 shadow-sm dark:shadow-md">
                    <Flame className="text-orange-500 mb-1" size={24} />
                    <p className="text-xs font-medium text-slate-700 dark:text-white/90">Free Gas Yearly</p>
                </div>
                <div className="glass-panel p-3 rounded-xl border border-slate-200 dark:border-white/5 flex flex-col items-center text-center gap-2 shadow-sm dark:shadow-md">
                    <Leaf className="text-green-500 mb-1" size={24} />
                    <p className="text-xs font-medium text-slate-700 dark:text-white/90">Plant Gifts</p>
                </div>
            </div>

            {/* History Table */}
            <div>
                <h3 className="font-display text-lg mb-3 flex items-center gap-2 text-slate-800 dark:text-white">
                    Deposit History <span className="w-full flex-1 h-px bg-slate-200 dark:bg-white/10" />
                </h3>
                <div className="space-y-3">
                    {HISTORY.map((item, idx) => (
                        <div key={idx} className="glass-panel p-3 rounded-xl border border-slate-200 dark:border-white/5 flex items-center justify-between shadow-sm dark:shadow-md">
                            <div>
                                <p className="font-bold text-sm text-slate-800 dark:text-white/90">{item.date}</p>
                                <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1 mt-1">
                                    <CheckCircle size={10} /> {item.status}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-yellow-600 dark:text-yellow-400 text-sm">₹{item.amount}</p>
                                <p className="text-[10px] text-purple-600 dark:text-purple-300 flex items-center justify-end gap-1 mt-1">
                                    <Gift size={10} /> {item.reward}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="px-4 pb-10 space-y-4">
              <div className="glass-panel p-6 rounded-2xl border border-blue-300 dark:border-blue-500/20 text-center relative overflow-hidden shadow-md">
                  <UserCheck className="mx-auto text-blue-500 dark:text-blue-400 mb-3" size={40} />
                  <h3 className="font-display font-bold text-xl text-slate-800 dark:text-white mb-2">Join Savings System</h3>
                  <p className="text-sm text-slate-600 dark:text-white/60">Secure your future with Bapon Digital Seva's trusted monthly funding plan.</p>
              </div>

              <form className="space-y-4 pt-2">
                  <div className="space-y-1">
                      <label className="text-xs text-slate-500 dark:text-white/60 ml-1">Full Name *</label>
                      <input type="text" className="w-full bg-white dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 focus:border-blue-400 outline-none shadow-sm dark:shadow-none" placeholder="Enter your name" />
                  </div>
                  <div className="space-y-1">
                      <label className="text-xs text-slate-500 dark:text-white/60 ml-1">Phone Number *</label>
                      <input type="tel" className="w-full bg-white dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 focus:border-blue-400 outline-none shadow-sm dark:shadow-none" placeholder="Enter phone" />
                  </div>
                  <div className="space-y-1">
                      <label className="text-xs text-slate-500 dark:text-white/60 ml-1">Aadhar Number (Optional)</label>
                      <input type="text" className="w-full bg-white dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 focus:border-blue-400 outline-none shadow-sm dark:shadow-none" placeholder="XXXX XXXX XXXX" />
                  </div>
                  <div className="space-y-1">
                      <label className="text-xs text-slate-500 dark:text-white/60 ml-1">Bank Details (Optional)</label>
                      <textarea className="w-full bg-white dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 focus:border-blue-400 outline-none h-20 resize-none shadow-sm dark:shadow-none" placeholder="A/C No, IFSC..."></textarea>
                  </div>
                  
                  <button type="button" className="w-full py-4 mt-6 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-bold tracking-widest flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(255,234,0,0.3)] hover:scale-[1.02] active:scale-95 transition-all">
                      SUBMIT APPLICATION <ArrowRight size={18} />
                  </button>
              </form>
          </motion.div>
        )}

      </div>
    </div>
  );
}
