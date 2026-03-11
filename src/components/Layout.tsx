import { ReactNode } from 'react';
import { Home, Book, Calendar, User as UserIcon, LogOut } from 'lucide-react';
import { motion } from 'motion/react';
import type { User } from '../types';

interface LayoutProps {
  user: User;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  children: ReactNode;
}

export default function Layout({ user, onLogout, activeTab, setActiveTab, children }: LayoutProps) {
  const navItems = [
    { id: 'dashboard', label: 'Asosiy', icon: Home },
    { id: 'diary', label: 'Kundalik', icon: Book },
    { id: 'schedule', label: 'Jadval', icon: Calendar },
    { id: 'profile', label: 'Profil', icon: UserIcon },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row relative">
      {/* Desktop Sidebar - Floating Glassmorphism */}
      <aside className="hidden md:flex w-72 flex-col fixed h-[calc(100vh-2rem)] top-4 left-4 z-20 glass-panel rounded-3xl overflow-hidden">
        <div className="p-8 border-b border-slate-200/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Book className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-slate-800 font-display tracking-tight">Kundalik</h1>
              <p className="text-sm text-slate-500 font-medium">{user.grade} sinf</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto hide-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all relative overflow-hidden group ${
                  isActive 
                    ? 'text-indigo-700 font-bold' 
                    : 'text-slate-600 hover:bg-slate-100/50 font-semibold'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-indigo-50/80 border border-indigo-100/50 rounded-2xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className={`w-5 h-5 relative z-10 transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-slate-200/50">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-5 py-4 text-slate-600 hover:text-red-600 hover:bg-red-50/50 rounded-2xl transition-all font-bold group"
          >
            <LogOut className="w-5 h-5 text-slate-400 group-hover:text-red-500 transition-colors" />
            Chiqish
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-[19rem] p-4 md:p-8 pb-32 md:pb-8 min-h-screen">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav - Floating Pill */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-30 flex justify-center pointer-events-none">
        <nav className="glass-panel rounded-full px-2 py-2 flex justify-between items-center gap-1 shadow-2xl shadow-slate-900/10 pointer-events-auto w-full max-w-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center w-16 h-14 rounded-full transition-all ${
                  isActive ? 'text-indigo-600' : 'text-slate-400'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="activeMobileTab"
                    className="absolute inset-0 bg-indigo-50 rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className="w-5 h-5 relative z-10 mb-1" />
                <span className="text-[10px] font-bold relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
