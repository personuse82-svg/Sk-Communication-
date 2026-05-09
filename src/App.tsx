import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import IntroScreen from './screens/IntroScreen';
import DashboardScreen from './screens/DashboardScreen';
import ShoppingScreen from './screens/ShoppingScreen';
import WaterJarScreen from './screens/WaterJarScreen';
import FundingScreen from './screens/FundingScreen';
import ServiceScreen from './screens/ServiceScreen';
import BottomNav from './components/BottomNav';
import LoginScreen from './screens/LoginScreen';

import ProfileScreen from './screens/ProfileScreen';
import AdminScreen from './screens/AdminScreen';

export type Screen = 'Intro' | 'Dashboard' | 'Shopping' | 'WaterJar' | 'Funding' | 'Service' | 'Login' | 'Cart' | 'Profile' | 'Admin';

export type ScreenProps = {
  navigateTo: (s: Screen, sid?: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('Intro');
  const [activeService, setActiveService] = useState<string | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentScreen === 'Intro') {
        setCurrentScreen('Dashboard');
      }
    }, 6000);
    return () => clearTimeout(timer);
  }, [currentScreen]);

  const navigateTo = (screen: Screen, serviceId?: string) => {
    setCurrentScreen(screen);
    if (serviceId) {
      setActiveService(serviceId);
    }
  };

  const screenProps: ScreenProps = { navigateTo, theme, toggleTheme };

  return (
    <div className="w-full h-[100dvh] bg-slate-50 dark:bg-[#050505] text-slate-900 dark:text-white overflow-hidden relative font-sans transition-colors duration-500">
      <AnimatePresence mode="wait">
        {currentScreen === 'Intro' && <IntroScreen key="intro" onComplete={() => navigateTo('Dashboard')} />}
        
        {currentScreen === 'Dashboard' && <DashboardScreen key="dashboard" {...screenProps} />}
        
        {currentScreen === 'Shopping' && <ShoppingScreen key="shopping" {...screenProps} />}
        
        {currentScreen === 'WaterJar' && <WaterJarScreen key="waterjar" {...screenProps} />}
        
        {currentScreen === 'Funding' && <FundingScreen key="funding" {...screenProps} />}
        
        {currentScreen === 'Service' && activeService && (
          <ServiceScreen key={`service-${activeService}`} serviceId={activeService} {...screenProps} />
        )}

        {currentScreen === 'Login' && <LoginScreen key="login" {...screenProps} />}

        {currentScreen === 'Profile' && <ProfileScreen key="profile" {...screenProps} />}

        {currentScreen === 'Admin' && <AdminScreen key="admin" {...screenProps} />}

      </AnimatePresence>

      {/* Bottom Nav appears only if not Intro */}
      {currentScreen !== 'Intro' && currentScreen !== 'Login' && (
        <BottomNav currentScreen={currentScreen} navigateTo={navigateTo} />
      )}
    </div>
  );
}
