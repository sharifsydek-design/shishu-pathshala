
export type View = 'home' | 'math' | 'story' | 'quiz' | 'chat' | 'drawing' | 'learn' | 'video' | 'games' | 'rhymes' | 'storybooks' | 'school' | 'settings' | 'profile';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export enum Difficulty {
  EASY = 'সহজ',
  MEDIUM = 'মাঝারি',
  HARD = 'কঠিন'
}

export interface AppSettings {
  soundEnabled: boolean;
  theme: 'light' | 'dark';
  language: 'bn' | 'en' | 'hi';
  childMode: boolean;
  eyeProtection: boolean;
}

export interface UserProfile {
  name: string;
  avatar: string;
  age: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}