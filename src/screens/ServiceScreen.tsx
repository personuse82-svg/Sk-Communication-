import React, { useState } from 'react';
import { ScreenProps, Screen } from '../App';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Upload, Send, HelpCircle, FileText, CheckCircle, Smartphone, Zap, Minus, Plus, Image as ImageIcon, GraduationCap, User, Flame, Star } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { submitOrder, uploadFile } from '../firebaseUtils';
import { processRazorpayPayment } from '../paymentUtils';

const RECHARGE_PLANS = {
  Jio: [149, 199, 239, 299, 349, 399, 479, 533, 666, 719],
  Airtel: [155, 179, 199, 239, 265, 299, 359, 479, 549, 699],
  BSNL: [107, 153, 197, 199, 249, 397, 399, 485, 599, 666],
};

const APPLICATIONS_LIST = [
  "New Aadhar Card",
  "New Voter Card",
  "New Date of Birth Certificate",
  "New Ration Card",
  "Passport",
  "OBC Certificate",
  "PAN Card",
  "Income Certificate",
  "Caste Certificate"
];

export default function ServiceScreen({ serviceId, navigateTo, theme, toggleTheme }: ScreenProps & { serviceId: string; key?: string }) {
  const { user } = useAuth();
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Xerox States
  const [xeroxCopies, setXeroxCopies] = useState(1);
  const [xeroxColor, setXeroxColor] = useState('Black and White');
  const [uploadedFileUrl, setUploadedFileUrl] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files || !e.target.files[0] || !user) return;
      const file = e.target.files[0];
      setLoading(true);
      try {
          const url = await uploadFile(file, `uploads/${user.uid}/${Date.now()}_${file.name}`, setUploadProgress);
          setUploadedFileUrl(url);
      } catch (err) {
          alert('Upload failed');
      } finally {
          setLoading(false);
          setUploadProgress(0);
      }
  };

  // Recharge States
  const [rechargeType, setRechargeType] = useState<'Mobile' | 'Electricity'>('Mobile');
  const [selectedSim, setSelectedSim] = useState<'Jio' | 'Airtel' | 'BSNL'>('Jio');
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
  const [mobileNumber, setMobileNumber] = useState('');
  const [consumerId, setConsumerId] = useState('');

  // Photo States
  const [photoQuantity, setPhotoQuantity] = useState(6);
  const [photoDelivery, setPhotoDelivery] = useState<'Store Pickup' | 'Home Delivery'>('Store Pickup');

  // Projects States
  const [projectData, setProjectData] = useState({
    schoolName: '', studentName: '', rollNo: '', className: '', section: '', subject: '', year: '', regNo: ''
  });
  const [subjectCopies, setSubjectCopies] = useState({
    Bengali: 0, English: 0, History: 0, Geography: 0, PhysicalScience: 0, LifeScience: 0
  });
  const [projectTemplate, setProjectTemplate] = useState<number | null>(null);
  const [projectDelivery, setProjectDelivery] = useState<'Store Pickup' | 'Home Delivery'>('Store Pickup');
  const [uploadedTemplates, setUploadedTemplates] = useState<Record<number, string>>({});
  const [previewTemplateUrl, setPreviewTemplateUrl] = useState<string | null>(null);

  const [projectLogoUrl, setProjectLogoUrl] = useState<string | null>(null);

  const handleTemplateUpload = (num: number, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setUploadedTemplates(prev => ({ ...prev, [num]: url }));
      setProjectTemplate(num);
    }
  };

  const handleProjectLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setProjectLogoUrl(url);
    }
  };

  const handleSubjectChange = (subject: keyof typeof subjectCopies, delta: number) => {
      setSubjectCopies(prev => ({ ...prev, [subject]: Math.max(0, prev[subject] + delta) }));
  };

  const handlePayment = async (amount: number, details: any = {}) => {
    if (!user) {
        navigateTo('Login');
        return;
    }

    setLoading(true);
    await processRazorpayPayment(
        amount, 
        user, 
        async (paymentInfo) => {
            try {
                await submitOrder(user, {
                    orderType: serviceId,
                    totalAmount: amount,
                    details: details,
                    paymentId: paymentInfo.razorpay_payment_id || paymentInfo.paymentId
                });
                setOrderTotal(amount);
                setShowSuccess(true);
                setTimeout(() => {
                    setShowSuccess(false);
                    navigateTo('Dashboard');
                }, 2500);
            } catch(e) {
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

  const renderContent = () => {
    switch (serviceId) {
      case 'Applications':
        return (
          <div className="space-y-4">
             <div className="glass-panel p-5 rounded-2xl border border-blue-400 dark:border-blue-500/30 shadow-sm dark:shadow-md text-slate-700 dark:text-white/90">
                <p className="font-bold text-lg text-blue-600 dark:text-blue-400 mb-4 border-b border-blue-200 dark:border-blue-500/20 pb-2">Available Services</p>
                <ul className="space-y-3">
                  {APPLICATIONS_LIST.map((app, i) => (
                    <li key={i} className="flex items-center gap-3">
                       <CheckCircle size={16} className="text-blue-500" />
                       <span className="font-medium text-sm">{app}</span>
                    </li>
                  ))}
                  <li className="flex items-center gap-3">
                       <CheckCircle size={16} className="text-blue-500" />
                       <span className="font-medium text-sm italic">And More Services...</span>
                  </li>
                </ul>
             </div>
             <p className="text-xs text-slate-500 dark:text-white/50 text-center mt-4 bg-slate-200 dark:bg-white/5 p-3 rounded-xl border border-slate-300 dark:border-white/10">Please bring original documents to the store for application processing.</p>
          </div>
        );
      case 'Xerox':
        const xeroxTotal = xeroxCopies * (xeroxColor === 'Color Print' ? 10 : 5);
        return (
          <form className="space-y-4 pb-6">
            <label className="border-2 border-dashed border-slate-300 dark:border-white/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors cursor-pointer group relative overflow-hidden">
              <input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" className="hidden" onChange={handleFileUpload} />
              
              {uploadProgress > 0 && uploadProgress < 100 && (
                 <div className="absolute inset-0 bg-blue-500/10 flex flex-col items-center justify-center">
                    <p className="font-bold text-blue-600 dark:text-blue-400 z-10 mb-2">Uploading... {Math.round(uploadProgress)}%</p>
                    <div className="w-1/2 h-2 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                    </div>
                 </div>
              )}

              {uploadedFileUrl ? (
                  <>
                     <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-500/20 flex items-center justify-center mb-3">
                       <CheckCircle className="text-green-600 dark:text-green-400" size={32} />
                     </div>
                     <p className="text-sm font-bold text-slate-800 dark:text-white">Document Ready!</p>
                     <p className="text-xs text-blue-500 mt-1 hover:underline decoration-blue-500">Change File</p>
                  </>
              ) : (
                  <>
                     <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                       <Upload className="text-blue-600 dark:text-blue-400" size={32} />
                     </div>
                     <p className="text-sm font-bold text-slate-800 dark:text-white">Upload Document</p>
                     <p className="text-xs text-slate-500 dark:text-white/50 mt-1">PDF, JPG, PNG, DOC</p>
                  </>
              )}
            </label>
            
            <div className="glass-panel p-4 rounded-2xl space-y-4 border border-slate-200 dark:border-white/10">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-white/60 uppercase tracking-wider">No. of Copies</label>
                  <select 
                    value={xeroxCopies} 
                    onChange={e => setXeroxCopies(Number(e.target.value))}
                    className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-blue-500 transition-colors"
                  >
                    {[...Array(10)].map((_, i) => (
                      <option key={i+1} value={i+1}>{i+1} {i === 0 ? 'copy' : 'copies'}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-white/60 uppercase tracking-wider">Print Color</label>
                  <select 
                    value={xeroxColor}
                    onChange={e => setXeroxColor(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="Black and White">Black and White (₹5/pg)</option>
                    <option value="Color Print">Color Print (₹10/pg)</option>
                  </select>
                </div>
            </div>

            {/* Payment Summary */}
            <div className="glass-panel p-5 rounded-2xl border border-blue-200 dark:border-blue-500/30 bg-blue-50/50 dark:bg-blue-900/10">
               <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-3">Order Summary</h3>
               <div className="flex justify-between text-sm text-slate-600 dark:text-white/70 mb-2">
                  <span>{xeroxCopies} {xeroxCopies === 1 ? 'copy' : 'copies'} × {xeroxColor}</span>
                  <span>₹{xeroxTotal}</span>
               </div>
               <div className="border-t border-slate-200 dark:border-white/10 my-3 pt-3 flex justify-between items-center">
                  <span className="font-bold text-slate-800 dark:text-white">Total Amount</span>
                  <span className="text-xl font-black text-blue-600 dark:text-blue-400">₹{xeroxTotal}</span>
               </div>
               <button 
                 type="button" 
                 disabled={loading || !uploadedFileUrl || (uploadProgress > 0 && uploadProgress < 100)}
                 onClick={() => handlePayment(xeroxTotal, { copies: xeroxCopies, color: xeroxColor, fileUrl: uploadedFileUrl })}
                 className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold tracking-widest hover:scale-[1.02] active:scale-95 transition-all text-sm shadow-[0_0_20px_rgba(37,99,235,0.3)] disabled:opacity-50 disabled:active:scale-100 disabled:hover:scale-100"
               >
                  {loading ? 'PROCESSING...' : `PAY ₹${xeroxTotal} NOW`}
               </button>
            </div>
          </form>
        );
      case 'Recharge':
        return (
          <div className="space-y-4 pb-6">
            <div className="flex bg-slate-200 dark:bg-white/5 p-1 rounded-xl mb-2">
               <button 
                  onClick={() => setRechargeType('Mobile')}
                  className={`flex-1 py-3 text-sm rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${rechargeType === 'Mobile' ? 'bg-blue-500 text-white shadow-md' : 'text-slate-500 dark:text-white/50 hover:bg-slate-300 dark:hover:bg-white/10'}`}
               >
                 <Smartphone size={16} /> Mobile
               </button>
               <button 
                  onClick={() => setRechargeType('Electricity')}
                  className={`flex-1 py-3 text-sm rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${rechargeType === 'Electricity' ? 'bg-yellow-500 text-slate-900 shadow-md' : 'text-slate-500 dark:text-white/50 hover:bg-slate-300 dark:hover:bg-white/10'}`}
               >
                 <Zap size={16} /> Electricity
               </button>
            </div>

            {rechargeType === 'Mobile' ? (
               <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                  <div className="glass-panel p-4 outline outline-2 outline-transparent focus-within:outline-blue-500 rounded-2xl transition-all">
                      <label className="text-[10px] font-bold text-slate-500 dark:text-white/50 uppercase tracking-widest pl-2">Mobile Number</label>
                      <input type="tel" value={mobileNumber} onChange={e => setMobileNumber(e.target.value)} className="w-full bg-transparent text-2xl font-black tracking-widest text-slate-800 dark:text-white px-2 py-2 outline-none" placeholder="00000 00000" />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                      {(['Jio', 'Airtel', 'BSNL'] as const).map(sim => (
                         <button 
                           key={sim}
                           onClick={() => { setSelectedSim(sim); setSelectedPlan(null); }}
                           className={`py-3 px-2 rounded-xl text-sm font-bold transition-all border ${selectedSim === sim ? 'bg-blue-50 dark:bg-blue-500/20 border-blue-500 text-blue-600 dark:text-blue-400 shadow-sm' : 'bg-transparent border-slate-200 dark:border-white/10 text-slate-500 dark:text-white/50'}`}
                         >
                           {sim}
                         </button>
                      ))}
                  </div>

                  <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-500 dark:text-white/60 uppercase tracking-wider mb-2">Recommended Plans</p>
                      <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
                          {RECHARGE_PLANS[selectedSim].map((plan) => (
                              <button 
                                key={plan}
                                onClick={() => setSelectedPlan(plan)}
                                className={`p-4 rounded-xl text-left border transition-all ${selectedPlan === plan ? 'bg-blue-500 border-blue-400 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)] scale-[1.02]' : 'glass-panel border-slate-200 dark:border-white/10 text-slate-800 dark:text-white hover:border-blue-300 dark:hover:border-blue-500/50'}`}
                              >
                                 <span className="text-xs opacity-80 block mb-1">Validity: 28 Days</span>
                                 <span className="text-xl font-black">₹{plan}</span>
                                 <span className="text-[10px] block mt-1 opacity-80 uppercase tracking-widest">1.5GB/Day</span>
                              </button>
                          ))}
                      </div>
                  </div>

                  {selectedPlan && (
                      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-2">
                          <button 
                            disabled={loading || mobileNumber.length < 10}
                            onClick={() => handlePayment(selectedPlan, { sim: selectedSim, mobileNumber })}
                            className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold tracking-widest shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:scale-[1.02] active:scale-95 transition-all text-sm flex justify-between items-center px-6 disabled:opacity-50 disabled:active:scale-100 disabled:hover:scale-100"
                          >
                             <span>{loading ? 'PROCESSING...' : `PAY FOR ${selectedSim}`}</span>
                             <span className="text-lg font-black">₹{selectedPlan}</span>
                          </button>
                      </motion.div>
                  )}
               </motion.div>
            ) : (
               <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                  <div className="glass-panel p-5 outline outline-2 outline-transparent focus-within:outline-yellow-500 rounded-2xl transition-all space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 dark:text-white/50 uppercase tracking-widest pl-1">Consumer ID / Bill Number</label>
                      <input type="text" value={consumerId} onChange={e => setConsumerId(e.target.value)} className="w-full bg-transparent text-xl font-bold tracking-wider text-slate-800 dark:text-white py-2 outline-none" placeholder="Enter ID" />
                  </div>
                  
                  <div className="glass-panel p-5 outline outline-2 outline-transparent focus-within:outline-yellow-500 rounded-2xl transition-all space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 dark:text-white/50 uppercase tracking-widest pl-1">Bill Amount (₹)</label>
                      <input type="number" onChange={(e) => setSelectedPlan(Number(e.target.value) || null)} className="w-full bg-transparent text-3xl font-black tracking-wider text-yellow-600 dark:text-yellow-400 py-2 outline-none" placeholder="0.00" />
                  </div>

                  {selectedPlan && selectedPlan > 0 ? (
                      <button 
                        disabled={loading || consumerId.length < 3}
                        onClick={() => handlePayment(selectedPlan, { consumerId })}
                         className="w-full py-4 mt-4 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 text-slate-900 font-bold tracking-widest shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:scale-[1.02] active:scale-95 transition-all text-sm flex justify-between items-center px-6 disabled:opacity-50 disabled:active:scale-100 disabled:hover:scale-100"
                      >
                         <span>{loading ? 'PROCESSING...' : 'PAY ELECTRIC BILL'}</span>
                         <span className="text-lg font-black shrink-0">₹{selectedPlan}</span>
                      </button>
                  ) : null}
               </motion.div>
            )}
          </div>
        );
      case 'Photo':
        const photoTotalMultiplier = photoDelivery === 'Home Delivery' ? 50 : 0;
        let photoPrice = 0;
        if(photoQuantity === 6) photoPrice = 30;
        else if (photoQuantity === 30) photoPrice = 120;
        else if (photoQuantity === 60) photoPrice = 200;
        else if (photoQuantity === 90) photoPrice = 280;
        const finalPhotoPrice = photoPrice + photoTotalMultiplier;

        return (
           <form className="space-y-5 pb-6">
            <label className="relative group cursor-pointer block border-2 border-dashed border-purple-300 dark:border-purple-500/50 rounded-2xl h-44 hover:border-purple-500 transition-colors bg-white/50 dark:bg-purple-900/20 backdrop-blur-sm overflow-hidden">
               <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
               <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all opacity-50 pointer-events-none" />
               
               {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="absolute inset-0 bg-purple-500/10 flex flex-col items-center justify-center z-20">
                     <p className="font-bold text-purple-600 dark:text-purple-400 z-10 mb-2">Uploading... {Math.round(uploadProgress)}%</p>
                     <div className="w-1/2 h-2 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500 transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                     </div>
                  </div>
               )}

               {uploadedFileUrl ? (
                   <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                     <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-500/20 flex items-center justify-center mb-3">
                       <CheckCircle className="text-green-600 dark:text-green-400" size={32} />
                     </div>
                     <p className="text-sm font-bold text-slate-800 dark:text-white">Photo Ready!</p>
                   </div>
               ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
                     <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-500/30 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:-translate-y-1 transition-transform animate-[pulse_3s_ease-in-out_infinite]">
                        <Upload className="text-purple-600 dark:text-purple-400" size={30} />
                     </div>
                     <p className="text-sm font-bold text-slate-800 dark:text-white">Upload Your Photo</p>
                     <p className="text-xs text-slate-500 dark:text-white/50 mt-1">High quality preview</p>
                  </div>
               )}
            </label>

            <div className="glass-panel p-5 rounded-2xl space-y-5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-md">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-white/60 uppercase tracking-wider">Photo Quantity</label>
                  <select 
                    value={photoQuantity}
                    onChange={e => setPhotoQuantity(Number(e.target.value))}
                    className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-slate-800 dark:text-white text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-purple-500 transition-colors"
                  >
                    <option value={6}>6 Photos - ₹30</option>
                    <option value={30}>30 Photos - ₹120</option>
                    <option value={60}>60 Photos - ₹200</option>
                    <option value={90}>90 Photos - ₹280</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-white/60 uppercase tracking-wider">Delivery Method</label>
                  <div className="flex bg-slate-100 dark:bg-[#0f0f1e] rounded-xl p-1 border border-slate-300 dark:border-white/10">
                     <button 
                        type="button" 
                        onClick={() => setPhotoDelivery('Store Pickup')}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${photoDelivery === 'Store Pickup' ? 'bg-purple-500 text-white shadow-md' : 'text-slate-500 dark:text-white/50'}`}
                     >Store Pickup</button>
                     <button 
                        type="button" 
                        onClick={() => setPhotoDelivery('Home Delivery')}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${photoDelivery === 'Home Delivery' ? 'bg-purple-500 text-white shadow-md' : 'text-slate-500 dark:text-white/50'}`}
                     >Home Delivery (+₹50)</button>
                  </div>
                </div>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-purple-200 dark:border-purple-500/30 bg-purple-50/50 dark:bg-purple-900/10">
               <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-3">Order Summary</h3>
               <div className="flex justify-between text-sm text-slate-600 dark:text-white/70 mb-2">
                  <span>Photo Print ({photoQuantity})</span>
                  <span>₹{photoPrice}</span>
               </div>
               <div className="flex justify-between text-sm text-slate-600 dark:text-white/70 mb-2">
                  <span>{photoDelivery}</span>
                  <span>₹{photoTotalMultiplier}</span>
               </div>
               <div className="border-t border-slate-200 dark:border-white/10 my-3 pt-3 flex justify-between items-center">
                  <span className="font-bold text-slate-800 dark:text-white">Total Amount</span>
                  <span className="text-xl font-black text-purple-600 dark:text-purple-400">₹{finalPhotoPrice}</span>
               </div>
               <button 
                 type="button" 
                 disabled={loading || !uploadedFileUrl || (uploadProgress > 0 && uploadProgress < 100)}
                 onClick={() => handlePayment(finalPhotoPrice, { quantity: photoQuantity, delivery: photoDelivery, photoUrl: uploadedFileUrl })}
                 className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold tracking-widest hover:scale-[1.02] active:scale-95 transition-all text-sm shadow-[0_0_20px_rgba(168,85,247,0.4)] disabled:opacity-50 disabled:active:scale-100 disabled:hover:scale-100"
               >
                  {loading ? 'PROCESSING...' : `PAY ₹${finalPhotoPrice} NOW`}
               </button>
            </div>
          </form>
        );
      case 'Projects':
        const copyValues = Object.values(subjectCopies) as number[];
        const totalCopies: number = copyValues.reduce((a, b) => a + b, 0);
        const copyPrice = projectDelivery === 'Store Pickup' ? 15 : 20;
        const projectTotal = totalCopies * copyPrice;

        return (
          <form className="space-y-6 pb-6">
             <div className="glass-panel p-4 rounded-xl text-sm text-red-600 dark:text-red-300 border border-red-200 dark:border-red-500/30 flex gap-3 items-center bg-red-50/80 dark:bg-red-500/10 shadow-sm dark:shadow-[0_0_15px_rgba(239,68,68,0.1)]">
                 <GraduationCap size={24} className="shrink-0 text-red-500" />
                 <div>
                    <h3 className="font-bold">Premium Project Maker</h3>
                    <p className="text-xs text-red-500/80 dark:text-red-300/80">Design standard school front-pages instantly.</p>
                 </div>
             </div>
             
             {/* Student Details */}
             <div className="glass-panel p-5 rounded-2xl space-y-4 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-md">
                 <h4 className="font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-white/10 pb-2 mb-2 flex items-center gap-2">
                     <User size={16} className="text-blue-500" /> Student Information
                 </h4>
                 <div className="space-y-3">
                     <input type="text" placeholder="School Name" className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-red-500 text-slate-800 dark:text-white transition-colors" value={projectData.schoolName} onChange={e => setProjectData({...projectData, schoolName: e.target.value})} />
                     
                     {/* School Logo Upload */}
                     <div className="flex items-center gap-4 bg-slate-50 dark:bg-[#0f0f1e]/50 p-3 rounded-xl border border-slate-200 dark:border-white/5">
                        <div className="relative w-16 h-16 rounded-full overflow-hidden bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 shrink-0 flex items-center justify-center group cursor-pointer">
                            {projectLogoUrl ? (
                                <img src={projectLogoUrl} alt="School Logo" className="w-full h-full object-cover" />
                            ) : (
                                <ImageIcon size={20} className="text-slate-400 opacity-50" />
                            )}
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                               <Upload size={16} className="text-white" />
                            </div>
                            <input type="file" accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleProjectLogoUpload} />
                        </div>
                        <div className="flex-1">
                           <h5 className="text-sm font-bold text-slate-700 dark:text-white/80 shrink-0">School Logo Upload</h5>
                           <p className="text-[10px] text-slate-500">Tap circle to upload • Fits best circularly</p>
                        </div>
                     </div>

                     <input type="text" placeholder="Student Name" className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-red-500 text-slate-800 dark:text-white transition-colors" value={projectData.studentName} onChange={e => setProjectData({...projectData, studentName: e.target.value})} />
                     
                     <div className="grid grid-cols-2 gap-3">
                         <input type="text" placeholder="Class" className="bg-slate-100 dark:bg-[#0f0f1e] text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-red-500 text-slate-800 dark:text-white transition-colors" value={projectData.className} onChange={e => setProjectData({...projectData, className: e.target.value})} />
                         <input type="text" placeholder="Section" className="bg-slate-100 dark:bg-[#0f0f1e] text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-red-500 text-slate-800 dark:text-white transition-colors" value={projectData.section} onChange={e => setProjectData({...projectData, section: e.target.value})} />
                     </div>
                     <div className="grid grid-cols-2 gap-3">
                         <input type="text" placeholder="Roll No" className="bg-slate-100 dark:bg-[#0f0f1e] text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-red-500 text-slate-800 dark:text-white transition-colors" value={projectData.rollNo} onChange={e => setProjectData({...projectData, rollNo: e.target.value})} />
                         <input type="text" placeholder="Year / Session" className="bg-slate-100 dark:bg-[#0f0f1e] text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-red-500 text-slate-800 dark:text-white transition-colors" value={projectData.year} onChange={e => setProjectData({...projectData, year: e.target.value})} />
                     </div>
                     <input type="text" placeholder="Registration Number" className="w-full bg-slate-100 dark:bg-[#0f0f1e] text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-red-500 text-slate-800 dark:text-white transition-colors" value={projectData.regNo} onChange={e => setProjectData({...projectData, regNo: e.target.value})} />
                 </div>
             </div>

             {/* Subject Copies */}
             <div className="glass-panel p-5 rounded-2xl space-y-4 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-md">
                 <h4 className="font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-white/10 pb-2 flex items-center gap-2">
                     <FileText size={16} className="text-yellow-500" /> Subject Requirements
                 </h4>
                 <div className="space-y-3">
                     {[
                         { id: 'Bengali', label: 'Bengali' },
                         { id: 'English', label: 'English' },
                         { id: 'History', label: 'History' },
                         { id: 'Geography', label: 'Geography' },
                         { id: 'PhysicalScience', label: 'Physical Science' },
                         { id: 'LifeScience', label: 'Life Science' }
                     ].map(subj => (
                        <div key={subj.id} className="flex items-center justify-between bg-slate-50 dark:bg-[#0f0f1e] p-3 rounded-xl border border-slate-200 dark:border-white/5 shadow-sm transition-colors">
                            <span className="text-sm font-bold text-slate-700 dark:text-white/80">{subj.label}</span>
                            <div className="flex items-center gap-3">
                                <button type="button" onClick={() => handleSubjectChange(subj.id as any, -1)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-white dark:bg-white/10 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/20 border border-slate-200 dark:border-transparent transition-colors disabled:opacity-50" disabled={subjectCopies[subj.id as keyof typeof subjectCopies] === 0}>
                                    <Minus size={16} />
                                </button>
                                <span className="w-4 text-center font-black text-slate-800 dark:text-white">{subjectCopies[subj.id as keyof typeof subjectCopies]}</span>
                                <button type="button" onClick={() => handleSubjectChange(subj.id as any, 1)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-white dark:bg-white/10 text-green-500 hover:bg-green-50 dark:hover:bg-green-500/20 border border-slate-200 dark:border-transparent transition-colors">
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>
                     ))}
                 </div>
             </div>

             {/* Template Gallery */}
             <div className="glass-panel p-5 rounded-2xl space-y-4 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-md">
                 <h4 className="font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-white/10 pb-2 flex items-center justify-between">
                     <span className="flex items-center gap-2"><ImageIcon size={16} className="text-purple-500" /> Select Template</span>
                     <span className="text-[10px] text-slate-500 bg-slate-100 dark:bg-white/5 px-2 py-1 rounded-md">Tap to preview</span>
                 </h4>
                 <div className="grid grid-cols-2 gap-3 overflow-y-auto pr-1 pb-2">
                     {[1,2,3,4,5,6,7,8,9,10,11,12].map(num => {
                         const imageUrl = uploadedTemplates[num] || `https://picsum.photos/seed/school${num}/400/560`;
                         return (
                         <div key={num} className="relative group">
                             <button 
                                 type="button" 
                                 onClick={() => {
                                     setProjectTemplate(num);
                                     setPreviewTemplateUrl(imageUrl);
                                 }}
                                 className={`w-full relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all ${projectTemplate === num ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)] scale-105 z-10' : 'border-slate-200 dark:border-white/10 hover:border-red-300 dark:hover:border-red-500/50 hover:scale-[1.02]'}`}
                             >
                                 {/* Image */}
                                 <img src={imageUrl} alt={`Template ${num}`} className="absolute inset-0 w-full h-full object-cover bg-slate-200 dark:bg-[#0f0f1e] transition-opacity duration-300"
                                      onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling!.classList.remove('hidden'); }} />
                                 <div className="hidden absolute inset-0 flex flex-col items-center justify-center bg-slate-100 dark:bg-[#0f0f1e]">
                                     <ImageIcon size={24} className="text-slate-400 mb-2 opacity-50" />
                                     <span className="text-xs font-bold text-slate-500 dark:text-white/50">Temp {num}</span>
                                 </div>

                                 {projectTemplate === num && (
                                     <div className="absolute inset-0 bg-red-500/20 flex items-center justify-center pointer-events-none">
                                         <div className="bg-red-500 text-white rounded-full p-2 animate-[pop_0.2s_ease-out] shadow-md">
                                             <CheckCircle size={24} />
                                         </div>
                                     </div>
                                 )}
                             </button>

                             {/* Upload Button */}
                             <label className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white cursor-pointer hover:bg-black/80 hover:scale-110 transition-all z-20 shadow-lg">
                                 <Upload size={14} />
                                 <input type="file" accept="image/*" className="hidden" onChange={(e) => handleTemplateUpload(num, e)} />
                             </label>
                         </div>
                     )})}
                 </div>
             </div>

             {/* Order Summary & Delivery */}
             <div className="glass-panel p-5 rounded-2xl border border-red-200 dark:border-red-500/30 bg-red-50/50 dark:bg-red-900/10 shadow-sm dark:shadow-md">
                 <div className="flex bg-white dark:bg-[#0f0f1e] rounded-xl p-1 border border-slate-200 dark:border-white/10 mb-5">
                     <button type="button" onClick={() => setProjectDelivery('Store Pickup')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${projectDelivery === 'Store Pickup' ? 'bg-red-500 text-white shadow-md' : 'text-slate-500 dark:text-white/50 hover:bg-slate-100 dark:hover:bg-white/5'}`}>Store Pickup (₹15)</button>
                     <button type="button" onClick={() => setProjectDelivery('Home Delivery')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${projectDelivery === 'Home Delivery' ? 'bg-red-500 text-white shadow-md' : 'text-slate-500 dark:text-white/50 hover:bg-slate-100 dark:hover:bg-white/5'}`}>Home Delivery (₹20)</button>
                 </div>

                 <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-3">Order Summary</h3>
                 <div className="flex justify-between text-sm text-slate-600 dark:text-white/70 mb-2">
                    <span>Total Project Copies</span>
                    <span>{totalCopies}</span>
                 </div>
                 <div className="flex justify-between text-sm text-slate-600 dark:text-white/70 mb-2">
                    <span>Delivery Mode</span>
                    <span>{projectDelivery}</span>
                 </div>
                 <div className="border-t border-slate-200 dark:border-red-500/20 my-3 pt-3 flex justify-between items-center">
                    <span className="font-bold text-slate-800 dark:text-white">Total Amount</span>
                    <span className="text-2xl font-black text-red-600 dark:text-red-400">₹{projectTotal}</span>
                 </div>

                 <button type="button" onClick={() => handlePayment(projectTotal, { projectData, subjectCopies, projectTemplate, projectDelivery, uploadedTemplates })} disabled={loading || totalCopies === 0 || !projectTemplate} className="w-full py-4 mt-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold tracking-widest text-sm shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100 disabled:hover:scale-100 relative overflow-hidden group">
                     {loading ? (
                         <span className="relative z-10 text-white">PROCESSING...</span>
                     ) : totalCopies > 0 && projectTemplate ? (
                        <>
                           <div className="absolute inset-0 bg-white/20 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 skew-x-12" />
                           <span className="relative z-10 text-white">PAY ₹{projectTotal} NOW</span>
                        </>
                     ) : (
                         <span className="text-white/70">SELECT REQUIREMENTS</span>
                     )}
                 </button>
             </div>
          </form>
        );
      case 'Flight':
        return (
          <form className="space-y-3">
             <div className="flex items-center gap-2 mb-2">
                 <div className="flex-1 space-y-1">
                     <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-white/50 ml-1 tracking-widest">From</label>
                     <input type="text" className="w-full bg-white dark:bg-[#0f0f1e] text-xl font-black text-slate-800 dark:text-white px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 shadow-sm dark:shadow-none focus:border-sky-500 outline-none text-center uppercase" placeholder="CCU" />
                 </div>
                 <div className="w-8 flex justify-center text-sky-500 dark:text-blue-400 mt-4 text-2xl font-bold">✈️</div>
                 <div className="flex-1 space-y-1">
                     <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-white/50 ml-1 tracking-widest">To</label>
                     <input type="text" className="w-full bg-white dark:bg-[#0f0f1e] text-xl font-black text-slate-800 dark:text-white px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 shadow-sm dark:shadow-none focus:border-sky-500 outline-none text-center uppercase" placeholder="DEL" />
                 </div>
             </div>
             <input type="date" className="w-full bg-white dark:bg-[#0f0f1e] text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 text-slate-500 dark:text-white/80 outline-none focus:border-sky-500 shadow-sm dark:shadow-none" />
             <input type="text" className="w-full bg-white dark:bg-[#0f0f1e] text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-sky-500 shadow-sm dark:shadow-none text-slate-800 dark:text-white" placeholder="Passenger Name" />
             <input type="tel" className="w-full bg-white dark:bg-[#0f0f1e] text-sm px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 outline-none focus:border-sky-500 shadow-sm dark:shadow-none text-slate-800 dark:text-white" placeholder="Phone Number" />
             <button type="button" className="w-full py-4 mt-4 rounded-xl bg-sky-500 text-white font-bold tracking-widest text-sm shadow-[0_0_15px_rgba(14,165,233,0.4)] hover:scale-105 active:scale-95 transition-transform">SEARCH FLIGHTS</button>
          </form>
        );
      case 'Gas':
        return (
          <div className="text-center py-10 space-y-8 flex flex-col items-center">
              <div className="relative w-48 h-48 flex items-center justify-center">
                  {/* Fire Glow Effect */}
                  <div className="absolute inset-0 bg-orange-500/20 dark:bg-orange-600/30 blur-[40px] rounded-full animate-[pulse_2s_ease-in-out_infinite]" />
                  {/* Heat Waves */}
                  <div className="absolute inset-0 rounded-full border-2 border-orange-400/20 animate-[ping_3s_linear_infinite]" />
                  <div className="absolute inset-4 rounded-full border-2 border-red-500/20 animate-[ping_2s_linear_infinite]" />
                  
                  <div className="w-32 h-32 rounded-full mx-auto flex items-center justify-center relative shadow-[0_0_30px_rgba(249,115,22,0.6)] bg-gradient-to-b from-yellow-400/20 to-red-600/20 backdrop-blur-sm border border-orange-500/50">
                      <Flame size={64} className="text-orange-500 dark:text-yellow-400 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)] animate-[pulse_1s_ease-in-out_infinite]" strokeWidth={1.5} />
                  </div>
              </div>

              <div className="glass-panel p-6 rounded-3xl w-full border border-orange-500/20 bg-orange-50/50 dark:bg-orange-900/10 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                  
                  <h3 className="font-display font-black text-2xl text-slate-800 dark:text-white mb-2 relative z-10">Gas Booking</h3>
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-100 dark:bg-green-500/20 border border-green-500/30 text-green-700 dark:text-green-400 font-bold text-xs uppercase tracking-widest mb-4 relative z-10 shadow-sm dark:shadow-none">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Available Now
                  </div>
                  
                  <p className="text-slate-600 dark:text-white/70 text-sm leading-relaxed relative z-10">Gas booking and delivery is active. Book your cylinder today for home delivery within 24 hours.</p>
              </div>

              <button disabled={loading} onClick={() => handlePayment(1050, { service: 'Gas' })} className="w-[90%] py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 bg-[length:200%_auto] text-white font-black uppercase tracking-widest text-sm shadow-[0_10px_30px_rgba(249,115,22,0.4)] transition-all hover:scale-[1.02] active:scale-95 animate-[gradient-shift_3s_linear_infinite] disabled:opacity-50 disabled:animate-none">
                  {loading ? 'PROCESSING...' : 'BOOK CYLINDER (₹1050)'}
              </button>
          </div>
        );
      case 'Bank':
        return (
          <div className="space-y-4">
             <div className="bg-orange-50 dark:bg-orange-500/20 border border-orange-200 dark:border-orange-500/50 p-4 rounded-xl flex items-start gap-4 shadow-sm dark:shadow-md transition-all hover:bg-orange-100 dark:hover:bg-orange-500/30">
                 <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                     <span className="text-orange-600 font-black text-xl">BOI</span>
                 </div>
                 <div>
                     <h3 className="font-bold text-orange-600 dark:text-orange-400">Bank of India Kiosk</h3>
                     <p className="text-xs text-slate-700 dark:text-white/80 mt-1 leading-relaxed">Open an account instantly with your Aadhar card and fingerprint scanner.</p>
                 </div>
             </div>
             <p className="text-sm font-medium border-l-4 border-blue-500 pl-3 py-1 text-slate-700 dark:text-white bg-blue-50/50 dark:bg-blue-900/10 rounded-r-lg">Walk-in available during store hours. No appointment needed.</p>
          </div>
        );
      default:
        return (
          <div className="flex flex-col flex-1 items-center justify-center text-center opacity-50 p-6 text-slate-800 dark:text-white">
             <HelpCircle size={48} className="mb-4" />
             <p>This service is being updated. Please visit the store for more information.</p>
          </div>
        );
    }
  };

  return (
    <div className="h-full w-full flex flex-col relative pb-24 text-slate-800 dark:text-white overflow-hidden bg-slate-50 dark:bg-[#050505] transition-colors duration-500">
      
      {/* Premium Header */}
      <header className="relative z-20 px-5 py-4 w-full">
         <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between glass-panel px-3 py-3 rounded-2xl border border-white/60 dark:border-white/10 shadow-[0_8px_32px_rgba(0,255,255,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative overflow-hidden bg-gradient-to-br from-white/95 to-white/60 dark:from-[#0a1128]/90 dark:to-[#050505]/60"
         >
            {/* Soft background glow (Cyan/Yellow/Blue) */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-yellow-300/5 to-blue-400/10 dark:from-cyan-500/10 dark:via-yellow-500/5 dark:to-blue-500/10 animate-[shimmer_4s_infinite_linear]" />
            
            <button 
                onClick={() => navigateTo('Dashboard')} 
                className="relative z-10 w-10 h-10 flex items-center justify-center rounded-xl bg-white/70 dark:bg-white/5 border border-white/80 dark:border-white/10 text-slate-700 dark:text-cyan-100 hover:bg-white dark:hover:bg-cyan-900/30 transition-all shadow-sm group hover:scale-105 active:scale-95"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            
            <div className="flex flex-col items-center justify-center relative z-10">
               <span className="font-display font-black text-[17px] tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-cyan-300 dark:to-blue-300 flex items-center gap-2 drop-shadow-sm">
                 {serviceId === 'Photo' && <ImageIcon size={18} className="text-cyan-500" />}
                 {serviceId === 'Xerox' && <FileText size={18} className="text-blue-500" />}
                 {serviceId === 'Adhar' && <User size={18} className="text-yellow-500" />}
                 {serviceId === 'Projects' && <GraduationCap size={18} className="text-cyan-500" />}
                 {serviceId === 'Recharge' && <Zap size={18} className="text-yellow-400" />}
                 {!['Photo', 'Xerox', 'Adhar', 'Projects', 'Recharge'].includes(serviceId) && <Star size={18} className="text-cyan-400" />}
                 {serviceId.toUpperCase()}
               </span>
               {/* Animated Glowing Underline */}
               <div className="relative h-[2px] w-16 mt-1 overflow-hidden rounded-full">
                  <div className="absolute inset-0 bg-slate-200 dark:bg-white/10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-yellow-400 to-blue-400 animate-[shimmer_2s_infinite_linear]" />
               </div>
            </div>
            
            <div className="w-10"></div>
         </motion.div>
      </header>

      <div className="flex-1 overflow-y-auto px-5 pb-5 custom-scroll z-10 relative">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              {renderContent()}
          </motion.div>
      </div>

      {/* Image Preview Modal */}
      <AnimatePresence>
        {previewTemplateUrl && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewTemplateUrl(null)}
            className="absolute inset-0 z-[100] bg-slate-900/90 dark:bg-black/90 p-4 flex flex-col pt-safe backdrop-blur-md"
          >
             <button type="button" onClick={() => setPreviewTemplateUrl(null)} className="self-end p-3 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full mb-4 mt-2 transition-colors">
                <ChevronLeft size={24} className="rotate-180" />
             </button>
             <motion.img 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                src={previewTemplateUrl}
                alt="Template Preview"
                className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl"
             />
             <p className="text-center text-white/50 text-sm mt-4 tracking-widest uppercase">Tap anywhere to close</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 dark:bg-[#050505]/90 backdrop-blur-md"
          >
            <div className="glass-panel p-8 rounded-3xl flex flex-col items-center shadow-[0_0_30px_rgba(34,197,94,0.3)] text-center max-w-sm w-full mx-4 border border-green-500/50">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 10, stiffness: 100 }}
              >
                <CheckCircle className="w-20 h-20 text-green-500 mb-6 drop-shadow-[0_0_15px_rgba(34,197,94,0.6)]" />
              </motion.div>
              <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2">Success!</h2>
              <p className="text-slate-600 dark:text-white/80 text-sm mb-6 leading-relaxed">Payment of <span className="font-bold text-green-600 dark:text-green-400">₹{orderTotal}</span> successful. Your request is being processed.</p>
              <div className="w-full flex items-center justify-center p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                <p className="font-mono text-sm tracking-widest text-slate-600 dark:text-white/60 uppercase">Txn ID: BDS{Math.floor(Math.random() * 900000) + 100000}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
