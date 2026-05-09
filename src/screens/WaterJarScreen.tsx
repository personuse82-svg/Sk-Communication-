import { useState } from 'react';
import { ScreenProps, Screen } from '../App';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Droplet, CheckCircle } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { submitOrder } from '../firebaseUtils';
import { processRazorpayPayment } from '../paymentUtils';

export default function WaterJarScreen({ navigateTo, theme, toggleTheme }: ScreenProps & { key?: string }) {
  const { user } = useAuth();
  const [deliveryMode, setDeliveryMode] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [isAvailable] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const price = deliveryMode === 'Pickup' ? 20 : 30;

  const handlePayment = async () => {
    if (!user) {
        navigateTo('Login');
        return;
    }
    
    setLoading(true);
    await processRazorpayPayment(
        price, 
        user, 
        async (paymentInfo) => {
            try {
                await submitOrder(user, {
                    orderType: 'Water Jar',
                    totalAmount: price,
                    details: {
                        deliveryMode,
                        quantity: 1,
                    },
                    paymentId: paymentInfo.razorpay_payment_id || paymentInfo.paymentId
                });
                
                setShowSuccess(true);
                setTimeout(() => {
                  setShowSuccess(false);
                  navigateTo('Dashboard');
                }, 3000);
            } catch (e) {
                alert('Failed to place order after payment.');
            } finally {
                setLoading(false);
            }
        },
        (err) => {
            alert('Payment failed');
            setLoading(false);
        }
    );
  };

  return (
    <div className="h-full w-full flex flex-col relative pb-24 text-slate-800 dark:text-white overflow-hidden bg-slate-50 dark:bg-[#050505] transition-colors duration-500">
      
      {/* Background Ripples */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Deep background */}
        <div className="absolute inset-0 bg-blue-50/50 dark:bg-blue-900/10 mix-blend-overlay" />
        
        {/* Animated wave layers */}
        <div className="absolute bottom-0 left-0 w-[200%] h-[30%] bg-gradient-to-t from-blue-500/20 to-transparent animate-[wave_8s_ease-in-out_infinite_alternate]" />
        
        {/* Floating bubbles */}
        {[...Array(8)].map((_, i) => (
           <div 
             key={i} 
             className="absolute bottom-0 w-3 h-3 rounded-full bg-blue-400/30 border border-blue-200/50 backdrop-blur-sm"
             style={{
                 left: `${Math.random() * 100}%`,
                 animation: `float-up ${3 + Math.random() * 4}s linear infinite`,
                 animationDelay: `${Math.random() * 2}s`
             }}
           />
        ))}

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-blue-500/10 animate-[ping_4s_linear_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-blue-400/20 animate-[ping_4s_linear_infinite]" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[100px] rounded-full bg-blue-500/20 blur-3xl animate-[pulse_3s_ease-in-out_infinite]" />
      </div>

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
                 <Droplet size={18} className="text-cyan-500" />
                 WATER DELIVERY
               </span>
               <div className="relative h-[2px] w-16 mt-1 overflow-hidden rounded-full">
                  <div className="absolute inset-0 bg-slate-200 dark:bg-white/10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-yellow-400 to-blue-400 animate-[shimmer_2s_infinite_linear]" />
               </div>
            </div>
            
            <div className="w-10"></div>
         </motion.div>
      </header>

      <div className="flex-1 overflow-y-auto flex flex-col items-center px-6 z-10 w-full custom-scroll pb-12 pt-4">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative group w-48 h-64 flex justify-center items-end pb-8 shrink-0"
        >
          {/* Water Jar Graphic */}
          <div className="absolute inset-0 rounded-t-[40px] rounded-b-[20px] bg-gradient-to-b from-blue-200/20 to-blue-500/40 border-2 border-blue-400/50 shadow-[0_0_50px_rgba(0,229,255,0.3)] overflow-hidden backdrop-blur-md">
             {/* Liquid filling effect */}
             <div className="absolute bottom-0 left-0 right-0 h-[80%] bg-blue-500/50 rounded-b-[18px] opacity-90 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-white/30 to-transparent" />
                <div className="absolute top-0 w-[200%] left-0 h-2 bg-blue-300/40 animate-[wave_3s_ease-in-out_infinite_alternate]" />
             </div>
             {/* Reflections */}
             <div className="absolute top-0 right-4 bottom-8 w-4 bg-gradient-to-l from-white/20 to-transparent rounded-full blur-[2px]" />
             <div className="absolute top-0 left-4 bottom-12 w-2 bg-gradient-to-r from-white/20 to-transparent rounded-full blur-[1px]" />
          </div>
          <Droplet size={64} className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] z-10 animate-[bounce_2s_infinite]" />
        </motion.div>

        <div className="mt-8 flex flex-col items-center w-full max-w-sm">
          <div className={`px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-wider mb-8 flex items-center justify-center gap-2 ${isAvailable ? 'border-green-500/50 bg-green-500/10 text-green-600 dark:text-green-400 shadow-[0_0_10px_rgba(74,222,128,0.2)]' : 'border-red-500/50 bg-red-500/10 text-red-500'}`}>
            <span className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-green-500 dark:bg-green-400 animate-pulse' : 'bg-red-500'}`} />
            {isAvailable ? 'Available Now' : 'Out of Stock'}
          </div>

          <div className="w-full glass-panel p-1 rounded-2xl flex relative mb-8 border border-white/5 bg-slate-200 dark:bg-transparent">
            <button 
              onClick={() => setDeliveryMode('Pickup')} 
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all relative z-10 ${deliveryMode === 'Pickup' ? 'text-white shadow-md' : 'text-slate-500 dark:text-white/50'}`}
            >
              Store Pickup
            </button>
            <button 
              onClick={() => setDeliveryMode('Delivery')} 
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all relative z-10 ${deliveryMode === 'Delivery' ? 'text-white shadow-md' : 'text-slate-500 dark:text-white/50'}`}
            >
              Home Delivery
            </button>
            <div className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-blue-500 dark:bg-blue-600/80 rounded-xl transition-transform duration-300 shadow-md dark:shadow-[0_0_15px_rgba(0,229,255,0.5)] ${deliveryMode === 'Pickup' ? 'translate-x-0 left-1' : 'translate-x-full left-1'}`} />
          </div>

          {deliveryMode === 'Pickup' ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-6 py-4 rounded-2xl border-2 border-yellow-500 dark:border-yellow-400 bg-yellow-50 dark:bg-yellow-400/10 shadow-[0_0_20px_rgba(250,204,21,0.3)] animate-pulse w-full flex justify-center mb-8"
            >
              <h3 className="font-display font-bold text-yellow-600 dark:text-yellow-400 text-lg sm:text-xl tracking-wide flex items-center gap-2">
                ⚡ Store Pickup Only ₹20
               </h3>
            </motion.div>
          ) : (
             <div className="px-6 py-4 w-full flex justify-center mb-8 glass-panel rounded-2xl border border-blue-200 dark:border-blue-500/20 bg-blue-50/50 dark:border-none dark:bg-transparent">
              <h3 className="font-display font-bold text-slate-800 dark:text-white text-lg sm:text-xl tracking-wide">
                 Delivery Price: <span className="text-blue-600 dark:text-blue-400">₹30</span>
              </h3>
            </div>
          )}

          <button 
            disabled={!isAvailable || loading}
            onClick={handlePayment}
            className="w-full py-4 rounded-2xl font-bold tracking-widest text-lg overflow-hidden relative group disabled:opacity-50 mt-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-sky-500 group-hover:scale-105 transition-transform shadow-[0_0_20px_rgba(59,130,246,0.4)]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <span className="relative z-10 flex items-center justify-center gap-2 text-white">
               {loading ? 'PROCESSING...' : `PAY ₹${price} & ORDER`}
            </span>
          </button>
        </div>
      </div>

        {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 dark:bg-[#050505]/90 backdrop-blur-md"
          >
            <div className="glass-panel p-8 rounded-3xl flex flex-col items-center shadow-[0_0_20px_rgba(59,130,246,0.2)] text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring" }}
              >
                <CheckCircle className="w-16 h-16 text-blue-400 mb-4 drop-shadow-[0_0_15px_#00e5ff]" />
              </motion.div>
              <h2 className="text-2xl font-bold mb-2 text-white">Order Successful!</h2>
              <p className="text-white/70 text-sm">Your water jar is confirmed.<br/>{deliveryMode === 'Pickup' ? 'Please collect it from the store.' : 'It will be delivered shortly.'}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
