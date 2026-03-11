import { motion } from 'motion/react';
import type { User } from '../types';
import { User as UserIcon, GraduationCap, Hash, LogOut } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
}

export default function Profile({ user, onLogout }: ProfileProps) {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <header className="pt-4 md:pt-0">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold font-display text-slate-800 tracking-tight">Profil</h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Shaxsiy ma'lumotlar</p>
        </motion.div>
      </header>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
        className="glass-panel rounded-[2rem] overflow-hidden"
      >
        <div className="h-40 bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 relative">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay" />
          <div className="absolute -bottom-16 left-8 w-32 h-32 bg-white/80 backdrop-blur-xl rounded-3xl p-2 shadow-xl border border-white/50">
            <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-violet-100 rounded-2xl flex items-center justify-center border border-white">
              <UserIcon className="w-12 h-12 text-indigo-600" />
            </div>
          </div>
        </div>
        
        <div className="pt-20 p-8 md:p-10">
          <h2 className="text-3xl font-bold text-slate-800 font-display">{user.name}</h2>
          <p className="text-slate-500 font-bold mt-1 mb-8 text-lg uppercase tracking-wider">O'quvchi</p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-5 p-5 bg-white/50 rounded-2xl border border-white/60 shadow-sm hover:bg-white/80 transition-colors">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                <Hash className="w-6 h-6 text-indigo-500" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-0.5">Login</p>
                <p className="font-bold text-slate-800 text-lg">{user.username}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-5 p-5 bg-white/50 rounded-2xl border border-white/60 shadow-sm hover:bg-white/80 transition-colors">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
                <GraduationCap className="w-6 h-6 text-violet-500" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-0.5">Sinf</p>
                <p className="font-bold text-slate-800 text-lg">{user.grade}</p>
              </div>
            </div>
          </div>
          
          <div className="mt-10 pt-8 border-t border-slate-200/50 md:hidden">
            <button 
              onClick={onLogout}
              className="w-full bg-red-50 text-red-600 font-bold py-4 rounded-2xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <LogOut className="w-5 h-5" />
              Tizimdan chiqish
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
