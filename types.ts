
export interface Question {
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  imageUrl?: string;
}

export interface Quiz {
  questions: Question[];
}

export type QuizState = 'idle' | 'loading' | 'active' | 'submitted';

export interface User {
  email: string;
  isLoggedIn: boolean;
  isPro: boolean;
  trialEndDate: string | null; // Storing as ISO string in localStorage
}
