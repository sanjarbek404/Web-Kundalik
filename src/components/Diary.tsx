import { useState } from 'react';
import { motion } from 'motion/react';
import { storage } from '../lib/storage';
import { ChevronLeft, ChevronRight, BookOpen, MessageSquare } from 'lucide-react';
import type { User } from '../types';

interface DiaryProps {
  user: User;
}

export default function Diary({ user }: DiaryProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const dateStr = currentDate.toISOString().split('T')[0];
  const entries = storage.getDiaryEntries(user.id, dateStr);

  const changeDate = (days: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + days);
    setCurrentDate(newDate);
  };

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('uz-UZ', options);
  };

  return (
    <div className="space-y-8">
      <header className="pt-4 md:pt-0">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold font-display text-slate-800 tracking-tight">Kundalik</h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Uy vazifalari va baholar</p>
        </motion.div>
      </header>

      <div className="glass-panel p-2 rounded-2xl flex items-center justify-between">
        <button onClick={() => changeDate(-1)} className="p-3 hover:bg-white/60 rounded-xl transition-colors">
          <ChevronLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div className="text-center px-4">
          <h2 className="font-bold text-slate-800 capitalize text-lg">{formatDate(currentDate)}</h2>
        </div>
        <button onClick={() => changeDate(1)} className="p-3 hover:bg-white/60 rounded-xl transition-colors">
          <ChevronRight className="w-5 h-5 text-slate-600" />
        </button>
      </div>

      <div className="space-y-4">
        {entries.length > 0 ? (
          entries.map((entry, idx) => (
            <motion.div 
              key={entry.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
              className="glass-panel rounded-3xl overflow-hidden"
            >
              <div className="p-6 sm:flex sm:items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center border border-indigo-100">
                      <BookOpen className="w-5 h-5 text-indigo-600" />
                    </div>
                    <h3 className="font-bold text-xl text-slate-800">{entry.subject}</h3>
                  </div>
                  
                  <div className="bg-white/50 p-5 rounded-2xl border border-white/60">
                    <p className="text-sm text-slate-500 font-bold mb-2 uppercase tracking-wider">Uy vazifasi</p>
                    <p className="text-slate-700 font-medium">{entry.homework}</p>
                  </div>
                  
                  {entry.comment && (
                    <div className="mt-4 flex items-start gap-3 text-sm text-slate-600 bg-amber-50/50 p-4 rounded-2xl border border-amber-100/50">
                      <MessageSquare className="w-5 h-5 text-amber-500 shrink-0" />
                      <p className="font-medium italic">O'qituvchi izohi: <span className="text-slate-800 not-italic font-semibold">{entry.comment}</span></p>
                    </div>
                  )}
                </div>
                
                <div className="mt-6 sm:mt-0 flex flex-col items-center justify-center min-w-[100px] bg-white/40 p-4 rounded-2xl border border-white/60">
                  <span className="text-xs text-slate-400 font-bold mb-2 uppercase tracking-widest">Baho</span>
                  {entry.grade ? (
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-3xl shadow-sm
                      ${entry.grade === 5 ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 
                        entry.grade === 4 ? 'bg-blue-100 text-blue-700 border border-blue-200' : 
                        entry.grade === 3 ? 'bg-amber-100 text-amber-700 border border-amber-200' : 
                        'bg-red-100 text-red-700 border border-red-200'}`}
                    >
                      {entry.grade}
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-slate-50/50 border border-slate-200/50 flex items-center justify-center text-slate-400 font-medium text-2xl">
                      -
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="glass-panel rounded-[2rem] border-dashed p-16 text-center">
            <div className="w-20 h-20 bg-white/60 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <BookOpen className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2 font-display">Darslar yo'q</h3>
            <p className="text-slate-500 font-medium">Bu kun uchun dars jadvali yoki vazifalar kiritilmagan.</p>
          </div>
        )}
      </div>
    </div>
  );
}
