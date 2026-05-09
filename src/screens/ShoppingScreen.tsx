import { useState } from 'react';
import { ScreenProps, Screen } from '../App';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ShoppingCart, Plus, Minus, CheckCircle, PackageSearch } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { submitOrder } from '../firebaseUtils';
import { processRazorpayPayment } from '../paymentUtils';

const PRODUCTS = [
  { id: 1, name: "Premium Pen SET", price: 150, image: "🖊️", tag: "Stationery" },
  { id: 2, name: "HB Pencil Box", price: 60, image: "✏️", tag: "Stationery" },
  { id: 3, name: "Classmate Khata", price: 55, image: "📓", tag: "Paper" },
  { id: 4, name: "A4 Paper Ream", price: 320, image: "📄", tag: "Paper" },
  { id: 5, name: "Luxury Gift Set", price: 450, image: "🎁", tag: "Gift Items" },
  { id: 6, name: "Coffee Cups (6pcs)", price: 180, image: "☕", tag: "Cups" },
  { id: 7, name: "Dinner Plates Set", price: 499, image: "🍽️", tag: "Plates" },
  { id: 8, name: "Geometry Box", price: 120, image: "📐", tag: "Stationery" },
];

const LOCATIONS = ["Magrahat", "Mahitalab", "Bakipur", "Bilandapur", "Dhanpota", "Mamudpur"];

export default function ShoppingScreen({ navigateTo, theme, toggleTheme }: ScreenProps & { key?: string }) {
  const { user } = useAuth();
  const [cart, setCart] = useState<{ id: number; qty: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<'Pickup' | 'Delivery'>('Pickup');
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const getQty = (id: number) => cart.find(i => i.id === id)?.qty || 0;

  const updateCart = (id: number, delta: number) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing) {
        const newQty = existing.qty + delta;
        if (newQty <= 0) return prev.filter(i => i.id !== id);
        return prev.map(i => i.id === id ? { ...i, qty: newQty } : i);
      }
      if (delta > 0) return [...prev, { id, qty: delta }];
      return prev;
    });
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subTotal = cart.reduce((sum, item) => sum + (PRODUCTS.find(p => p.id === item.id)?.price || 0) * item.qty, 0);
  const deliveryCharge = deliveryMode === 'Delivery' ? 40 : 0;
  const total = subTotal + deliveryCharge;

  const handleOrder = async () => {
    if (!user) {
        navigateTo('Login');
        return;
    }
    
    setLoading(true);
    const orderItems = cart.map(item => {
        const prod = PRODUCTS.find(p => p.id === item.id);
        return {
            id: item.id,
            name: prod?.name,
            price: prod?.price,
            qty: item.qty
        };
    });

    await processRazorpayPayment(
        total, 
        user, 
        async (paymentInfo) => {
            try {
                await submitOrder(user, {
                    orderType: 'Shopping',
                    totalAmount: total,
                    items: orderItems,
                    details: {
                        deliveryMode,
                        location: deliveryMode === 'Delivery' ? selectedLocation : 'Pickup from store',
                        subTotal,
                        deliveryCharge
                    },
                    paymentId: paymentInfo.razorpay_payment_id || paymentInfo.paymentId
                });
                
                setShowSuccess(true);
                setTimeout(() => {
                  setShowSuccess(false);
                  setCart([]);
                  setIsCartOpen(false);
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
    <div className="h-full w-full flex flex-col relative pb-24 text-slate-800 dark:text-white overflow-hidden">
      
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
                 <PackageSearch size={18} className="text-cyan-500" />
                 SHOPPING
               </span>
               <div className="relative h-[2px] w-16 mt-1 overflow-hidden rounded-full">
                  <div className="absolute inset-0 bg-slate-200 dark:bg-white/10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-yellow-400 to-blue-400 animate-[shimmer_2s_infinite_linear]" />
               </div>
            </div>
            
            <button onClick={() => setIsCartOpen(true)} className="relative z-10 w-10 h-10 flex items-center justify-center rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 text-slate-800 dark:text-cyan-100 hover:bg-white dark:hover:bg-cyan-900/30 transition-all shadow-sm group hover:scale-105 active:scale-95">
              <ShoppingCart size={20} className="group-hover:text-cyan-500 transition-colors" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_2px_8px_rgba(0,200,255,0.5)] rounded-full flex items-center justify-center text-[10px] font-bold text-white border border-white/20">
                  {totalItems}
                </span>
              )}
            </button>
         </motion.div>
      </header>

      {/* Product List */}
      <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 gap-4 auto-rows-max custom-scroll">
        {PRODUCTS.map(product => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-3 rounded-2xl flex flex-col items-center text-center gap-2 border border-slate-200 dark:border-white/5 hover:border-blue-400 dark:hover:border-yellow-400/50 transition-colors group relative overflow-hidden shadow-sm dark:shadow-md"
          >
            <div className="absolute inset-x-0 -top-10 h-20 bg-blue-500/10 dark:bg-yellow-400/10 blur-[30px] rounded-full group-hover:bg-blue-500/20 dark:group-hover:bg-yellow-400/20 transition-colors" />
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-3xl mb-1 mt-2">
              {product.image}
            </div>
            <h3 className="font-medium text-sm leading-tight h-8 flex items-center">{product.name}</h3>
            <span className="text-yellow-400 font-bold font-display">₹{product.price}</span>
            
            <div className="w-full mt-2">
              {getQty(product.id) === 0 ? (
                <button 
                  onClick={() => updateCart(product.id, 1)}
                  className="w-full py-1.5 rounded-lg bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-sm font-medium border border-slate-200 dark:border-white/10 active:scale-95 transition-all text-blue-600 dark:text-blue-300"
                >
                  ADD TO CART
                </button>
              ) : (
                <div className="flex items-center justify-between bg-blue-100 dark:bg-blue-600/30 border border-blue-200 dark:border-blue-500/50 rounded-lg overflow-hidden">
                  <button onClick={() => updateCart(product.id, -1)} className="px-3 py-1.5 hover:bg-red-500/10 dark:hover:bg-red-500/60 active:bg-red-200 dark:active:bg-red-500 text-slate-800 dark:text-white transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="text-xs font-bold w-4 text-slate-800 dark:text-white text-center">{getQty(product.id)}</span>
                  <button onClick={() => updateCart(product.id, 1)} className="px-3 py-1.5 hover:bg-blue-500/20 dark:hover:bg-blue-500/60 active:bg-blue-200 dark:active:bg-blue-500 text-slate-800 dark:text-white transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Cart Modal */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex flex-col justify-end bg-slate-900/60 dark:bg-[#050505]/60 backdrop-blur-sm"
          >
            <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-slate-50 dark:bg-[#0f0f1e] border-t border-slate-200 dark:border-white/10 rounded-t-3xl relative z-10 flex flex-col max-h-[85%]"
            >
              <div className="w-12 h-1 bg-slate-300 dark:bg-white/20 rounded-full mx-auto my-3" />
              <h2 className="px-5 text-xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-200 mb-4">Your Order Summary</h2>
              
              {cart.length === 0 ? (
                <div className="p-8 flex flex-col items-center opacity-50">
                  <PackageSearch size={48} className="mb-4" />
                  <p>Cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto px-5 pb-4 space-y-3">
                    {cart.map(item => {
                      const product = PRODUCTS.find(p => p.id === item.id);
                      if (!product) return null;
                      return (
                        <div key={item.id} className="flex items-center justify-between glass-panel p-3 rounded-xl">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{product.image}</span>
                            <div>
                              <p className="font-medium text-sm">{product.name}</p>
                              <p className="text-yellow-400 text-xs mt-1">₹{product.price}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 bg-slate-100 dark:bg-[#050505]/50 rounded-lg border border-slate-200 dark:border-white/5">
                            <button onClick={() => updateCart(item.id, -1)} className="p-2"><Minus size={12} /></button>
                            <span className="text-xs font-bold w-3 text-center">{item.qty}</span>
                            <button onClick={() => updateCart(item.id, 1)} className="p-2 text-blue-400"><Plus size={12} /></button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="px-5 py-4 bg-slate-50 dark:bg-[#050505]/60 border-t border-slate-200 dark:border-white/5 space-y-4">
                    <div className="flex bg-slate-200 dark:bg-white/5 rounded-full p-1 border border-slate-300 dark:border-white/10">
                      <button onClick={() => setDeliveryMode('Pickup')} className={`flex-1 py-2 text-xs font-medium rounded-full transition-all ${deliveryMode === 'Pickup' ? 'bg-blue-500 text-white shadow-[0_0_10px_rgba(59,130,246,0.4)]' : 'text-slate-500 dark:text-white/50'}`}>Store Pickup (Free)</button>
                      <button onClick={() => setDeliveryMode('Delivery')} className={`flex-1 py-2 text-xs font-medium rounded-full transition-all ${deliveryMode === 'Delivery' ? 'bg-blue-500 text-white shadow-[0_0_10px_rgba(59,130,246,0.4)]' : 'text-slate-500 dark:text-white/50'}`}>Home Delivery</button>
                    </div>

                    {deliveryMode === 'Delivery' && (
                      <div className="animate-in slide-in-from-top-2">
                        <label className="text-xs text-slate-500 dark:text-white/50 mb-1 block">Select Location</label>
                        <select 
                          className="w-full bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-lg p-2 text-sm text-slate-800 dark:text-white appearance-none outline-none focus:border-blue-400"
                          value={selectedLocation}
                          onChange={e => setSelectedLocation(e.target.value)}
                        >
                          {LOCATIONS.map(loc => <option key={loc} value={loc} className="bg-white dark:bg-[#0f0f1e] text-slate-800 dark:text-white">{loc}</option>)}
                        </select>
                      </div>
                    )}

                    <div className="border-t border-slate-300 dark:border-white/10 pt-3 space-y-1">
                      <div className="flex justify-between text-sm text-slate-700 dark:text-white/70"><span>Subtotal:</span><span>₹{subTotal}</span></div>
                      <div className="flex justify-between text-sm text-slate-700 dark:text-white/70"><span>Delivery:</span><span>₹{deliveryCharge}</span></div>
                      <div className="flex justify-between text-lg font-bold text-slate-800 dark:text-white mt-2"><span>Total:</span><span className="text-blue-600 dark:text-blue-400 text-glow-sm">₹{total}</span></div>
                    </div>

                    <button 
                      disabled={loading}
                      onClick={handleOrder}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-400 font-bold text-white shadow-[0_0_20px_rgba(0,229,255,0.3)] active:scale-95 transition-all outline-none disabled:opacity-50"
                    >
                      {loading ? 'PROCESSING...' : 'PLACE ORDER'}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Toast / Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 dark:bg-[#050505]/80 backdrop-blur-md"
          >
            <div className="glass-panel p-8 rounded-3xl flex flex-col items-center border border-blue-400/50 shadow-[0_0_20px_rgba(59,130,246,0.2)] max-w-sm w-full text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <CheckCircle className="w-16 h-16 text-yellow-400 mb-4 drop-shadow-[0_0_10px_rgba(255,234,0,0.8)]" />
              </motion.div>
              <h2 className="text-2xl font-bold mb-2">Order Confirmed!</h2>
              <p className="text-slate-600 dark:text-white/70 text-sm mb-6">Your order for ₹{total} has been placed successfully.</p>
              <div className="w-full p-3 rounded-xl bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10">
                <p className="text-xs text-slate-500 dark:text-white/50 mb-1 tracking-wider uppercase">Order Number</p>
                <p className="font-mono text-lg font-bold text-blue-600 dark:text-blue-400 tracking-widest">#BDS{Math.floor(Math.random() * 10000)}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
