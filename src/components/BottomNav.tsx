import { Screen } from '../App';
import { Home, ShoppingBag, CreditCard, Droplets, Grid, User } from 'lucide-react';

export default function BottomNav({ currentScreen, navigateTo }: { currentScreen: Screen, navigateTo: (s: Screen) => void }) {
  const navItems = [
    { id: 'Dashboard' as Screen, icon: Home, label: 'Home' },
    { id: 'Shopping' as Screen, icon: ShoppingBag, label: 'Shop' },
    { id: 'WaterJar' as Screen, icon: Droplets, label: 'Water' },
    { id: 'Funding' as Screen, icon: CreditCard, label: 'Save' },
    { id: 'Login' as Screen, icon: User, label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 px-4 pb-6 pt-2 pointer-events-none">
      <div className="glass-panel mx-auto max-w-md rounded-3xl flex justify-between items-center px-6 py-3 pointer-events-auto shadow-[0_8px_30px_rgba(0,0,0,0.1)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-slate-200 dark:border-white/10">
        {navItems.map((item) => {
          const isActive = currentScreen === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className="relative flex flex-col items-center justify-center gap-1 w-12 h-12"
            >
              {isActive && (
                <div className="absolute inset-0 bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-md animate-pulse" />
              )}
              <Icon 
                className={`w-6 h-6 z-10 transition-colors duration-300 ${isActive ? 'text-blue-600 dark:text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)] dark:drop-shadow-[0_0_8px_rgba(0,229,255,0.8)] scale-110' : 'text-slate-400 dark:text-gray-400'}`} 
              />
              {isActive && (
                <span className="absolute -bottom-2 w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 shadow-[0_0_5px_rgba(59,130,246,0.8)]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
