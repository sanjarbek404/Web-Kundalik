import { useState } from 'react';
import { motion } from 'motion/react';
import { storage } from '../lib/storage';
import { MapPin, User as UserIcon } from 'lucide-react';
import type { User } from '../types';

interface ScheduleProps {
  user: User;
}

export default function Schedule({ user }: ScheduleProps) {
  const schedule = storage.getSchedule(user.id);
  const [activeDay, setActiveDay] = useState(() => {
    const today = new Date().getDay() - 1;
    return today >= 0 && today <= 4 ? today : 0;
  });

  return (
    <div className="space-y-8">
      <header className="pt-4 md:pt-0">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold font-display text-slate-800 tracking-tight">Dars Jadvali</h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Haftalik darslar ro'yxati</p>
        </motion.div>
      </header>

      <div className="flex overflow-x-auto hide-scrollbar gap-3 pb-2">
        {schedule.map((dayData, idx) => (
          <button
            key={dayData.day}
            onClick={() => setActiveDay(idx)}
            className={`px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all relative overflow-hidden ${
              activeDay === idx 
                ? 'text-white shadow-lg shadow-indigo-500/30' 
                : 'glass-panel text-slate-600 hover:bg-white'
            }`}
          >
            {activeDay === idx && (
              <motion.div 
                layoutId="activeDayTab"
                className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{dayData.day}</span>
          </button>
        ))}
      </div>

      <div className="glass-panel rounded-[2rem] overflow-hidden">
        {schedule[activeDay]?.lessons.map((lesson, idx) => (
          <motion.div 
            key={lesson.id}
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }}
            className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5 hover:bg-white/40 transition-colors ${
              idx !== schedule[activeDay].lessons.length - 1 ? 'border-b border-slate-200/50' : ''
            }`}
          >
            <div className="flex items-center gap-4 sm:w-40 shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-lg border border-indigo-100 shadow-sm">
                {idx + 1}
              </div>
              <div>
                <span className="text-base font-bold text-slate-800 block">{lesson.time.split(' - ')[0]}</span>
                <span className="text-sm text-slate-500 font-bold block mt-0.5">{lesson.time.split(' - ')[1]}</span>
              </div>
            </div>
            
            <div className="hidden sm:block w-px h-12 bg-slate-200/80 mx-2"></div>
            
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-800 mb-3">{lesson.subject}</h3>
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 font-medium">
                <div className="flex items-center gap-2 bg-white/60 px-4 py-2 rounded-xl border border-white/80 shadow-sm">
                  <UserIcon className="w-4 h-4 text-indigo-500" />
                  <span>{lesson.teacher}</span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 px-4 py-2 rounded-xl border border-white/80 shadow-sm">
                  <MapPin className="w-4 h-4 text-violet-500" />
                  <span>{lesson.room}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
