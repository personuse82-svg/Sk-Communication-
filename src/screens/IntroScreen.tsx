import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function IntroScreen({ onComplete }: { onComplete: () => void, key?: string }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(2), 2500);
    const timer2 = setTimeout(() => setStep(3), 5000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 z-50 flex items-center justify-center bg-slate-50 dark:bg-[#050505] overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)", transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      {/* Background Particles/Energy */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-500 rounded-full mix-blend-screen filter blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 text-center px-6 w-full">
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h1 className="text-[clamp(1.5rem,8vw,3.5rem)] font-black tracking-tight text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r from-red-600 via-pink-500 via-purple-500 via-blue-500 to-red-600 uppercase w-full break-normal whitespace-nowrap text-center leading-[1.1] animate-[fast-hue_1s_linear_infinite]">
              SK Communication
              <br />
              <span className="text-[clamp(1.2rem,6vw,2.5rem)] text-slate-800 dark:text-white">& Variety Store</span>
            </h1>
            <div className="mt-8 flex justify-center">
              <div className="w-16 h-1 rounded-full bg-blue-500 shadow-[0_0_15px_#00e5ff] overflow-hidden relative">
                <motion.div 
                  className="absolute inset-y-0 left-0 bg-white shadow-[0_0_10px_white]" 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </div>
            </div>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <h2 className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-600 mb-2 break-words leading-none">
              BAPON
              <span className="block text-2xl sm:text-3xl text-slate-800 dark:text-white mt-1">DIGITAL SEVA</span>
            </h2>
            
            <motion.div 
              className="mt-6 glass-panel py-2 px-6 rounded-full neon-border-blue"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 15 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-yellow-400 font-semibold tracking-widest uppercase text-sm">
                  MAGRAHAT II
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
