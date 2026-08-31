export interface AccountProfile {
  id: string;
  name: string; // e.g., "Conta 1: Auditor SEFAZ-SP", "Conta 2: Auditor Receita Federal"
  shortCode: string; // e.g. "C1", "C2"
  avatarColor: string; // Tailwind color class
  targetExam: string; // e.g., "SEFAZ-SP - Auditor Fiscal de Rendas"
  targetBanca: 'FGV' | 'Cebraspe' | 'Vunesp' | 'FCC' | 'Outra';
  examDate: string; // YYYY-MM-DD
  weeklyHoursGoal: number; // e.g., 28
  totalHoursGoal: number; // e.g., 600
  completedHours: number;
  totalQuestionsSolved: number;
  totalCorrectQuestions: number;
  isPrimary?: boolean;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  category: 'Fiscal' | 'Jurídica' | 'Geral' | 'Exatas' | 'Tecnologia';
  weight: number; // e.g., 2.0 or 1.5 in exam
  color: string;
  description: string;
  iconName: string;
}

export type TopicReviewStatus = 'none' | 'rev_24h' | 'rev_7d' | 'rev_30d' | 'mastered';

export interface Topic {
  id: string;
  subjectId: string;
  name: string;
  categoryName?: string;
  completed: boolean;
  reviewStatus: TopicReviewStatus;
  theoryNotes?: string;
  questionsAttempted: number;
  questionsCorrect: number;
  weightInExam?: number;
}

export interface Question {
  id: string;
  code: string; // e.g., "FISCAL-2024-089"
  subjectId: string;
  subjectName: string;
  topicName: string;
  banca: 'FGV' | 'Cebraspe' | 'Vunesp' | 'FCC';
  cargo: string; // e.g., "Auditor Fiscal de Tributos Estadual"
  ano: number;
  difficulty: 'Fácil' | 'Média' | 'Difícil' | 'Muito Difícil';
  statement: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  legalBasis: string; // e.g., "Art. 150, VI, 'a' da CF/88; Art. 111 do CTN"
  userAttempt?: {
    selectedOption: number;
    isCorrect: boolean;
    timestamp: string;
  };
}

export interface Flashcard {
  id: string;
  accountId: string;
  subjectId: string;
  subjectName: string;
  topicName: string;
  front: string;
  back: string;
  legalReference?: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  nextReviewDate: string; // YYYY-MM-DD
  intervalDays: number;
  repetitions: number;
  lastReviewed?: string;
}

export interface StudySession {
  id: string;
  accountId: string;
  subjectId: string;
  subjectName: string;
  topicName: string;
  durationMinutes: number;
  questionsCount: number;
  correctCount: number;
  notes: string;
  sessionType: 'teoria' | 'questoes' | 'revisao' | 'simulado';
  timestamp: string; // ISO string
}

export interface Simulado {
  id: string;
  accountId: string;
  title: string;
  banca: 'FGV' | 'Cebraspe' | 'Vunesp' | 'FCC';
  totalQuestions: number;
  timeLimitMinutes: number;
  completedAt?: string;
  scorePercent?: number;
  timeSpentMinutes?: number;
  questions: Question[];
  userAnswers?: Record<string, number>; // questionId -> selectedOptionIndex
}

export interface AiTutorMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  topicContext?: string;
  lawReference?: string;
}
