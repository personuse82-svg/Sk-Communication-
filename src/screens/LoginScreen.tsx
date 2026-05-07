import { useState } from 'react';
import { Screen } from '../App';
import { motion } from 'motion/react';
import { ChevronLeft, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginScreen({ navigateTo }: { navigateTo: (s: Screen, sid?: string) => void, key?: string }) {
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [showPwd, setShowPwd] = useState(false);

  return (
    <div className="h-full w-full flex flex-col relative text-slate-900 dark:text-white overflow-hidden bg-slate-50 dark:bg-[#050505]">
      
      {/* Cinematic Background */}
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 -left-10 w-64 h-64 bg-red-600/20 rounded-full blur-[80px]" />
          <div className="absolute bottom-20 -right-10 w-72 h-72 bg-blue-600/20 rounded-full blur-[80px]" />
      </div>

      <header className="px-4 py-4 flex items-center z-10">
        <button onClick={() => navigateTo('Dashboard')} className="p-2 -ml-2 text-slate-600 dark:text-white/80 hover:text-slate-900 dark:hover:text-white glass-panel rounded-full">
          <ChevronLeft size={24} />
        </button>
      </header>

      <div className="flex-1 flex flex-col justify-center px-6 pb-20 z-10">
          
          <div className="text-center mb-8">
              <motion.div 
                 initial={{ scale: 0.8, opacity: 0 }} 
                 animate={{ scale: 1, opacity: 1 }} 
                 className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-blue-600 p-[1px] mx-auto mb-4 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all"
              >
                  <div className="w-full h-full bg-slate-50 dark:bg-[#050505] rounded-2xl flex items-center justify-center">
                     <span className="font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-yellow-400 text-xl">SK</span>
                  </div>
              </motion.div>
              <h2 className="font-display text-3xl font-bold text-slate-800 dark:text-white text-glow-sm">Welcome Back</h2>
              <p className="text-slate-500 dark:text-white/50 text-sm mt-1">Bapon Digital Seva Access</p>
          </div>

          <motion.div 
             initial={{ y: 30, opacity: 0 }} 
             animate={{ y: 0, opacity: 1 }} 
             transition={{ delay: 0.1 }}
             className="relative group rounded-3xl"
          >
              <div className="absolute inset-0 rounded-3xl neon-border-rgb opacity-20 dark:opacity-60 group-hover:opacity-40 dark:group-hover:opacity-100 transition-opacity" />
              
              <div className="glass-panel p-6 rounded-3xl relative z-10 shadow-lg dark:shadow-2xl">
                  
                  <div className="flex bg-slate-200/80 dark:bg-white/5 p-1 rounded-xl mb-6 shadow-inner">
                      <button onClick={() => setMethod('email')} className={`flex-1 py-2 text-sm rounded-lg transition-all ${method === 'email' ? 'bg-white dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 font-bold border border-slate-200 dark:border-blue-500/50 shadow-sm dark:shadow-[0_0_10px_rgba(59,130,246,0.2)]' : 'text-slate-500 dark:text-white/50'}`}>Email</button>
                      <button onClick={() => setMethod('phone')} className={`flex-1 py-2 text-sm rounded-lg transition-all ${method === 'phone' ? 'bg-white dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 font-bold border border-slate-200 dark:border-blue-500/50 shadow-sm dark:shadow-[0_0_10px_rgba(59,130,246,0.2)]' : 'text-slate-500 dark:text-white/50'}`}>Phone</button>
                  </div>

                  <form className="space-y-4">
                      {method === 'email' ? (
                          <div className="relative group/input">
                              <label className="text-xs text-slate-500 dark:text-white/50 ml-1 mb-1 block font-bold uppercase tracking-wider">Email Address</label>
                              <div className="relative flex items-center">
                                  <Mail size={18} className="absolute left-4 text-slate-400 dark:text-white/40 group-focus-within/input:text-blue-500 dark:group-focus-within/input:text-blue-400 transition-colors z-10" />
                                  <input type="email" placeholder="rehan2khan002@gmail.com" className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 dark:border-white/10 outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:shadow-[0_0_10px_rgba(59,130,246,0.1)] dark:focus:shadow-[0_0_10px_rgba(59,130,246,0.2)] transition-all" />
                              </div>
                          </div>
                      ) : (
                          <div className="relative group/input">
                              <label className="text-xs text-slate-500 dark:text-white/50 ml-1 mb-1 block font-bold uppercase tracking-wider">Phone Number</label>
                              <div className="relative flex items-center">
                                  <Phone size={18} className="absolute left-4 text-slate-400 dark:text-white/40 group-focus-within/input:text-blue-500 dark:group-focus-within/input:text-blue-400 transition-colors z-10" />
                                  <input type="tel" placeholder="9775523950" className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 dark:border-white/10 outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:shadow-[0_0_10px_rgba(59,130,246,0.1)] dark:focus:shadow-[0_0_10px_rgba(59,130,246,0.2)] transition-all" />
                              </div>
                          </div>
                      )}

                      <div className="relative group/input">
                          <label className="text-xs text-slate-500 dark:text-white/50 ml-1 mb-1 block font-bold uppercase tracking-wider">Password</label>
                          <div className="relative flex items-center">
                              <Lock size={18} className="absolute left-4 text-slate-400 dark:text-white/40 group-focus-within/input:text-blue-500 dark:group-focus-within/input:text-blue-400 transition-colors z-10" />
                              <input type={showPwd ? "text" : "password"} placeholder="••••••••" className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm pl-11 pr-11 py-3.5 rounded-xl border border-slate-200 dark:border-white/10 outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:shadow-[0_0_10px_rgba(59,130,246,0.1)] dark:focus:shadow-[0_0_10px_rgba(59,130,246,0.2)] transition-all" />
                              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-4 text-slate-400 dark:text-white/40 hover:text-slate-600 dark:hover:text-white z-10">
                                  {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                              </button>
                          </div>
                      </div>

                      <div className="flex justify-end pt-1">
                          <span className="text-xs text-blue-600 dark:text-blue-400 font-bold cursor-pointer">Forgot Password?</span>
                      </div>

                      <button type="button" onClick={() => navigateTo('Dashboard')} className="w-full py-4 mt-2 rounded-xl border border-blue-500/30 dark:border-white/20 bg-blue-600 dark:bg-white/5 font-bold tracking-widest text-white shadow-md active:scale-95 transition-all overflow-hidden relative group/btn">
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-500 dark:from-blue-600 dark:to-blue-400 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                          <span className="relative z-10 group-hover/btn:drop-shadow-md">SECURE LOGIN</span>
                      </button>
                  </form>
              </div>
          </motion.div>

          <p className="text-center text-xs text-slate-500 dark:text-white/40 mt-8 max-w-[250px] mx-auto">By logging in, you agree to Bapon Digital Seva's Terms & Conditions.</p>

      </div>
    </div>
  );
}
