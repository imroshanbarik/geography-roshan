import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeStudentStats,
  evaluateExam,
  formatDuration,
  getBestScoreByTestId,
  getGradeInfo,
  isStudentInfoValid,
  validateStudentInfo,
} from './examLogic';
import { parseAttempts, serializeAttempts } from './storage';
import { ALL_TESTS, CHAPTER_TESTS, CREATOR_INFO, MODEL_SET_TESTS } from '../data/index';

test('syllabus dataset contains all 6 chapters and 3 book model sets with valid 4-option MCQs', () => {
  assert.equal(CREATOR_INFO.nameEnglish, 'Roshan Barik');
  assert.equal(CREATOR_INFO.nameOdia, 'ରୋଶନ ବାରିକ');
  assert.equal(CREATOR_INFO.designation, 'TGT Arts');
  assert.equal(CREATOR_INFO.schoolNameOdia, 'ଶିବତଲା ପଞ୍ଚାୟତ ସରକାରୀ ଉଚ୍ଚ ବିଦ୍ୟାଳୟ, ଶିବତଲା');
  assert.equal(CHAPTER_TESTS.length, 6);
  assert.equal(MODEL_SET_TESTS.length, 3);
  assert.equal(ALL_TESTS.length, 9);

  const seenTestIds = new Set<string>();
  const seenQuestionIds = new Set<string>();

  for (const t of ALL_TESTS) {
    assert.ok(!seenTestIds.has(t.id), `Duplicate test id: ${t.id}`);
    seenTestIds.add(t.id);

    if (t.category === 'chapter') {
      assert.ok(t.questions.length >= 50, `Chapter ${t.id} should have at least 50 questions`);
      assert.equal(t.questions.length, 50, `Chapter ${t.id} should have 50 questions`);
    } else {
      assert.ok(t.questions.length >= 25, `Model set ${t.id} should have at least 25 questions`);
    }

    const seenChapterPrompts = new Set<string>();

    for (const q of t.questions) {
      assert.ok(!seenQuestionIds.has(q.id), `Duplicate question id: ${q.id}`);
      seenQuestionIds.add(q.id);
      const normalizedPrompt = q.questionOdia.trim();
      assert.ok(
        !seenChapterPrompts.has(normalizedPrompt),
        `Duplicate question text in ${t.id}: ${q.id}`
      );
      seenChapterPrompts.add(normalizedPrompt);
      assert.equal(q.options.length, 4, `Question ${q.id} must have 4 options`);
      assert.ok(
        q.correctIndex >= 0 && q.correctIndex <= 3,
        `Question ${q.id} has invalid correctIndex`
      );
      assert.ok(normalizedPrompt.length > 5);
      assert.ok(q.explanationOdia.trim().length > 5);
      for (const opt of q.options) {
        assert.ok(opt.trim().length > 0, `Empty option in ${q.id}`);
      }
    }
  }
});

test('validateStudentInfo rejects blank, short, and malformed entries', () => {
  const emptyErrors = validateStudentInfo({ name: '', schoolName: '', rollNo: '' });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.schoolName);
  assert.ok(emptyErrors.rollNo);
  assert.equal(isStudentInfoValid({ name: '', schoolName: '', rollNo: '' }), false);

  const badErrors = validateStudentInfo({
    name: '12345',
    schoolName: 'AB',
    rollNo: '000',
  });
  assert.ok(badErrors.name);
  assert.ok(badErrors.schoolName);
  assert.ok(badErrors.rollNo);
});

test('validateStudentInfo accepts both Odia and English student details', () => {
  const odiaValid = validateStudentInfo({
    name: 'ଆଦିତ୍ୟ ନାୟକ',
    schoolName: 'ସରକାରୀ ଉଚ୍ଚ ବିଦ୍ୟାଳୟ, କଟକ',
    rollNo: '14',
  });
  assert.deepEqual(odiaValid, {});

  const englishValid = validateStudentInfo({
    name: 'Subham Mohanty',
    schoolName: 'Ravenshaw Collegiate School',
    rollNo: '9A-21',
  });
  assert.deepEqual(englishValid, {});
  assert.equal(
    isStudentInfoValid({
      name: 'Subham Mohanty',
      schoolName: 'Ravenshaw Collegiate School',
      rollNo: '9A-21',
    }),
    true
  );
});

test('evaluateExam computes exact counts, percentage, grade, and full answer key', () => {
  const ch1 = CHAPTER_TESTS[0];
  const answers: Record<string, number | null> = {};

  // Answer first 40 correctly, 2 wrong, leave 8 unanswered (out of 50)
  ch1.questions.forEach((q, idx) => {
    if (idx < 40) {
      answers[q.id] = q.correctIndex;
    } else if (idx < 42) {
      answers[q.id] = (q.correctIndex + 1) % 4;
    } else {
      answers[q.id] = null;
    }
  });

  const { attempt, results } = evaluateExam(
    ch1,
    { name: '  ପ୍ରିୟା ଦାସ  ', schoolName: ' ପୁରୀ ଜିଲ୍ଲା ସ୍କୁଲ ', rollNo: ' 07 ' },
    answers,
    185,
    '2026-12-11T10:00:00.000Z'
  );

  assert.equal(attempt.student.name, 'ପ୍ରିୟା ଦାସ');
  assert.equal(attempt.student.schoolName, 'ପୁରୀ ଜିଲ୍ଲା ସ୍କୁଲ');
  assert.equal(attempt.student.rollNo, '07');
  assert.equal(attempt.correctCount, 40);
  assert.equal(attempt.wrongCount, 2);
  assert.equal(attempt.unansweredCount, 8);
  assert.equal(attempt.percentage, 80);
  assert.equal(attempt.grade.code, 'A');
  assert.equal(results.length, 50);
  assert.equal(results[0].status, 'correct');
  assert.equal(results[40].status, 'wrong');
  assert.equal(results[49].status, 'unanswered');
});

test('getGradeInfo covers all grade thresholds accurately', () => {
  assert.equal(getGradeInfo(95).code, 'A+');
  assert.equal(getGradeInfo(80).code, 'A');
  assert.equal(getGradeInfo(65).code, 'B+');
  assert.equal(getGradeInfo(50).code, 'B');
  assert.equal(getGradeInfo(35).code, 'C');
  assert.equal(getGradeInfo(20).code, 'D');
});

test('storage serialization, corruption recovery, best score lookup, and summary stats work', () => {
  assert.deepEqual(parseAttempts(null), []);
  assert.deepEqual(parseAttempts('{broken json'), []);

  const ch1 = CHAPTER_TESTS[0];
  const ch2 = CHAPTER_TESTS[1];

  const first = evaluateExam(
    ch1,
    { name: 'Rina Sahoo', schoolName: 'Bhubaneswar High School', rollNo: '5' },
    Object.fromEntries(ch1.questions.slice(0, 30).map((q) => [q.id, q.correctIndex])),
    120,
    '2026-12-10T10:00:00.000Z'
  ).attempt;

  const second = evaluateExam(
    ch1,
    { name: 'Rina Sahoo', schoolName: 'Bhubaneswar High School', rollNo: '5' },
    Object.fromEntries(ch1.questions.map((q) => [q.id, q.correctIndex])),
    140,
    '2026-12-11T10:00:00.000Z'
  ).attempt;

  const third = evaluateExam(
    ch2,
    { name: 'Rina Sahoo', schoolName: 'Bhubaneswar High School', rollNo: '5' },
    Object.fromEntries(ch2.questions.slice(0, 40).map((q) => [q.id, q.correctIndex])),
    200,
    '2026-12-11T12:00:00.000Z'
  ).attempt;

  const roundTrip = parseAttempts(serializeAttempts([first, second, third]));
  assert.equal(roundTrip.length, 3);
  // Sorted newest first
  assert.equal(roundTrip[0].testId, ch2.id);

  const best = getBestScoreByTestId(roundTrip);
  assert.equal(best[ch1.id].percentage, 100);
  assert.equal(best[ch2.id].percentage, 80);

  const stats = computeStudentStats(roundTrip);
  assert.equal(stats.totalAttempts, 3);
  assert.equal(stats.highestPercentage, 100);
  assert.equal(stats.uniqueTestsCompleted, 2);
  assert.equal(stats.averagePercentage, 80);
  assert.equal(formatDuration(185), '03:05');
});
