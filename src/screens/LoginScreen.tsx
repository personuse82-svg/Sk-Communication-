import { useState } from 'react';
import { Screen } from '../App';
import { motion } from 'motion/react';
import { ChevronLeft, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function LoginScreen({ navigateTo }: { navigateTo: (s: Screen, sid?: string) => void, key?: string }) {
  const [method, setMethod] = useState<'login' | 'register'>('login');
  const [showPwd, setShowPwd] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleEmailSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      try {
          if (method === 'register') {
              const res = await createUserWithEmailAndPassword(auth, email, password);
              await setDoc(doc(db, 'users', res.user.uid), {
                  userId: res.user.uid,
                  name: name || email.split('@')[0],
                  email: email,
                  role: 'user',
                  createdAt: Date.now(),
                  updatedAt: Date.now()
              });
          } else {
              await signInWithEmailAndPassword(auth, email, password);
          }
          navigateTo('Dashboard');
      } catch (err: any) {
          setError(err.message);
      }
  };

  const handleGoogleLogin = async () => {
      setError('');
      try {
          const provider = new GoogleAuthProvider();
          const res = await signInWithPopup(auth, provider);
          // Check if user exists, if not create
          await setDoc(doc(db, 'users', res.user.uid), {
              userId: res.user.uid,
              name: res.user.displayName || res.user.email?.split('@')[0],
              email: res.user.email,
              role: 'user',
              createdAt: Date.now(),
              updatedAt: Date.now()
          }, { merge: true });
          navigateTo('Dashboard');
      } catch (err: any) {
          setError(err.message);
      }
  };

  return (
    <div className="h-full w-full flex flex-col relative text-slate-900 dark:text-white overflow-hidden bg-slate-50 dark:bg-[#050505]">
      
      {/* Cinematic Background */}
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 -left-10 w-64 h-64 bg-cyan-400/20 rounded-full blur-[80px]" />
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
                 className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 p-[1px] mx-auto mb-4 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all"
              >
                  <div className="w-full h-full bg-slate-50 dark:bg-[#050505] rounded-2xl flex items-center justify-center">
                     <span className="font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 text-xl">SK</span>
                  </div>
              </motion.div>
              <h2 className="font-display text-3xl font-bold text-slate-800 dark:text-white text-glow-sm">{method === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
              <p className="text-slate-500 dark:text-white/50 text-sm mt-1">Bapon Digital Seva Access</p>
          </div>

          <motion.div 
             initial={{ y: 30, opacity: 0 }} 
             animate={{ y: 0, opacity: 1 }} 
             transition={{ delay: 0.1 }}
             className="relative group rounded-3xl"
          >
              <div className="absolute inset-0 rounded-3xl opacity-20 dark:opacity-60 bg-gradient-to-r from-cyan-500 to-blue-500 blur-sm group-hover:opacity-40 transition-opacity" />
              
              <div className="glass-panel p-6 rounded-3xl relative z-10 shadow-lg dark:shadow-2xl">
                  
                  <div className="flex bg-slate-200/80 dark:bg-white/5 p-1 rounded-xl mb-6 shadow-inner">
                      <button onClick={() => setMethod('login')} className={`flex-1 py-2 text-sm rounded-lg transition-all ${method === 'login' ? 'bg-white dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 font-bold border border-slate-200 dark:border-blue-500/50 shadow-sm' : 'text-slate-500 dark:text-white/50'}`}>Login</button>
                      <button onClick={() => setMethod('register')} className={`flex-1 py-2 text-sm rounded-lg transition-all ${method === 'register' ? 'bg-white dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 font-bold border border-slate-200 dark:border-blue-500/50 shadow-sm' : 'text-slate-500 dark:text-white/50'}`}>Register</button>
                  </div>

                  {error && <p className="text-red-500 text-xs mb-4 text-center">{error}</p>}

                  <form className="space-y-4" onSubmit={handleEmailSubmit}>
                      {method === 'register' && (
                          <div className="relative group/input">
                              <label className="text-xs text-slate-500 dark:text-white/50 ml-1 mb-1 block font-bold uppercase tracking-wider">Full Name</label>
                              <div className="relative flex items-center">
                                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm px-4 py-3.5 rounded-xl border border-slate-200 dark:border-white/10 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all" />
                              </div>
                          </div>
                      )}
                      <div className="relative group/input">
                          <label className="text-xs text-slate-500 dark:text-white/50 ml-1 mb-1 block font-bold uppercase tracking-wider">Email Address</label>
                          <div className="relative flex items-center">
                              <Mail size={18} className="absolute left-4 text-slate-400 dark:text-white/40 group-focus-within/input:text-blue-500 transition-colors z-10" />
                              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" required className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 dark:border-white/10 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all" />
                          </div>
                      </div>

                      <div className="relative group/input">
                          <label className="text-xs text-slate-500 dark:text-white/50 ml-1 mb-1 block font-bold uppercase tracking-wider">Password</label>
                          <div className="relative flex items-center">
                              <Lock size={18} className="absolute left-4 text-slate-400 dark:text-white/40 group-focus-within/input:text-blue-500 transition-colors z-10" />
                              <input type={showPwd ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required minLength={6} className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm pl-11 pr-11 py-3.5 rounded-xl border border-slate-200 dark:border-white/10 outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-all" />
                              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-4 text-slate-400 dark:text-white/40 z-10">
                                  {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                              </button>
                          </div>
                      </div>

                      <button type="submit" className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-bold tracking-widest text-white shadow-md active:scale-95 transition-all">
                          {method === 'login' ? 'SECURE LOGIN' : 'REGISTER'}
                      </button>
                  </form>

                  <div className="mt-6 flex items-center gap-4">
                     <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10" />
                     <span className="text-xs font-bold text-slate-400">OR</span>
                     <div className="h-[1px] flex-1 bg-slate-200 dark:bg-white/10" />
                  </div>

                  <button type="button" onClick={handleGoogleLogin} className="w-full py-3 mt-6 rounded-xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-700 dark:text-white font-bold flex items-center justify-center gap-3 active:scale-95 transition-all">
                      <svg viewBox="0 0 24 24" className="w-5 h-5">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      Continue with Google
                  </button>
              </div>
          </motion.div>
      </div>
    </div>
  );
}
