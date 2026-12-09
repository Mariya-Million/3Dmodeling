export type StatusType = 'success' | 'warning' | 'neutral';

export interface Criterion {
  id: string;
  name: string;
  desc: string;
  points: number;
}

export interface StudentGrade {
  id: string;
  name: string;
  fileName: string;
  score: number;
}

export interface MatchingPair {
  id: string;
  prompt: string;
  match: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export type InteractiveGameType =
  | 'Сәйкестендіру ойыны'
  | 'Викторина ойыны'
  | 'Блиц-ойын (Дұрыс/Бұрыс)'
  | 'Терминдер пазлы';

export interface InteractiveGame {
  id: string;
  topicId: number | 'all';
  type: InteractiveGameType;
  title: string;
  description: string;
  questionCountLabel: string;
  isNew?: boolean;
  pairs?: MatchingPair[];
  questions?: QuizQuestion[];
  blitzStatement?: string;
  blitzAnswer?: boolean;
  puzzlePrompt?: string;
  puzzleAnswer?: string;
}

export interface Topic {
  id: number;
  code: string;
  hours: number;
  title: string;
  status: string;
  statusType: StatusType;
  shortcuts: string;
  theoryFile: string;
  practicalFile: string;
  theoryFileDataUrl?: string;
  practicalFileDataUrl?: string;
  theory: string;
  practical: string;
  criteria: Criterion[];
  grades: StudentGrade[];
}
