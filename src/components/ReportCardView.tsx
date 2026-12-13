import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  History,
  Home,
  MinusCircle,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { CREATOR_INFO, ODIA_OPTION_LABELS } from '../data/index';
import type { AnswerStatus, GeographyTest, SavedAttempt } from '../types/exam';
import {
  buildQuestionResults,
  formatDateReadable,
  formatDuration,
} from '../utils/examLogic';
import { GRADE_TONE_STYLES } from '../utils/themeStyles';
import { TeacherEmblem } from './TeacherEmblem';

const TROPHY_ART_URL = '/src/assets/images/report_card_trophy_1797045785203.jpg';

interface ReportCardViewProps {
  attempt: SavedAttempt;
  test: GeographyTest;
  onRetakeTest: (test: GeographyTest) => void;
  onOpenHistory: () => void;
  onBackHome: () => void;
}

type KeyFilter = 'all' | AnswerStatus;

export function ReportCardView({
  attempt,
  test,
  onRetakeTest,
  onOpenHistory,
  onBackHome,
}: ReportCardViewProps) {
  const [keyFilter, setKeyFilter] = useState<KeyFilter>('all');
  const [trophyImgFailed, setTrophyImgFailed] = useState(false);

  const results = useMemo(
    () => buildQuestionResults(test, attempt.answers),
    [test, attempt.answers]
  );

  const tone = GRADE_TONE_STYLES[attempt.grade.tone];

  const handlePrint = () => {
    // Reset filter to all so print summary includes every single right answer
    setKeyFilter('all');
    window.setTimeout(() => {
      window.print();
    }, 60);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>ମୁଖ୍ୟ ପୃଷ୍ଠା</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <History className="h-4 w-4" aria-hidden="true" />
            <span>ସମସ୍ତ ଫଳାଫଳ</span>
          </button>

          <button
            type="button"
            onClick={() => onRetakeTest(test)}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800 transition-colors hover:bg-sky-100"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>ପୁଣି ପରୀକ୍ଷା ଦିଅନ୍ତୁ</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-600 px-5 py-2 text-sm font-bold text-white shadow-xs transition-colors hover:bg-sky-700"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>ରିପୋର୍ଟ କାର୍ଡ ପ୍ରିଣ୍ଟ କରନ୍ତୁ</span>
          </button>
        </div>
      </div>

      {/* Official Report Card Container */}
      <section
        aria-label="Student Report Card Summary"
        className="print-clean-card overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
      >
        {/* Colourful Report Header */}
        <div className="bg-gradient-to-r from-sky-700 via-indigo-700 to-teal-700 p-6 text-white sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4 sm:items-center">
              <TeacherEmblem size="md" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-sky-100">
                  {CREATOR_INFO.curriculumOdia}
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  ଛାତ୍ର ମୂଲ୍ୟାୟନ ରିପୋର୍ଟ କାର୍ଡ
                </h1>
                <p className="mt-1 text-xs font-medium text-sky-100">
                  Student Report Card · {CREATOR_INFO.roleOdia}:{' '}
                  <span className="font-odia font-semibold text-white">{CREATOR_INFO.nameOdia}</span>{' '}
                  ({CREATOR_INFO.nameEnglish}, {CREATOR_INFO.designation})
                </p>
                <p className="mt-0.5 break-words font-odia text-xs leading-relaxed text-sky-100/95">
                  {CREATOR_INFO.schoolNameOdia}
                </p>
              </div>
            </div>

            {!trophyImgFailed ? (
              <div className="no-print hidden h-24 w-32 shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-white/10 sm:block">
                <img
                  src={TROPHY_ART_URL}
                  alt="Golden compass, open geography atlas, and laurel wreath achievement illustration"
                  referrerPolicy="no-referrer"
                  onError={() => setTrophyImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="no-print hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/15 sm:flex">
                <Award className="h-10 w-10 text-amber-300" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>

        {/* Student Details + Score Summary */}
        <div className="p-6 sm:p-8">
          {/* Student Metadata Grid */}
          <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-slate-50/75 p-4 sm:grid-cols-2 lg:grid-cols-3 sm:p-5">
            <div>
              <dt className="text-xs font-medium text-slate-500">ଛାତ୍ର/ଛାତ୍ରୀଙ୍କ ନାମ (Student Name)</dt>
              <dd className="mt-0.5 text-base font-bold text-slate-900">{attempt.student.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">ବିଦ୍ୟାଳୟର ନାମ (School Name)</dt>
              <dd className="mt-0.5 text-base font-bold text-slate-900">
                {attempt.student.schoolName}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">ରୋଲ୍ ନମ୍ବର (Roll No.)</dt>
              <dd className="mt-0.5 font-mono text-base font-bold text-slate-900 tabular-nums">
                {attempt.student.rollNo}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">ପରୀକ୍ଷାର ନାମ (Test Title)</dt>
              <dd className="mt-0.5 text-sm font-bold text-slate-900">
                {attempt.testNumberLabel} — {attempt.testTitleOdia}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">ତାରିଖ ଓ ସମୟ (Date &amp; Time)</dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-800 tabular-nums">
                {formatDateReadable(attempt.submittedAtIso)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">ନିଆଯାଇଥିବା ସମୟ (Time Taken)</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-800 tabular-nums">
                {formatDuration(attempt.durationSeconds)}
              </dd>
            </div>
          </dl>

          {/* Big Score & Breakdown */}
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div
              className={`flex flex-col justify-between rounded-2xl border p-6 lg:col-span-5 ${tone.surface} ${tone.border}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-600">ମୋଟ ନମ୍ବର (Total Score)</p>
                  <p className="mt-1 font-mono text-4xl font-extrabold text-slate-900 tabular-nums">
                    {attempt.correctCount}
                    <span className="text-xl font-semibold text-slate-500">
                      {' '}
                      / {attempt.totalQuestions}
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-600">ଗ୍ରେଡ୍ (Grade)</p>
                  <p className={`mt-1 font-mono text-4xl font-extrabold ${tone.ring}`}>
                    {attempt.grade.code}
                  </p>
                </div>
              </div>

              <div className="mt-4 border-t border-slate-200/70 pt-3">
                <p className={`text-base font-bold ${tone.text}`}>
                  {attempt.percentage}% · {attempt.grade.labelOdia} ({attempt.grade.labelEnglish})
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              <div className="grid grid-cols-3 gap-3 tabular-nums">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>ସଠିକ୍</span>
                  </div>
                  <p className="mt-2 font-mono text-2xl font-extrabold text-emerald-900 sm:text-3xl">
                    {attempt.correctCount}
                  </p>
                  <p className="text-xs text-emerald-700">Correct</p>
                </div>

                <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                    <XCircle className="h-4 w-4 text-rose-600" aria-hidden="true" />
                    <span>ଭୁଲ୍</span>
                  </div>
                  <p className="mt-2 font-mono text-2xl font-extrabold text-rose-900 sm:text-3xl">
                    {attempt.wrongCount}
                  </p>
                  <p className="text-xs text-rose-700">Incorrect</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <MinusCircle className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    <span>ଛାଡ଼ିଥିବା</span>
                  </div>
                  <p className="mt-2 font-mono text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {attempt.unansweredCount}
                  </p>
                  <p className="text-xs text-slate-500">Skipped</p>
                </div>
              </div>

              {/* Teacher Remark */}
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
                <p className="text-xs font-bold text-indigo-800">
                  ଶିକ୍ଷକଙ୍କ ମନ୍ତବ୍ୟ · <span className="font-odia">{CREATOR_INFO.nameOdia}</span> (
                  {CREATOR_INFO.nameEnglish}, {CREATOR_INFO.designation})
                </p>
                <p className="mt-0.5 break-words font-odia text-xs font-medium leading-relaxed text-indigo-700/90">
                  {CREATOR_INFO.schoolNameOdia}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                  “{attempt.grade.remarkOdia}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Right-Answer Key Section */}
      <section aria-label="Full Right-Answer Key" className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              ସମ୍ପୂର୍ଣ୍ଣ ସଠିକ୍ ଉତ୍ତର ତାଲିକା (Full Right-Answer Key)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              ପ୍ରତ୍ୟେକ ପ୍ରଶ୍ନର ସଠିକ୍ ଉତ୍ତର, ତୁମର ଉତ୍ତର ଏବଂ ସଂକ୍ଷିପ୍ତ ପାଠ୍ୟପୁସ୍ତକ ବ୍ୟାଖ୍ୟା
            </p>
          </div>

          {/* Interactive Filter on Screen (Hidden in Print so Print shows ALL) */}
          <div
            role="tablist"
            aria-label="Filter answer key"
            className="no-print inline-flex flex-wrap rounded-xl bg-slate-200/75 p-1"
          >
            {(
              [
                { id: 'all', label: `ସମସ୍ତ (${results.length})` },
                { id: 'correct', label: `ସଠିକ୍ (${attempt.correctCount})` },
                { id: 'wrong', label: `ଭୁଲ୍ (${attempt.wrongCount})` },
                { id: 'unanswered', label: `ଛାଡ଼ିଥିବା (${attempt.unansweredCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={keyFilter === tab.id}
                onClick={() => setKeyFilter(tab.id)}
                className={`min-h-9 shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  keyFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {results.map((item, idx) => {
            const hiddenOnScreen = keyFilter !== 'all' && item.status !== keyFilter;
            return (
              <article
                key={item.questionId}
                className={`print-break-inside-avoid print-clean-card rounded-2xl border bg-white p-5 sm:p-6 ${
                  hiddenOnScreen ? 'hidden print:block' : ''
                } ${
                  item.status === 'correct'
                    ? 'border-emerald-200'
                    : item.status === 'wrong'
                      ? 'border-rose-200'
                      : 'border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-slate-600 tabular-nums">
                    ପ୍ରଶ୍ନ {idx + 1}
                    {item.chapterRef ? ` · ${item.chapterRef}` : ''}
                  </span>

                  {item.status === 'correct' && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      ସଠିକ୍ ଉତ୍ତର (Correct)
                    </span>
                  )}
                  {item.status === 'wrong' && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      ଭୁଲ୍ ଉତ୍ତର (Incorrect)
                    </span>
                  )}
                  {item.status === 'unanswered' && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                      <MinusCircle className="h-4 w-4" aria-hidden="true" />
                      ଉତ୍ତର ଦେଇନାହାନ୍ତି (Skipped)
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-base font-bold leading-relaxed text-slate-900">
                  {item.questionOdia}
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {item.options.map((opt, optIdx) => {
                    const isRight = optIdx === item.correctIndex;
                    const isStudentPick = optIdx === item.selectedIndex;
                    const isWrongPick = isStudentPick && !isRight;

                    return (
                      <div
                        key={optIdx}
                        className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm ${
                          isRight
                            ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-950'
                            : isWrongPick
                              ? 'border-rose-300 bg-rose-50 font-medium text-rose-950'
                              : 'border-slate-200 bg-slate-50/50 text-slate-700'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                            isRight
                              ? 'bg-emerald-600 text-white'
                              : isWrongPick
                                ? 'bg-rose-600 text-white'
                                : 'bg-slate-200/80 text-slate-700'
                          }`}
                        >
                          {ODIA_OPTION_LABELS[optIdx]}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="leading-snug">{opt}</p>
                          {isRight && (
                            <p className="mt-0.5 text-xs font-bold text-emerald-700">
                              ✓ ସଠିକ୍ ଉତ୍ତର{isStudentPick ? ' (ତୁମ ଉତ୍ତର)' : ''}
                            </p>
                          )}
                          {isWrongPick && (
                            <p className="mt-0.5 text-xs font-bold text-rose-700">
                              ✕ ତୁମ ଉତ୍ତର
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-3.5 rounded-xl bg-sky-50/75 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                  <strong className="font-bold text-sky-900">ବ୍ୟାଖ୍ୟା: </strong>
                  {item.explanationOdia}
                </p>
              </article>
            );
          })}
        </div>

        {/* Printable Footer Signature */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-slate-300 pt-5 text-xs text-slate-600 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="font-bold text-slate-900">
              {CREATOR_INFO.curriculumOdia}
            </p>
            <p className="mt-1 text-slate-700">
              {CREATOR_INFO.roleOdia}:{' '}
              <span className="font-odia font-semibold text-slate-900">{CREATOR_INFO.nameOdia}</span>{' '}
              ({CREATOR_INFO.nameEnglish}) · {CREATOR_INFO.designation}
            </p>
            <p className="mt-0.5 break-words font-odia leading-relaxed text-slate-600">
              {CREATOR_INFO.schoolNameOdia}
            </p>
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="font-semibold text-slate-800">ଶିକ୍ଷକଙ୍କ ସ୍ୱାକ୍ଷର / Teacher Verification</p>
            <p className="mt-1 font-bold text-sky-800">
              {CREATOR_INFO.nameEnglish} · {CREATOR_INFO.designation}
            </p>
            <p className="mt-0.5 break-words font-odia text-xs text-slate-600">
              {CREATOR_INFO.schoolNameOdia}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
