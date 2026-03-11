import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, User, Lock, GraduationCap, ArrowRight, Sparkles } from 'lucide-react';
import { storage } from '../lib/storage';
import type { User as UserType } from '../types';

interface AuthProps {
  onLogin: (user: UserType) => void;
}

export default function Auth({ onLogin }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  
  // Form states
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [grade, setGrade] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (isLogin) {
      const user = storage.login(username, password);
      if (user) {
        onLogin(user);
      } else {
        setError('Login yoki parol noto\'g\'ri');
      }
    } else {
      if (!name || !username || !grade || !password) {
        setError('Barcha maydonlarni to\'ldiring');
        return;
      }
      const user = storage.register(name, username, grade, password);
      if (user) {
        onLogin(user);
      } else {
        setError('Bu login band, boshqasini tanlang');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-400/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-400/20 blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-5xl flex rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden bg-white/60 backdrop-blur-2xl border border-white/60"
      >
        {/* Left Branding Panel (Hidden on Mobile) */}
        <div className="hidden lg:flex lg:w-1/2 relative p-12 flex-col justify-between overflow-hidden bg-indigo-600">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 to-transparent" />
          
          <div className="relative z-10">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/30 mb-6 shadow-lg">
              <BookOpen className="text-white w-8 h-8" />
            </div>
            <h1 className="text-4xl font-bold text-white font-display leading-tight">
              Ta'limning <br/>
              <span className="text-indigo-200">yangi bosqichi</span>
            </h1>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 text-indigo-100 mb-4">
              <Sparkles className="w-5 h-5 text-indigo-300" />
              <p className="font-medium">Zamonaviy elektron kundalik</p>
            </div>
            <p className="text-indigo-200/80 text-sm leading-relaxed max-w-md">
              Barcha darslar, vazifalar va baholar endi bitta joyda. O'zlashtirishingizni kuzatib boring va doim oldinda bo'ling.
            </p>
          </div>
        </div>
        
        {/* Right Form Panel */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12">
          <div className="max-w-md mx-auto">
            <div className="lg:hidden w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-200">
              <BookOpen className="text-white w-7 h-7" />
            </div>
            
            <h2 className="text-3xl font-bold text-slate-800 font-display mb-2">
              {isLogin ? 'Xush kelibsiz!' : 'Ro\'yxatdan o\'tish'}
            </h2>
            <p className="text-slate-500 mb-8 font-medium">
              {isLogin ? 'Tizimga kirish uchun ma\'lumotlaringizni kiriting.' : 'Yangi hisob yaratish uchun ma\'lumotlarni to\'ldiring.'}
            </p>
            
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm mb-6 border border-red-100 flex items-center gap-3 font-medium"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-red-600" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <AnimatePresence>
                {!isLogin && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-5 overflow-hidden">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Ism Familiya</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input 
                          type="text" value={name} onChange={(e) => setName(e.target.value)}
                          className="w-full pl-12 pr-4 py-3.5 bg-white/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium"
                          placeholder="Ali Valiyev"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Sinf</label>
                      <div className="relative">
                        <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input 
                          type="text" value={grade} onChange={(e) => setGrade(e.target.value)}
                          className="w-full pl-12 pr-4 py-3.5 bg-white/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium"
                          placeholder="10-A"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Login</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-white/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium"
                    placeholder="alivaliyev"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Parol</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-white/50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium"
                    placeholder="••••••••"
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 mt-8 shadow-lg shadow-slate-900/20 hover:shadow-xl hover:shadow-slate-900/30 hover:-translate-y-0.5"
              >
                {isLogin ? 'Tizimga kirish' : 'Ro\'yxatdan o\'tish'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
            
            <div className="mt-8 text-center">
              <p className="text-slate-500 text-sm font-medium">
                {isLogin ? 'Hisobingiz yo\'qmi? ' : 'Allaqachon hisobingiz bormi? '}
                <button 
                  onClick={() => { setIsLogin(!isLogin); setError(''); }}
                  className="text-indigo-600 hover:text-indigo-800 font-bold transition-colors"
                >
                  {isLogin ? 'Ro\'yxatdan o\'ting' : 'Tizimga kiring'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
