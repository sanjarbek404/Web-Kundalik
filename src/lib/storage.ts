import { User, DaySchedule, DiaryEntry } from '../types';

const USERS_KEY = 'ekundalik_users';
const CURRENT_USER_KEY = 'ekundalik_current_user';
const SCHEDULE_KEY = 'ekundalik_schedule_';
const DIARY_KEY = 'ekundalik_diary_';

// --- Mock Data Generators ---
const SUBJECTS = ['Matematika', 'Ona tili', 'Adabiyot', 'Fizika', 'Kimyo', 'Tarix', 'Ingliz tili', 'Informatika', 'Geografiya', 'Biologiya'];
const TEACHERS = ['A. Abdullayev', 'B. Karimova', 'D. Rustamov', 'S. Qodirova', 'M. Tursunov', 'N. Aliyeva'];

function generateMockSchedule(): DaySchedule[] {
  const days = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma'];
  const times = ['08:00 - 08:45', '08:50 - 09:35', '09:40 - 10:25', '10:35 - 11:20', '11:25 - 12:10', '12:15 - 13:00'];
  
  return days.map(day => {
    const numLessons = Math.floor(Math.random() * 2) + 5; // 5 or 6 lessons
    const lessons = Array.from({ length: numLessons }).map((_, i) => ({
      id: Math.random().toString(36).substr(2, 9),
      subject: SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)],
      teacher: TEACHERS[Math.floor(Math.random() * TEACHERS.length)],
      time: times[i],
      room: `${Math.floor(Math.random() * 30) + 101}-xona`
    }));
    return { day, lessons };
  });
}

function generateMockDiary(userId: string): DiaryEntry[] {
  const entries: DiaryEntry[] = [];
  const today = new Date();
  
  // Generate entries for the past 14 days and next 7 days
  for (let i = -14; i <= 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    
    const dateStr = date.toISOString().split('T')[0];
    const numSubjects = Math.floor(Math.random() * 3) + 3; // 3 to 5 subjects per day with homework
    
    for (let j = 0; j < numSubjects; j++) {
      const isPast = i < 0;
      const hasGrade = isPast && Math.random() > 0.3;
      
      entries.push({
        id: Math.random().toString(36).substr(2, 9),
        date: dateStr,
        subject: SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)],
        homework: `Mavzuni o'qish va ${Math.floor(Math.random() * 20) + 1}-mashqni bajarish.`,
        grade: hasGrade ? Math.floor(Math.random() * 2) + 4 : null, // 4 or 5 mostly
        comment: hasGrade && Math.random() > 0.7 ? 'Barakalla!' : undefined
      });
    }
  }
  return entries;
}

// --- Storage API ---

export const storage = {
  getUsers: (): any[] => JSON.parse(localStorage.getItem(USERS_KEY) || '[]'),
  
  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem(CURRENT_USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },
  
  login: (username: string, password: string): User | null => {
    const users = storage.getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
      return userWithoutPassword;
    }
    return null;
  },
  
  register: (name: string, username: string, grade: string, password: string): User | null => {
    const users = storage.getUsers();
    if (users.some(u => u.username === username)) {
      return null; // Username exists
    }
    
    const newUser = { id: Math.random().toString(36).substr(2, 9), name, username, grade, password };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    // Generate initial data for the new user
    localStorage.setItem(`${SCHEDULE_KEY}${newUser.id}`, JSON.stringify(generateMockSchedule()));
    localStorage.setItem(`${DIARY_KEY}${newUser.id}`, JSON.stringify(generateMockDiary(newUser.id)));
    
    const { password: _, ...userWithoutPassword } = newUser;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
    return userWithoutPassword;
  },
  
  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },
  
  getSchedule: (userId: string): DaySchedule[] => {
    return JSON.parse(localStorage.getItem(`${SCHEDULE_KEY}${userId}`) || '[]');
  },
  
  getDiaryEntries: (userId: string, date?: string): DiaryEntry[] => {
    const entries: DiaryEntry[] = JSON.parse(localStorage.getItem(`${DIARY_KEY}${userId}`) || '[]');
    if (date) {
      return entries.filter(e => e.date === date);
    }
    return entries;
  }
};
