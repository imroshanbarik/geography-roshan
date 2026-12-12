import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  FileText,
  Search,
  Trash2,
} from 'lucide-react';
import type { SavedAttempt, TestCategory } from '../types/exam';
import {
  computeStudentStats,
  formatDateReadable,
  formatDuration,
} from '../utils/examLogic';
import { GRADE_TONE_STYLES } from '../utils/themeStyles';

interface SavedScoresViewProps {
  attempts: SavedAttempt[];
  onViewReportCard: (attempt: SavedAttempt) => void;
  onDeleteAttempt: (attemptId: string) => void;
  onClearAllAttempts: () => void;
  onBackHome: () => void;
}

export function SavedScoresView({
  attempts,
  onViewReportCard,
  onDeleteAttempt,
  onClearAllAttempts,
  onBackHome,
}: SavedScoresViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | TestCategory>('all');
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const stats = useMemo(() => computeStudentStats(attempts), [attempts]);

  const filteredAttempts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return attempts.filter((att) => {
      if (categoryFilter !== 'all' && att.testCategory !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        att.student.name.toLowerCase().includes(q) ||
        att.student.schoolName.toLowerCase().includes(q) ||
        att.student.rollNo.toLowerCase().includes(q) ||
        att.testTitleOdia.toLowerCase().includes(q) ||
        att.testTitleEnglish.toLowerCase().includes(q)
      );
    });
  }, [attempts, categoryFilter, searchQuery]);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>ସମସ୍ତ ପରୀକ୍ଷାକୁ ଫେରନ୍ତୁ</span>
          </button>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            ମୋ ସଞ୍ଚିତ ଫଳାଫଳ (Saved Scores &amp; Report Cards)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            ତୁମେ ଦେଇଥିବା ସମସ୍ତ ଅଧ୍ୟାୟ ପରୀକ୍ଷା ଓ ମଡେଲ୍ ସେଟ୍‌ର ରିପୋର୍ଟ କାର୍ଡ ଯେକୌଣସି ସମୟରେ ଦେଖିପାରିବ।
          </p>
        </div>

        {attempts.length > 0 && (
          <div className="shrink-0">
            {!confirmClearAll ? (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ସବୁ ଲିଭାନ୍ତୁ</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 p-2">
                <span className="px-1 text-xs font-semibold text-rose-900">
                  ସମସ୍ତ ଫଳାଫଳ ଲିଭାଇବେ କି?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAllAttempts();
                    setConfirmClearAll(false);
                  }}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                >
                  ହଁ, ଲିଭାନ୍ତୁ
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  ନା
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Summary Stats Strip */}
      <section
        aria-label="Saved Score Statistics"
        className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-4 sm:p-6"
      >
        <div>
          <p className="font-mono text-2xl font-bold text-sky-700 tabular-nums sm:text-3xl">
            {stats.totalAttempts}
          </p>
          <p className="mt-1 text-xs font-semibold text-slate-700">ମୋଟ ପରୀକ୍ଷା (Total Tests)</p>
        </div>
        <div>
          <p className="font-mono text-2xl font-bold text-indigo-700 tabular-nums sm:text-3xl">
            {stats.averagePercentage}%
          </p>
          <p className="mt-1 text-xs font-semibold text-slate-700">ହାରାହାରି ସ୍କୋର (Average)</p>
        </div>
        <div>
          <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums sm:text-3xl">
            {stats.highestPercentage}%
          </p>
          <p className="mt-1 text-xs font-semibold text-slate-700">ସର୍ବୋଚ୍ଚ ସ୍କୋର (Highest)</p>
        </div>
        <div>
          <p className="font-mono text-2xl font-bold text-amber-700 tabular-nums sm:text-3xl">
            {stats.uniqueTestsCompleted} / 9
          </p>
          <p className="mt-1 text-xs font-semibold text-slate-700">ସମ୍ପୂର୍ଣ୍ଣ ଅଧ୍ୟାୟ / ସେଟ୍</p>
        </div>
      </section>

      {attempts.length === 0 ? (
        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-10 text-center sm:p-14">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
            <Award className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-slate-900">
            ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଫଳାଫଳ ସଞ୍ଚିତ ହୋଇନାହିଁ
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            ଯେକୌଣସି ଅଧ୍ୟାୟ ପରୀକ୍ଷା ବା ମଡେଲ୍ ସେଟ୍ ଦିଅନ୍ତୁ। ପରୀକ୍ଷା ଦାଖଲ କରିବା ମାତ୍ରେ ତୁମର ରିପୋର୍ଟ
            କାର୍ଡ ଏଠାରେ ସ୍ୱୟଂଚାଳିତ ଭାବେ ସଞ୍ଚିତ ହୋଇଯିବ।
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-sky-700"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>ପ୍ରଥମ ପରୀକ୍ଷା ଆରମ୍ଭ କରନ୍ତୁ</span>
          </button>
        </section>
      ) : (
        <>
          {/* Filter & Search Bar */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex rounded-xl bg-slate-200/75 p-1">
              {(
                [
                  { id: 'all', label: 'ସମସ୍ତ' },
                  { id: 'chapter', label: 'ଅଧ୍ୟାୟ' },
                  { id: 'model-set', label: 'ମଡେଲ୍ ସେଟ୍' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`min-h-9 shrink-0 whitespace-nowrap rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                    categoryFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-80">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <label htmlFor="history-search-input" className="sr-only">
                Search saved scores by student name, school, roll number, or chapter
              </label>
              <input
                id="history-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ନାମ, ରୋଲ୍ ନଂ ବା ଅଧ୍ୟାୟ ଖୋଜନ୍ତୁ..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </div>
          </div>

          {/* Saved Attempts List */}
          {filteredAttempts.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
              ଖୋଜିଥିବା ବିବରଣୀ ଅନୁସାରେ କୌଣସି ଫଳାଫଳ ମିଳିଲା ନାହିଁ।
            </div>
          ) : (
            <div className="mt-5 space-y-3.5">
              {filteredAttempts.map((att) => {
                const tone = GRADE_TONE_STYLES[att.grade.tone];
                return (
                  <article
                    key={att.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-sky-300 md:flex-row md:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-500">
                        <span className="text-sky-700">{att.testNumberLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatDateReadable(att.submittedAtIso)}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {formatDuration(att.durationSeconds)}
                        </span>
                      </div>
                      <h2 className="mt-1 text-lg font-bold text-slate-900">
                        {att.testTitleOdia}
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">
                        <strong className="font-semibold text-slate-800">{att.student.name}</strong>
                        <span aria-hidden="true"> · </span>
                        <span>{att.student.schoolName}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono tabular-nums">Roll {att.student.rollNo}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3 md:justify-end md:border-t-0 md:pt-0">
                      <div
                        className={`rounded-xl border px-3.5 py-2 text-right tabular-nums ${tone.surface} ${tone.border}`}
                      >
                        <p className="font-mono text-lg font-extrabold text-slate-900">
                          {att.correctCount}/{att.totalQuestions}{' '}
                          <span className={`text-sm font-bold ${tone.ring}`}>
                            ({att.percentage}%)
                          </span>
                        </p>
                        <p className={`text-xs font-bold ${tone.text}`}>
                          Grade {att.grade.code} · {att.grade.labelOdia}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onViewReportCard(att)}
                          aria-label={`View report card for ${att.student.name} — ${att.testTitleOdia}`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
                        >
                          <FileText className="h-4 w-4" aria-hidden="true" />
                          <span>ରିପୋର୍ଟ କାର୍ଡ</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteAttempt(att.id)}
                          aria-label={`Delete saved score for ${att.student.name} — ${att.testTitleOdia}`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </main>
  );
}
