import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScreenProps } from '../App';
import { ChevronLeft, ShieldCheck, Search, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { db } from '../firebase';
import { handleFirestoreError, OperationType } from '../firebaseUtils';
import { collection, query, getDocs, orderBy, updateDoc, doc } from 'firebase/firestore';

export default function AdminScreen({ navigateTo }: ScreenProps) {
  const { user, profile } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'orders' | 'customers' | 'announcements'>('orders');

  useEffect(() => {
    if (!user || profile?.role !== 'admin') {
      navigateTo('Dashboard');
      return;
    }
    
    fetchOrders();
    fetchCustomers();
  }, [user, profile]);

  const fetchOrders = async () => {
    try {
      const q = query(
        collection(db, 'orders'),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const ordersData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setOrders(ordersData);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    }
  };

  const fetchCustomers = async () => {
    try {
      const q = query(collection(db, 'users'));
      const querySnapshot = await getDocs(q);
      const custData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCustomers(custData);
    } catch (error) {
       handleFirestoreError(error, OperationType.LIST, 'users');
    }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { 
        status, 
        updatedAt: Date.now() 
      });
      fetchOrders();
    } catch (error) {
       handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
    }
  };

  if (!user || profile?.role !== 'admin') return null;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="absolute inset-0 flex flex-col pt-safe bg-slate-900 text-white"
    >
      <header className="relative z-20 px-5 py-4 w-full">
         <div className="flex items-center justify-between glass-panel px-3 py-3 rounded-2xl border border-white/10 bg-slate-800/80">
            <button 
                onClick={() => navigateTo('Profile')} 
                className="relative z-10 w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all shadow-sm"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex flex-col items-center justify-center relative z-10">
               <span className="font-display font-black text-[17px] tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 flex items-center gap-2">
                 <ShieldCheck size={18} className="text-purple-400" />
                 ADMIN
               </span>
               <div className="h-[2px] w-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mt-1" />
            </div>
            <div className="w-10" />
         </div>
      </header>

      <div className="px-5 mb-4">
          <div className="flex bg-slate-800 p-1 rounded-xl">
              {['orders', 'customers', 'announcements'].map(tab => (
                 <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                        activeTab === tab ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
                    }`}
                 >
                     {tab}
                 </button>
              ))}
          </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-24 relative z-10 space-y-4">
          {activeTab === 'orders' && (
              <div className="space-y-4">
                  {orders.map(order => (
                     <div key={order.id} className="bg-slate-800 border border-slate-700 p-4 rounded-xl">
                         <div className="flex justify-between items-start mb-4">
                             <div>
                                 <h4 className="font-bold text-white text-lg">{order.orderType}</h4>
                                 <p className="text-xs text-slate-400">ID: {order.orderId}</p>
                                 <p className="text-xs text-slate-400">User: {order.userId}</p>
                                 <p className="text-[10px] text-slate-500 mt-1">{new Date(order.createdAt).toLocaleString()}</p>
                             </div>
                             <div className="text-right">
                                 <span className="block font-black text-xl text-purple-400">₹{order.totalAmount}</span>
                                 <span className="text-xs uppercase font-bold tracking-widest text-pink-400">{order.status}</span>
                                 {order.paymentId && <span className="text-[10px] block mt-1 text-green-400">PAID</span>}
                             </div>
                         </div>
                         
                         <div className="bg-slate-900/50 p-3 rounded-lg mb-4 text-xs text-slate-300">
                            {order.orderType === 'Shopping' && order.items && (
                                <ul className="space-y-1 mb-2">
                                    {order.items.map((item: any) => (
                                        <li key={item.id}>• {item.name} (x{item.qty})</li>
                                    ))}
                                </ul>
                            )}
                            {order.details && Object.entries(order.details).map(([key, value]) => {
                                if (key === 'fileUrl' || key === 'photoUrl') {
                                    return (
                                        <div key={key} className="mt-2 text-blue-400">
                                            <a href={value as string} target="_blank" rel="noopener noreferrer" className="underline font-bold">📄 View Uploaded File</a>
                                        </div>
                                    );
                                }
                                if (key === 'uploadedTemplates' && typeof value === 'object') {
                                   return (
                                        <div key={key} className="mt-2 text-blue-400">
                                            {Object.entries(value as object).map(([k, v]) => (
                                               <div key={k}>
                                                  <a href={v as string} target="_blank" rel="noopener noreferrer" className="underline font-bold">📄 View Template {k}</a>
                                               </div>
                                            ))}
                                        </div>
                                   );
                                }
                                return <div key={key}><strong className="capitalize">{key}:</strong> {JSON.stringify(value)}</div>;
                            })}
                         </div>

                         <div className="flex gap-2 mt-2 pt-4 border-t border-slate-700">
                             <select 
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white"
                             >
                                 <option value="pending">Pending</option>
                                 <option value="processing">Processing</option>
                                 <option value="ready">Ready</option>
                                 <option value="out_for_delivery">Out for Delivery</option>
                                 <option value="delivered">Delivered</option>
                                 <option value="rejected">Rejected</option>
                             </select>
                         </div>
                     </div>
                  ))}
              </div>
          )}

          {activeTab === 'customers' && (
              <div className="space-y-4">
                  {customers.map(customer => (
                      <div key={customer.id} className="bg-slate-800 border border-slate-700 p-4 rounded-xl flex items-center justify-between">
                         <div>
                             <h4 className="font-bold text-white">{customer.name || 'Anonymous User'}</h4>
                             <p className="text-xs text-slate-400">{customer.email}</p>
                             <div className="mt-2 text-[10px] uppercase font-bold tracking-widest text-slate-500">Role: {customer.role || 'user'}</div>
                         </div>
                         <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-400">
                             {customer.name ? customer.name[0].toUpperCase() : 'U'}
                         </div>
                      </div>
                  ))}
              </div>
          )}

          {activeTab === 'announcements' && (
              <div className="text-center text-slate-400 mt-10">
                  <p>Announcement management coming soon.</p>
              </div>
          )}
      </div>
    </motion.div>
  );
}
