export interface User {
  id: string;
  name: string;
  username: string;
  grade: string;
}

export interface Lesson {
  id: string;
  subject: string;
  teacher: string;
  time: string;
  room: string;
}

export interface DiaryEntry {
  id: string;
  date: string; // YYYY-MM-DD
  subject: string;
  homework: string;
  grade?: number | null; // 1-5
  comment?: string;
}

export interface DaySchedule {
  day: string;
  lessons: Lesson[];
}
