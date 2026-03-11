import { motion } from 'motion/react';
import { storage } from '../lib/storage';
import { Calendar, Award, ChevronRight, BookOpen, User as UserIcon, TrendingUp, Sparkles } from 'lucide-react';
import type { User } from '../types';

interface DashboardProps {
  user: User;
  setActiveTab: (tab: string) => void;
}

export default function Dashboard({ user, setActiveTab }: DashboardProps) {
  const schedule = storage.getSchedule(user.id);
  
  const today = new Date();
  let dayIndex = today.getDay() - 1; 
  if (dayIndex < 0 || dayIndex > 4) dayIndex = 0; 
  
  const todaysSchedule = schedule[dayIndex] || { day: 'Bugun', lessons: [] };
  
  const allEntries = storage.getDiaryEntries(user.id);
  const recentGrades = allEntries
    .filter(e => e.grade !== null && e.grade !== undefined)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  const gradedEntries = allEntries.filter(e => e.grade);
  const avgGrade = gradedEntries.length 
    ? (gradedEntries.reduce((acc, curr) => acc + (curr.grade || 0), 0) / gradedEntries.length).toFixed(1)
    : 'N/A';

  return (
    <div className="space-y-8">
      <header className="pt-4 md:pt-0">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold font-display text-slate-800 tracking-tight">
            Salom, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">{user.name}</span> 👋
          </h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Bugungi kuningiz ajoyib o'tishini tilaymiz.</p>
        </motion.div>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Stats Row */}
        <div className="md:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="glass-panel p-6 rounded-3xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingUp className="w-16 h-16 text-indigo-600" />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4 border border-indigo-100">
              <Award className="w-6 h-6 text-indigo-600" />
            </div>
            <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">O'rtacha baho</p>
            <p className="text-3xl font-bold text-slate-800 font-display">{avgGrade}</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="glass-panel p-6 rounded-3xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <BookOpen className="w-16 h-16 text-violet-600" />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-violet-50 flex items-center justify-center mb-4 border border-violet-100">
              <BookOpen className="w-6 h-6 text-violet-600" />
            </div>
            <p className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Bugungi darslar</p>
            <p className="text-3xl font-bold text-slate-800 font-display">{todaysSchedule.lessons.length}</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="glass-panel p-6 rounded-3xl md:col-span-2 bg-gradient-to-br from-indigo-600 to-violet-700 text-white relative overflow-hidden shadow-xl shadow-indigo-500/20"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex items-center gap-2 text-indigo-100 mb-2">
                <Sparkles className="w-5 h-5" />
                <span className="font-bold uppercase tracking-wider text-sm">Kun hikmati</span>
              </div>
              <p className="text-lg md:text-xl font-medium leading-snug">
                "Ilm olishdan to'xtamang, chunki hayot o'rgatishdan to'xtamaydi."
              </p>
            </div>
          </motion.div>
        </div>

        {/* Main Content Columns */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="md:col-span-7 glass-panel rounded-[2rem] overflow-hidden flex flex-col"
        >
          <div className="p-6 md:p-8 border-b border-slate-100/50 flex justify-between items-center bg-white/40">
            <h2 className="text-xl font-bold text-slate-800 font-display flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              Bugungi darslar
            </h2>
            <button onClick={() => setActiveTab('schedule')} className="text-sm text-indigo-600 font-bold flex items-center gap-1 hover:gap-2 transition-all bg-indigo-50 px-4 py-2 rounded-full">
              Barchasi <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 md:p-6 flex-1">
            <div className="space-y-3">
              {todaysSchedule.lessons.map((lesson, idx) => (
                <div key={lesson.id} className="flex items-center p-4 bg-white/60 hover:bg-white rounded-2xl transition-all border border-white/60 hover:shadow-md hover:shadow-slate-200/50 group">
                  <div className="w-14 text-center mr-4">
                    <span className="text-sm font-bold text-slate-700 block">{lesson.time.split(' - ')[0]}</span>
                    <span className="text-xs text-slate-400 block font-bold mt-0.5">{lesson.time.split(' - ')[1]}</span>
                  </div>
                  <div className="w-1.5 h-12 bg-indigo-100 rounded-full mr-5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full bg-indigo-500 rounded-full h-full transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800 text-lg">{lesson.subject}</h3>
                    <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1 font-medium">
                      <UserIcon className="w-3.5 h-3.5" /> {lesson.teacher} <span className="text-slate-300">•</span> {lesson.room}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="md:col-span-5 glass-panel rounded-[2rem] overflow-hidden flex flex-col"
        >
          <div className="p-6 md:p-8 border-b border-slate-100/50 flex justify-between items-center bg-white/40">
            <h2 className="text-xl font-bold text-slate-800 font-display flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center border border-amber-100">
                <Award className="w-5 h-5 text-amber-500" />
              </div>
              So'nggi baholar
            </h2>
            <button onClick={() => setActiveTab('diary')} className="text-sm text-indigo-600 font-bold flex items-center gap-1 hover:gap-2 transition-all bg-indigo-50 px-4 py-2 rounded-full">
              Kundalik <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 md:p-6 flex-1">
            <div className="space-y-3">
              {recentGrades.length > 0 ? recentGrades.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-4 bg-white/60 rounded-2xl border border-white/60 hover:bg-white transition-colors">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">{entry.subject}</h3>
                    <p className="text-xs text-slate-500 mt-1 font-bold uppercase tracking-wider">{entry.date}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl shadow-sm
                    ${entry.grade === 5 ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 
                      entry.grade === 4 ? 'bg-blue-100 text-blue-700 border border-blue-200' : 
                      entry.grade === 3 ? 'bg-amber-100 text-amber-700 border border-amber-200' : 
                      'bg-red-100 text-red-700 border border-red-200'}`}
                  >
                    {entry.grade}
                  </div>
                </div>
              )) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                    <Award className="w-8 h-8 text-slate-300" />
                  </div>
                  <p className="text-slate-500 font-medium">Hozircha baholar yo'q</p>
                </div>
              )}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
