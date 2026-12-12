export type TestCategory = 'chapter' | 'model-set';

export type AccentTheme =
  | 'sky'
  | 'amber'
  | 'teal'
  | 'indigo'
  | 'emerald'
  | 'rose'
  | 'violet'
  | 'orange'
  | 'blue';

export interface Question {
  id: string;
  questionOdia: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationOdia: string;
  chapterRef?: string;
}

export interface GeographyTest {
  id: string;
  category: TestCategory;
  numberLabel: string;
  titleOdia: string;
  titleEnglish: string;
  subtitleOdia: string;
  descriptionOdia: string;
  accent: AccentTheme;
  recommendedMinutes: number;
  questions: Question[];
}

export interface StudentInfo {
  name: string;
  schoolName: string;
  rollNo: string;
}

export interface ValidationErrors {
  name?: string;
  schoolName?: string;
  rollNo?: string;
}

export type AnswerStatus = 'correct' | 'wrong' | 'unanswered';

export interface QuestionResult {
  questionId: string;
  questionOdia: string;
  options: [string, string, string, string];
  selectedIndex: number | null;
  correctIndex: 0 | 1 | 2 | 3;
  status: AnswerStatus;
  explanationOdia: string;
  chapterRef?: string;
}

export interface GradeInfo {
  code: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D';
  labelOdia: string;
  labelEnglish: string;
  remarkOdia: string;
  tone: 'emerald' | 'sky' | 'indigo' | 'amber' | 'orange' | 'rose';
}

export interface SavedAttempt {
  id: string;
  testId: string;
  testCategory: TestCategory;
  testNumberLabel: string;
  testTitleOdia: string;
  testTitleEnglish: string;
  student: StudentInfo;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  percentage: number;
  grade: GradeInfo;
  durationSeconds: number;
  submittedAtIso: string;
  answers: Record<string, number | null>;
}

export interface StudentSummaryStats {
  totalAttempts: number;
  averagePercentage: number;
  highestPercentage: number;
  uniqueTestsCompleted: number;
}
