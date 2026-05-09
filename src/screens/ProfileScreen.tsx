import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ScreenProps } from '../App';
import { ChevronLeft, User, LogOut, Package, ShieldCheck } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { auth, db } from '../firebase';
import { handleFirestoreError, OperationType } from '../firebaseUtils';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';

export default function ProfileScreen({ navigateTo }: ScreenProps) {
  const { user, profile } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    if (!user) {
      navigateTo('Login');
      return;
    }
    
    const fetchOrders = async () => {
      try {
        const q = query(
          collection(db, 'orders'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const ordersData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setOrders(ordersData);
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'orders');
      }
    };
    
    fetchOrders();
  }, [user]);

  const handleLogout = async () => {
    await auth.signOut();
    navigateTo('Dashboard');
  };

  if (!user || !profile) {
    return <div className="flex w-full h-full items-center justify-center">Loading...</div>;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="absolute inset-0 flex flex-col pt-safe bg-slate-50 dark:bg-[#050505]"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 bg-[#e6f2ff] dark:bg-[#07090f]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#b3e0ff] via-[#e6f2ff] to-[#f8f9fa] dark:from-[#0a1128] dark:via-[#050505] dark:to-[#050505]" />
      </div>

      <header className="relative z-20 px-5 py-4 w-full">
         <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between glass-panel px-3 py-3 rounded-2xl border border-white/60 dark:border-white/10 shadow-[0_8px_32px_rgba(0,255,255,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative overflow-hidden bg-gradient-to-br from-white/95 to-white/60 dark:from-[#0a1128]/90 dark:to-[#050505]/60"
         >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-yellow-300/5 to-blue-400/10 dark:from-cyan-500/10 dark:via-yellow-500/5 dark:to-blue-500/10 animate-[shimmer_4s_infinite_linear]" />
            
            <button 
                onClick={() => navigateTo('Dashboard')} 
                className="relative z-10 w-10 h-10 flex items-center justify-center rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 text-slate-700 dark:text-cyan-100 hover:bg-white dark:hover:bg-cyan-900/30 transition-all shadow-sm group hover:scale-105 active:scale-95"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            
            <div className="flex flex-col items-center justify-center relative z-10">
               <span className="font-display font-black text-[17px] tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center gap-2 drop-shadow-sm">
                 <User size={18} className="text-cyan-500" />
                 PROFILE
               </span>
               <div className="relative h-[2px] w-16 mt-1 overflow-hidden rounded-full">
                  <div className="absolute inset-0 bg-slate-200 dark:bg-white/10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-yellow-400 to-blue-400 animate-[shimmer_2s_infinite_linear]" />
               </div>
            </div>
            
            <button onClick={handleLogout} className="relative z-10 w-10 h-10 flex items-center justify-center rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 text-red-500 hover:bg-white dark:hover:bg-red-900/30 transition-all shadow-sm group hover:scale-105 active:scale-95">
              <LogOut size={18} />
            </button>
         </motion.div>
      </header>

      <div className="flex-1 overflow-y-auto px-5 pb-24 relative z-10 space-y-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden mt-2">
            <div className="absolute right-0 top-0 w-32 h-32 bg-cyan-400/10 blur-[30px] rounded-full" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-4">
                  {profile.name?.charAt(0) || user.email?.charAt(0) || '?'}
              </div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{profile.name}</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-1">{user.email}</p>
              {profile.phone && <p className="text-slate-500 dark:text-slate-400">{profile.phone}</p>}
              
              {profile.role === 'admin' && (
                  <button 
                    onClick={() => navigateTo('Admin')}
                    className="mt-6 flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 w-full justify-center"
                  >
                    <ShieldCheck size={20} />
                    ADMIN DASHBOARD
                  </button>
              )}
            </div>
        </div>

        <div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                <Package size={20} className="text-cyan-500" />
                Order History
            </h3>
            
            {orders.length === 0 ? (
                <div className="glass-panel p-8 rounded-2xl text-center">
                    <p className="text-slate-500 dark:text-slate-400">No orders yet.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map(order => (
                        <div key={order.id} className="glass-panel p-5 rounded-xl flex flex-col gap-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-bold text-slate-800 dark:text-white">{order.orderType}</h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">ID: {order.orderId}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(order.createdAt).toLocaleString()}</p>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <span className="font-bold text-slate-800 dark:text-white">₹{order.totalAmount}</span>
                                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
                                        order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                                        order.status === 'processing' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                                        order.status === 'rejected' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                        'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                    }`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
      </div>
    </motion.div>
  );
}
