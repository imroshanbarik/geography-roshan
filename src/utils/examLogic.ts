import type {
  GeographyTest,
  GradeInfo,
  QuestionResult,
  SavedAttempt,
  StudentInfo,
  StudentSummaryStats,
  ValidationErrors,
} from '../types/exam';

// Supports English letters, Odia Unicode block (\u0B00-\u0B7F), spaces, dots, hyphens, and apostrophes
const NAME_ALLOWED_REGEX = /^[A-Za-z\u0B00-\u0B7F\s.'-]+$/;
const HAS_LETTER_REGEX = /[A-Za-z\u0B00-\u0B7F]/;
// Roll No accepts digits, Odia digits (\u0B66-\u0B6F), optional class prefix/section like 9A-12 or 014
const ROLL_ALLOWED_REGEX = /^[A-Za-z0-9\u0B66-\u0B6F\-/]+$/;
const HAS_DIGIT_REGEX = /[0-9\u0B66-\u0B6F]/;

export function normalizeStudentInfo(info: StudentInfo): StudentInfo {
  return {
    name: info.name.trim().replace(/\s+/g, ' '),
    schoolName: info.schoolName.trim().replace(/\s+/g, ' '),
    rollNo: info.rollNo.trim().replace(/\s+/g, ''),
  };
}

export function validateStudentInfo(rawInfo: StudentInfo): ValidationErrors {
  const info = normalizeStudentInfo(rawInfo);
  const errors: ValidationErrors = {};

  if (!info.name) {
    errors.name = 'ଦୟାକରି ଛାତ୍ର/ଛାତ୍ରୀଙ୍କ ନାମ ଲେଖନ୍ତୁ (Student Name is required).';
  } else if (info.name.length < 2) {
    errors.name = 'ନାମ ଅତିକମରେ ୨ ଅକ୍ଷରର ହେବା ଆବଶ୍ୟକ (Name must be at least 2 characters).';
  } else if (info.name.length > 80) {
    errors.name = 'ନାମ ୮୦ ଅକ୍ଷରରୁ କମ୍ ହେବା ଉଚିତ୍ (Name must be under 80 characters).';
  } else if (!NAME_ALLOWED_REGEX.test(info.name) || !HAS_LETTER_REGEX.test(info.name)) {
    errors.name = 'କେବଳ ଓଡ଼ିଆ ବା ଇଂରାଜୀ ଅକ୍ଷର ବ୍ୟବହାର କରନ୍ତୁ (Enter a valid name with letters only).';
  }

  if (!info.schoolName) {
    errors.schoolName = 'ଦୟାକରି ବିଦ୍ୟାଳୟର ନାମ ଲେଖନ୍ତୁ (School Name is required).';
  } else if (info.schoolName.length < 3) {
    errors.schoolName =
      'ବିଦ୍ୟାଳୟର ନାମ ଅତିକମରେ ୩ ଅକ୍ଷରର ହେବା ଆବଶ୍ୟକ (School Name must be at least 3 characters).';
  } else if (info.schoolName.length > 120) {
    errors.schoolName =
      'ବିଦ୍ୟାଳୟର ନାମ ୧୨୦ ଅକ୍ଷରରୁ କମ୍ ହେବା ଉଚିତ୍ (School Name must be under 120 characters).';
  } else if (!HAS_LETTER_REGEX.test(info.schoolName)) {
    errors.schoolName = 'ସଠିକ୍ ବିଦ୍ୟାଳୟର ନାମ ଲେଖନ୍ତୁ (Please enter a valid school name).';
  }

  if (!info.rollNo) {
    errors.rollNo = 'ଦୟାକରି ରୋଲ୍ ନମ୍ବର ଲେଖନ୍ତୁ (Roll No. is required).';
  } else if (info.rollNo.length > 15) {
    errors.rollNo = 'ରୋଲ୍ ନମ୍ବର ୧୫ ଅକ୍ଷରରୁ କମ୍ ହେବା ଉଚିତ୍ (Roll No. is too long).';
  } else if (!ROLL_ALLOWED_REGEX.test(info.rollNo) || !HAS_DIGIT_REGEX.test(info.rollNo)) {
    errors.rollNo =
      'ସଠିକ୍ ରୋଲ୍ ନମ୍ବର ଲେଖନ୍ତୁ, ଯଥା: 12 କିମ୍ବା 9A-12 (Enter a valid Roll No. with digits).';
  } else if (/^0+$/.test(info.rollNo)) {
    errors.rollNo = 'ରୋଲ୍ ନମ୍ବର ୦ ହୋଇପାରିବ ନାହିଁ (Roll No. cannot be zero).';
  }

  return errors;
}

export function isStudentInfoValid(info: StudentInfo): boolean {
  return Object.keys(validateStudentInfo(info)).length === 0;
}

export function getGradeInfo(percentage: number): GradeInfo {
  if (percentage >= 90) {
    return {
      code: 'A+',
      labelOdia: 'ଅତି ଉତ୍ତମ',
      labelEnglish: 'Outstanding',
      remarkOdia:
        'ଅଭିନନ୍ଦନ! ତୁମର ଭୂଗୋଳ ଜ୍ଞାନ ଅତ୍ୟନ୍ତ ପ୍ରଶଂସନୀୟ। ଏହିପରି ନିୟମିତ ଅଭ୍ୟାସ ଜାରି ରଖ।',
      tone: 'emerald',
    };
  }
  if (percentage >= 75) {
    return {
      code: 'A',
      labelOdia: 'ଉତ୍ତମ',
      labelEnglish: 'Excellent',
      remarkOdia:
        'ବହୁତ ଭଲ ପ୍ରଦର୍ଶନ! ଭୁଲ୍ ହୋଇଥିବା ପ୍ରଶ୍ନଗୁଡ଼ିକର ଉତ୍ତର ଦେଖି ପୁଣି ଅଭ୍ୟାସ କଲେ ୧୦୦% ପାଇପାରିବ।',
      tone: 'sky',
    };
  }
  if (percentage >= 60) {
    return {
      code: 'B+',
      labelOdia: 'ଭଲ',
      labelEnglish: 'Very Good',
      remarkOdia:
        'ଭଲ ଚେଷ୍ଟା! ପାଠ୍ୟପୁସ୍ତକର ମୁଖ୍ୟ ବିଷୟଗୁଡ଼ିକୁ ଆଉ ଥରେ ପଢ଼ିଲେ ତୁମର ନମ୍ବର ଆହୁରି ବଢ଼ିବ।',
      tone: 'indigo',
    };
  }
  if (percentage >= 45) {
    return {
      code: 'B',
      labelOdia: 'ସନ୍ତୋଷଜନକ',
      labelEnglish: 'Good',
      remarkOdia:
        'ସନ୍ତୋଷଜନକ ଫଳାଫଳ। ନିମ୍ନରେ ଥିବା ସଠିକ୍ ଉତ୍ତର ତାଲିକାକୁ ମନଧ୍ୟାନ ଦେଇ ପଢ଼ ଏବଂ ପୁଣି ପରୀକ୍ଷା ଦିଅ।',
      tone: 'amber',
    };
  }
  if (percentage >= 33) {
    return {
      code: 'C',
      labelOdia: 'ଉତ୍ତୀର୍ଣ୍ଣ (ଅଧିକ ଅଭ୍ୟାସ ଆବଶ୍ୟକ)',
      labelEnglish: 'Pass — Needs Practice',
      remarkOdia:
        'ତୁମେ ଉତ୍ତୀର୍ଣ୍ଣ ହୋଇଛ, କିନ୍ତୁ ଅଧିକ ଅଭ୍ୟାସ ଦରକାର। ପ୍ରତ୍ୟେକ ପ୍ରଶ୍ନର ବ୍ୟାଖ୍ୟା ପଢ଼ି ପୁନର୍ବାର ପରୀକ୍ଷା ଦିଅ।',
      tone: 'orange',
    };
  }
  return {
    code: 'D',
    labelOdia: 'ପୁନଃ ଅଭ୍ୟାସ ଆବଶ୍ୟକ',
    labelEnglish: 'Keep Practicing',
    remarkOdia:
      'ନିରାଶ ହୁଅ ନାହିଁ! ଭୂଗୋଳ ବହିର ଏହି ଅଧ୍ୟାୟକୁ ଭଲ ଭାବରେ ପଢ଼ ଏବଂ ସଠିକ୍ ଉତ୍ତର ତାଲିକା ଦେଖି ପୁଣି ଥରେ ପରୀକ୍ଷା ଦିଅ।',
    tone: 'rose',
  };
}

export function buildQuestionResults(
  test: GeographyTest,
  answers: Record<string, number | null>
): QuestionResult[] {
  return test.questions.map((q) => {
    const rawSelection = answers[q.id];
    const selectedIndex =
      typeof rawSelection === 'number' && rawSelection >= 0 && rawSelection <= 3
        ? rawSelection
        : null;

    let status: QuestionResult['status'] = 'unanswered';
    if (selectedIndex !== null) {
      status = selectedIndex === q.correctIndex ? 'correct' : 'wrong';
    }

    return {
      questionId: q.id,
      questionOdia: q.questionOdia,
      options: q.options,
      selectedIndex,
      correctIndex: q.correctIndex,
      status,
      explanationOdia: q.explanationOdia,
      chapterRef: q.chapterRef,
    };
  });
}

export function evaluateExam(
  test: GeographyTest,
  rawStudent: StudentInfo,
  answers: Record<string, number | null>,
  durationSeconds: number,
  nowIso: string = new Date().toISOString()
): { attempt: SavedAttempt; results: QuestionResult[] } {
  const student = normalizeStudentInfo(rawStudent);
  const results = buildQuestionResults(test, answers);
  const totalQuestions = test.questions.length;

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const cleanAnswers: Record<string, number | null> = {};

  for (const res of results) {
    cleanAnswers[res.questionId] = res.selectedIndex;
    if (res.status === 'correct') correctCount += 1;
    else if (res.status === 'wrong') wrongCount += 1;
    else unansweredCount += 1;
  }

  const percentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 1000) / 10 : 0;
  const grade = getGradeInfo(percentage);
  const safeDuration = Math.max(1, Math.round(durationSeconds));

  const attempt: SavedAttempt = {
    id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    testId: test.id,
    testCategory: test.category,
    testNumberLabel: test.numberLabel,
    testTitleOdia: test.titleOdia,
    testTitleEnglish: test.titleEnglish,
    student,
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    percentage,
    grade,
    durationSeconds: safeDuration,
    submittedAtIso: nowIso,
    answers: cleanAnswers,
  };

  return { attempt, results };
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDateReadable(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function computeStudentStats(attempts: SavedAttempt[]): StudentSummaryStats {
  if (attempts.length === 0) {
    return {
      totalAttempts: 0,
      averagePercentage: 0,
      highestPercentage: 0,
      uniqueTestsCompleted: 0,
    };
  }

  let totalPct = 0;
  let highest = 0;
  const uniqueIds = new Set<string>();

  for (const att of attempts) {
    totalPct += att.percentage;
    if (att.percentage > highest) {
      highest = att.percentage;
    }
    uniqueIds.add(att.testId);
  }

  return {
    totalAttempts: attempts.length,
    averagePercentage: Math.round((totalPct / attempts.length) * 10) / 10,
    highestPercentage: highest,
    uniqueTestsCompleted: uniqueIds.size,
  };
}

export function getBestScoreByTestId(
  attempts: SavedAttempt[]
): Record<string, { percentage: number; correctCount: number; totalQuestions: number }> {
  const map: Record<string, { percentage: number; correctCount: number; totalQuestions: number }> =
    {};

  for (const att of attempts) {
    const existing = map[att.testId];
    if (!existing || att.percentage > existing.percentage) {
      map[att.testId] = {
        percentage: att.percentage,
        correctCount: att.correctCount,
        totalQuestions: att.totalQuestions,
      };
    }
  }

  return map;
}
