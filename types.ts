
export enum AppView {
  LANDING = 'LANDING',
  PROCESSING = 'PROCESSING',
  EDITING = 'EDITING',
  EXAM = 'EXAM',
  ANALYSIS = 'ANALYSIS'
}

export enum QuestionStatus {
  NOT_VISITED = 'NOT_VISITED',
  NOT_ANSWERED = 'NOT_ANSWERED',
  ANSWERED = 'ANSWERED',
  MARKED = 'MARKED',
  MARKED_ANSWERED = 'MARKED_ANSWERED'
}

export enum Subject {
  PHYSICS = 'Physics',
  CHEMISTRY = 'Chemistry',
  MATHEMATICS = 'Mathematics'
}

export enum QuestionType {
  MCQ = 'MCQ',
  INTEGER = 'INTEGER',
  MULTI_CORRECT = 'MULTI_CORRECT'
}

export enum MistakeType {
  CALCULATION = 'Calculation Error',
  CONCEPT = 'Concept Unclear',
  FORMULA = 'Formula Forgotten',
  MISREAD = 'Misread Question',
  GUESS = 'Guessing',
  TIME = 'Time Pressure'
}

export interface Question {
  id: number;
  number: number;
  subject: Subject;
  text: string;
  image?: string;
  options?: string[];
  type: QuestionType;
  correctAnswer: string | string[];
  userAnswer?: string | string[];
  status: QuestionStatus;
  timeSpent: number; // in seconds
  chapter: string;
  mistakeTag?: MistakeType;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface TestMetadata {
  title: string;
  type: 'JEE_MAIN' | 'JEE_ADVANCED';
  totalMarks: number;
  duration: number; // minutes
}

export interface TestSession {
  metadata: TestMetadata;
  questions: Question[];
  startTime?: number;
  endTime?: number;
  currentQuestionIndex: number;
}

export interface AnalysisSummary {
  score: number;
  percentile: number;
  rank: number;
  accuracy: number;
  attempted: number;
  correct: number;
  incorrect: number;
  skipped: number;
  totalTime: number;
}
