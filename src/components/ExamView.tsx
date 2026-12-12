import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Eraser,
  LayoutGrid,
  Send,
  X,
} from 'lucide-react';
import { ODIA_OPTION_LABELS } from '../data/index';
import type { GeographyTest, StudentInfo } from '../types/exam';
import { formatDuration } from '../utils/examLogic';
import { ACCENT_STYLES } from '../utils/themeStyles';

interface ExamViewProps {
  test: GeographyTest;
  student: StudentInfo;
  onSubmitExam: (answers: Record<string, number | null>, durationSeconds: number) => void;
  onExitExam: () => void;
}

export function ExamView({ test, student, onSubmitExam, onExitExam }: ExamViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  const accent = ACCENT_STYLES[test.accent];
  const currentQuestion = test.questions[currentIndex];
  const totalQuestions = test.questions.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const answeredCount = test.questions.reduce(
    (count, q) => (typeof answers[q.id] === 'number' ? count + 1 : count),
    0
  );
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const unansweredCount = totalQuestions - answeredCount;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const selectedOption = answers[currentQuestion.id] ?? null;
  const isFlagged = Boolean(flagged[currentQuestion.id]);

  const handleSelectOption = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleClearSelection = () => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: null,
    }));
  };

  const handleToggleFlag = () => {
    setFlagged((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const handleConfirmSubmit = () => {
    setShowSubmitModal(false);
    onSubmitExam(answers, elapsedSeconds);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-14">
      {/* Compact Focused Sticky Exam Bar (keeps mobile sticky height ~7%) */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="min-w-0">
            <p className={`truncate text-xs font-bold ${accent.numberText}`}>
              {test.numberLabel} · {test.titleOdia}
            </p>
            <p className="truncate text-xs text-slate-600">
              {student.name} · Roll {student.rollNo}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-800 tabular-nums sm:text-sm"
              aria-label={`Elapsed time ${formatDuration(elapsedSeconds)}`}
            >
              <Clock className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              <span>{formatDuration(elapsedSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={() => setMobilePaletteOpen((prev) => !prev)}
              aria-expanded={mobilePaletteOpen}
              aria-label="Toggle question navigator palette"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 lg:hidden"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                {answeredCount}/{totalQuestions}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="inline-flex min-h-10 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-emerald-700 sm:px-4 sm:text-sm"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ଦାଖଲ କରନ୍ତୁ</span>
            </button>
          </div>
        </div>
        {/* Subtle progress bar */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className={`h-full transition-all duration-200 ${accent.progressFill}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main 2-Zone Exam Workspace */}
      <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        {/* Mobile Collapsible Palette */}
        {mobilePaletteOpen && (
          <div className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:hidden">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-bold text-slate-900">
                ପ୍ରଶ୍ନ ତାଲିକା ({answeredCount}/{totalQuestions} ଉତ୍ତର ଦିଆଯାଇଛି)
              </p>
              <button
                type="button"
                onClick={() => setMobilePaletteOpen(false)}
                aria-label="Close question palette"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="grid max-h-60 grid-cols-6 gap-2 overflow-y-auto pr-1 sm:grid-cols-10">
              {test.questions.map((q, idx) => {
                const isCurr = idx === currentIndex;
                const isAns = typeof answers[q.id] === 'number';
                const isFlg = Boolean(flagged[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setMobilePaletteOpen(false);
                    }}
                    aria-label={`Question ${idx + 1}${isAns ? ', answered' : ', unanswered'}${isFlg ? ', marked for review' : ''}`}
                    className={`flex h-10 items-center justify-center rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors ${
                      isCurr
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : isFlg
                          ? 'border-amber-400 bg-amber-50 text-amber-900'
                          : isAns
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {idx + 1}
                    {isFlg ? '★' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Question Card (Left 8 cols) */}
          <section className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <div className={`h-1.5 w-full ${accent.topBar}`} />
              <div className="p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                  <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    ପ୍ରଶ୍ନ {currentIndex + 1} / {totalQuestions}
                  </span>
                  <div className="flex items-center gap-2">
                    {currentQuestion.chapterRef && (
                      <span className="text-slate-500">{currentQuestion.chapterRef} · 1 ମାର୍କ</span>
                    )}
                    {isFlagged && (
                      <span className="font-semibold text-amber-700">★ ପୁନଃବିଚାର ପାଇଁ ଚିହ୍ନିତ</span>
                    )}
                  </div>
                </div>

                <h1 className="mt-4 text-lg font-bold leading-relaxed text-slate-900 sm:text-xl">
                  {currentQuestion.questionOdia}
                </h1>

                {/* 4 Option Buttons */}
                <div
                  role="group"
                  aria-label={`Options for Question ${currentIndex + 1}`}
                  className="mt-6 space-y-3"
                >
                  {currentQuestion.options.map((optText, optIdx) => {
                    const isSelected = selectedOption === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectOption(optIdx)}
                        className={`flex min-h-14 w-full items-center gap-3.5 rounded-xl border-2 px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                          isSelected
                            ? 'border-sky-600 bg-sky-50/90 text-slate-900 shadow-xs'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-slate-50'
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                            isSelected
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {ODIA_OPTION_LABELS[optIdx]}
                        </span>
                        <span className="flex-1 text-base font-medium leading-relaxed">
                          {optText}
                        </span>
                        {isSelected && (
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-white">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Secondary Question Tools */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleFlag}
                      className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        isFlagged
                          ? 'border-amber-300 bg-amber-50 text-amber-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isFlagged ? 'ଚିହ୍ନ ହଟାନ୍ତୁ' : 'ପୁନଃବିଚାର'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleClearSelection}
                      disabled={selectedOption === null}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>ଉତ୍ତର ହଟାନ୍ତୁ</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowExitModal(true)}
                    className="min-h-10 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700"
                  >
                    ପରୀକ୍ଷା ବନ୍ଦ କରନ୍ତୁ
                  </button>
                </div>

                {/* Primary Prev / Next Controls */}
                <div className="mt-5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrentIndex((idx) => Math.max(0, idx - 1))}
                    disabled={currentIndex === 0}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>ପୂର୍ବ ପ୍ରଶ୍ନ</span>
                  </button>

                  {currentIndex < totalQuestions - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentIndex((idx) => Math.min(totalQuestions - 1, idx + 1))
                      }
                      className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors ${accent.buttonBg}`}
                    >
                      <span>ପରବର୍ତ୍ତୀ ପ୍ରଶ୍ନ</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowSubmitModal(true)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>ପରୀକ୍ଷା ଦାଖଲ କରନ୍ତୁ</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Desktop Question Navigator Sidebar (Right 4 cols) */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">ପ୍ରଶ୍ନ ତାଲିକା (Question Map)</h2>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  {answeredCount}/{totalQuestions}
                </span>
              </div>

              <div className="mt-4 grid max-h-[300px] grid-cols-5 gap-2 overflow-y-auto pr-1">
                {test.questions.map((q, idx) => {
                  const isCurr = idx === currentIndex;
                  const isAns = typeof answers[q.id] === 'number';
                  const isFlg = Boolean(flagged[q.id]);

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Go to Question ${idx + 1}${isAns ? ', answered' : ', unanswered'}${isFlg ? ', marked for review' : ''}`}
                      className={`flex h-10 items-center justify-center rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors ${
                        isCurr
                          ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                          : isFlg
                            ? 'border-amber-400 bg-amber-50 text-amber-900 hover:bg-amber-100'
                            : isAns
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {idx + 1}
                      {isFlg ? '★' : ''}
                    </button>
                  );
                })}
              </div>

              {/* Dual-coded legend */}
              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded border border-emerald-300 bg-emerald-50 font-bold text-emerald-700">
                    ✓
                  </span>
                  <span className="tabular-nums">ଉତ୍ତର ଦିଆଯାଇଛି ({answeredCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded border border-slate-200 bg-slate-50 font-bold text-slate-500">
                    –
                  </span>
                  <span className="tabular-nums">ବାକି ଅଛି ({unansweredCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded border border-amber-400 bg-amber-50 font-bold text-amber-800">
                    ★
                  </span>
                  <span className="tabular-nums">ପୁନଃବିଚାର ({flaggedCount})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-sky-600 font-bold text-white">
                    {currentIndex + 1}
                  </span>
                  <span>ବର୍ତ୍ତମାନ ପ୍ରଶ୍ନ</span>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">
                  ବିଦ୍ୟାଳୟ: <strong className="text-slate-700">{student.schoolName}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>ପରୀକ୍ଷା ଦାଖଲ କରନ୍ତୁ</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Submit Confirmation Dialog */}
      {showSubmitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-confirm-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 id="submit-confirm-title" className="text-xl font-bold text-slate-900">
              ପରୀକ୍ଷା ଦାଖଲ କରିବାକୁ ନିଶ୍ଚିତ କି?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              ଦାଖଲ କରିବା ପରେ ତୁରନ୍ତ ତୁମର ରିପୋର୍ଟ କାର୍ଡ ଓ ସମ୍ପୂର୍ଣ୍ଣ ସଠିକ୍ ଉତ୍ତର ତାଲିକା ଦେଖାଯିବ।
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-4 text-center tabular-nums">
              <div>
                <p className="font-mono text-xl font-bold text-emerald-700">{answeredCount}</p>
                <p className="text-xs font-medium text-slate-600">ଉତ୍ତର ଦିଆଯାଇଛି</p>
              </div>
              <div>
                <p className="font-mono text-xl font-bold text-slate-700">{unansweredCount}</p>
                <p className="text-xs font-medium text-slate-600">ବାକି ଅଛି</p>
              </div>
              <div>
                <p className="font-mono text-xl font-bold text-amber-700">{flaggedCount}</p>
                <p className="text-xs font-medium text-slate-600">ପୁନଃବିଚାର</p>
              </div>
            </div>

            {unansweredCount > 0 && (
              <p className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs font-medium text-amber-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                <span>
                  ତୁମେ {unansweredCount}ଟି ପ୍ରଶ୍ନର ଉତ୍ତର ଦେଇନାହଁ। ଚାହିଁଲେ ଫେରିଯାଇ ସେଗୁଡ଼ିକର ଉତ୍ତର
                  ଦେଇପାରିବ।
                </span>
              </p>
            )}

            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                ପୁଣି ଦେଖନ୍ତୁ
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>ନିଶ୍ଚିତ ଦାଖଲ କରନ୍ତୁ</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Dialog */}
      {showExitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-confirm-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 id="exit-confirm-title" className="text-lg font-bold text-slate-900">
              ପରୀକ୍ଷା ବନ୍ଦ କରିବାକୁ ଚାହୁଁଛ କି?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              ବର୍ତ୍ତମାନ ବାହାରିଗଲେ ତୁମର ବର୍ତ୍ତମାନର ଉତ୍ତରଗୁଡ଼ିକ ସଞ୍ଚିତ ହେବ ନାହିଁ।
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="min-h-11 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                ପରୀକ୍ଷା ଜାରି ରଖନ୍ତୁ
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExitModal(false);
                  onExitExam();
                }}
                className="min-h-11 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-700"
              >
                ହଁ, ବାହାରିଯାଆନ୍ତୁ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
