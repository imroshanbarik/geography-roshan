import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileCheck2,
  Globe2,
  GraduationCap,
  Layers,
  Mountain,
  Search,
  Trees,
  Users,
  Waves,
  CloudSun,
} from 'lucide-react';
import { ALL_TESTS, CHAPTER_TESTS, CREATOR_INFO, MODEL_SET_TESTS } from '../data/index';
import type { GeographyTest, SavedAttempt } from '../types/exam';
import { getBestScoreByTestId } from '../utils/examLogic';
import { ACCENT_STYLES } from '../utils/themeStyles';
import { TeacherEmblem } from './TeacherEmblem';

const HERO_ART_URL = '/src/assets/images/hero_geography_atlas_1797045785839.jpg';

interface HomeViewProps {
  attempts: SavedAttempt[];
  onSelectTest: (test: GeographyTest) => void;
  onOpenHistory: () => void;
}

type CatalogFilter = 'all' | 'chapter' | 'model-set';

function TestIcon({ testId, className }: { testId: string; className?: string }) {
  if (testId.startsWith('ch-1')) return <Globe2 className={className} aria-hidden="true" />;
  if (testId.startsWith('ch-2')) return <Mountain className={className} aria-hidden="true" />;
  if (testId.startsWith('ch-3')) return <Waves className={className} aria-hidden="true" />;
  if (testId.startsWith('ch-4')) return <CloudSun className={className} aria-hidden="true" />;
  if (testId.startsWith('ch-5')) return <Trees className={className} aria-hidden="true" />;
  if (testId.startsWith('ch-6')) return <Users className={className} aria-hidden="true" />;
  return <BookMarked className={className} aria-hidden="true" />;
}

export function HomeView({ attempts, onSelectTest, onOpenHistory }: HomeViewProps) {
  const [filter, setFilter] = useState<CatalogFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const bestScores = useMemo(() => getBestScoreByTestId(attempts), [attempts]);

  const totalQuestionCount = useMemo(
    () => ALL_TESTS.reduce((sum, item) => sum + item.questions.length, 0),
    []
  );

  const matchesSearch = (test: GeographyTest) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      test.titleOdia.toLowerCase().includes(q) ||
      test.titleEnglish.toLowerCase().includes(q) ||
      test.subtitleOdia.toLowerCase().includes(q) ||
      test.numberLabel.toLowerCase().includes(q)
    );
  };

  const filteredChapters = useMemo(() => {
    if (filter === 'model-set') return [];
    return CHAPTER_TESTS.filter(matchesSearch);
  }, [filter, searchQuery]);

  const filteredModelSets = useMemo(() => {
    if (filter === 'chapter') return [];
    return MODEL_SET_TESTS.filter(matchesSearch);
  }, [filter, searchQuery]);

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6 sm:pt-10">
      {/* Hero Section — Balanced 2-column split */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-sky-100 bg-gradient-to-br from-white via-sky-50/50 to-indigo-50/40 p-6 shadow-xs sm:p-9 lg:col-span-7">
          <div>
            <p className="text-sm font-semibold text-sky-700">
              {CREATOR_INFO.curriculumOdia}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem]">
              ନବମ ଶ୍ରେଣୀ ଭୂଗୋଳ ଅଧ୍ୟାୟ ପରୀକ୍ଷା ଓ ମଡେଲ୍ ସେଟ୍
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              ପ୍ରତ୍ୟେକ ଅଧ୍ୟାୟର ୪-ବିକଳ୍ପ MCQ ଅଭ୍ୟାସ ଏବଂ ପାଠ୍ୟପୁସ୍ତକ ଆଧାରିତ ସମ୍ପୂର୍ଣ୍ଣ ମଡେଲ୍ ସେଟ୍।
              ପରୀକ୍ଷା ଶେଷରେ ସଠିକ୍ ଉତ୍ତର ତାଲିକା ସହିତ ତୁରନ୍ତ ପ୍ରିଣ୍ଟ-ଯୋଗ୍ୟ ରିପୋର୍ଟ କାର୍ଡ ପାଆନ୍ତୁ।
            </p>

            {/* Creator & Teacher Identity Line */}
            <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 sm:items-center">
              <TeacherEmblem size="sm" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-sky-700">
                  {CREATOR_INFO.roleOdia} · {CREATOR_INFO.roleEnglish} ({CREATOR_INFO.designation})
                </p>
                <p className="mt-0.5 text-base font-bold leading-snug text-slate-900">
                  <span className="font-odia">{CREATOR_INFO.nameOdia}</span>{' '}
                  <span className="font-semibold text-sky-800">({CREATOR_INFO.nameEnglish})</span>
                </p>
                <p className="mt-0.5 break-words font-odia text-xs font-medium leading-relaxed text-slate-600">
                  {CREATOR_INFO.schoolNameOdia}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectTest(CHAPTER_TESTS[0])}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>ଅଧ୍ୟାୟ ୧ ପରୀକ୍ଷା ଦିଅନ୍ତୁ</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenHistory}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-300 hover:bg-sky-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Award className="h-4 w-4 text-amber-600" aria-hidden="true" />
              <span>ମୋ ସଞ୍ଚିତ ଫଳାଫଳ ({attempts.length})</span>
            </button>
          </div>
        </div>

        {/* Hero Visual Panel */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-sky-100 lg:col-span-5">
          {!heroImgFailed ? (
            <img
              src={HERO_ART_URL}
              alt="Colourful illustration of Indian geography with Himalayan mountains, winding rivers, lush forests, compass, and open atlas"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-64 w-full object-cover sm:h-80 lg:h-full"
            />
          ) : (
            <div className="flex h-64 w-full flex-col items-center justify-center bg-gradient-to-br from-sky-500 via-teal-500 to-emerald-500 p-8 text-center text-white sm:h-80 lg:h-full">
              <Compass className="h-16 w-16 opacity-90" aria-hidden="true" />
              <p className="mt-4 text-xl font-bold">ନବମ ଶ୍ରେଣୀ ଭୂଗୋଳ</p>
              <p className="mt-1 text-sm text-sky-50">Class 9 Geography Atlas Portal</p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent px-5 pb-5 pt-10 text-white">
            <p className="text-xs font-semibold text-sky-200">ଓଡ଼ିଆ ମାଧ୍ୟମ · Class 9 Geography</p>
            <p className="mt-0.5 text-sm font-bold">
              ସମସ୍ତ ୬ଟି ଅଧ୍ୟାୟ ଓ ୩ଟି ପୂର୍ଣ୍ଣାଙ୍ଗ ମଡେଲ୍ ସେଟ୍
            </p>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Curriculum Summary Strip */}
      <section
        aria-label="Portal Highlights"
        className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-4 sm:p-6"
      >
        <div>
          <p className="font-mono text-2xl font-bold text-sky-700 tabular-nums sm:text-3xl">
            {CHAPTER_TESTS.length}
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-800">ଅଧ୍ୟାୟ ପରୀକ୍ଷା</p>
          <p className="text-xs text-slate-500">Separate Chapter Tests</p>
        </div>
        <div>
          <p className="font-mono text-2xl font-bold text-violet-700 tabular-nums sm:text-3xl">
            {MODEL_SET_TESTS.length}
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-800">ପାଠ୍ୟପୁସ୍ତକ ମଡେଲ୍ ସେଟ୍</p>
          <p className="text-xs text-slate-500">Full Book Model Sets</p>
        </div>
        <div>
          <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums sm:text-3xl">
            {totalQuestionCount}
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-800">ଓଡ଼ିଆ MCQ ପ୍ରଶ୍ନ</p>
          <p className="text-xs text-slate-500">4-Option Questions &amp; Keys</p>
        </div>
        <div>
          <p className="font-mono text-2xl font-bold text-amber-700 tabular-nums sm:text-3xl">
            {attempts.length}
          </p>
          <p className="mt-1 text-sm font-semibold text-slate-800">ସଞ୍ଚିତ ରିପୋର୍ଟ କାର୍ଡ</p>
          <p className="text-xs text-slate-500">Saved Attempts on Device</p>
        </div>
      </section>

      {/* Interactive Filter Toolbar & Search */}
      <section className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter test categories"
          className="inline-flex rounded-xl bg-slate-200/75 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
              filter === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ସମସ୍ତ ({ALL_TESTS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'chapter'}
            onClick={() => setFilter('chapter')}
            className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
              filter === 'chapter'
                ? 'bg-white text-sky-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ଅଧ୍ୟାୟ ({CHAPTER_TESTS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'model-set'}
            onClick={() => setFilter('model-set')}
            className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors ${
              filter === 'model-set'
                ? 'bg-white text-violet-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ମଡେଲ୍ ସେଟ୍ ({MODEL_SET_TESTS.length})
          </button>
        </div>

        <div className="relative w-full sm:w-80">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="test-search-input" className="sr-only">
            Search chapters or model sets
          </label>
          <input
            id="test-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ଅଧ୍ୟାୟ ବା ବିଷୟ ଖୋଜନ୍ତୁ..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
        </div>
      </section>

      {/* Chapter-wise MCQ Tests Section */}
      {filteredChapters.length > 0 && (
        <section id="chapters-section" className="mt-10 scroll-mt-24">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                ଅଧ୍ୟାୟ ଭିତ୍ତିକ MCQ ପରୀକ୍ଷା
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Chapter-wise 4-Option MCQ Tests · ପ୍ରତ୍ୟେକ ଅଧ୍ୟାୟରୁ ୫୦ଟି ଲେଖାଏଁ ପାଠ୍ୟପୁସ୍ତକ ପ୍ରଶ୍ନ
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredChapters.map((test) => {
              const style = ACCENT_STYLES[test.accent];
              const best = bestScores[test.id];
              return (
                <article
                  key={test.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${style.borderHover}`}
                >
                  <div className={`h-1.5 w-full ${style.topBar}`} />
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className={`text-xs font-bold ${style.numberText}`}>
                          {test.numberLabel} · {test.titleEnglish}
                        </p>
                        <h3 className="mt-1.5 text-lg font-bold leading-snug text-slate-900">
                          {test.titleOdia}
                        </h3>
                      </div>
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconColor}`}
                      >
                        <TestIcon testId={test.id} className="h-5 w-5" />
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {test.subtitleOdia}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 tabular-nums">
                      <span>{test.questions.length} ପ୍ରଶ୍ନ</span>
                      <span aria-hidden="true">·</span>
                      <span>{test.questions.length} ମାର୍କ</span>
                      <span aria-hidden="true">·</span>
                      <span>{test.recommendedMinutes} ମିନିଟ୍</span>
                    </div>

                    {best && (
                      <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 tabular-nums">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        <span>
                          ସର୍ବୋଚ୍ଚ ସ୍କୋର: {best.correctCount}/{best.totalQuestions} ({best.percentage}%)
                        </span>
                      </div>
                    )}

                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={() => onSelectTest(test)}
                        aria-label={`${test.numberLabel}: ${test.titleOdia} ପରୀକ୍ଷା ଦିଅନ୍ତୁ`}
                        className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${style.buttonBg}`}
                      >
                        <span>{best ? 'ପୁଣି ପରୀକ୍ଷା ଦିଅନ୍ତୁ' : 'ପରୀକ୍ଷା ଦିଅନ୍ତୁ'}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Book-Based Model Sets Section */}
      {filteredModelSets.length > 0 && (
        <section id="model-sets-section" className="mt-14 scroll-mt-24">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                ପାଠ୍ୟପୁସ୍ତକ ଆଧାରିତ ମଡେଲ୍ ସେଟ୍
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Book-Based Model Sets in Odia · ଅର୍ଦ୍ଧବାର୍ଷିକ, ବାର୍ଷିକ ଓ ସମ୍ପୂର୍ଣ୍ଣ ପାଠ୍ୟକ୍ରମ ପରୀକ୍ଷା ପ୍ରସ୍ତୁତି
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {filteredModelSets.map((test) => {
              const style = ACCENT_STYLES[test.accent];
              const best = bestScores[test.id];
              return (
                <article
                  key={test.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${style.borderHover}`}
                >
                  <div className={`h-2 w-full ${style.topBar}`} />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className={`text-xs font-bold ${style.numberText}`}>
                          {test.numberLabel} · {test.titleEnglish}
                        </p>
                        <h3 className="mt-1.5 text-xl font-bold leading-snug text-slate-900">
                          {test.titleOdia}
                        </h3>
                      </div>
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconColor}`}
                      >
                        <Layers className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {test.descriptionOdia}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-600 tabular-nums">
                      <span>{test.questions.length} ପ୍ରଶ୍ନ</span>
                      <span aria-hidden="true">·</span>
                      <span>{test.questions.length} ମାର୍କ</span>
                      <span aria-hidden="true">·</span>
                      <span>{test.recommendedMinutes} ମିନିଟ୍</span>
                    </div>

                    {best && (
                      <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 tabular-nums">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                        <span>
                          ସର୍ବୋଚ୍ଚ ସ୍କୋର: {best.correctCount}/{best.totalQuestions} ({best.percentage}%)
                        </span>
                      </div>
                    )}

                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={() => onSelectTest(test)}
                        aria-label={`${test.numberLabel}: ${test.titleOdia} ଆରମ୍ଭ କରନ୍ତୁ`}
                        className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${style.buttonBg}`}
                      >
                        <span>{best ? 'ମଡେଲ୍ ସେଟ୍ ପୁଣି ଦିଅନ୍ତୁ' : 'ମଡେଲ୍ ସେଟ୍ ଆରମ୍ଭ କରନ୍ତୁ'}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {filteredChapters.length === 0 && filteredModelSets.length === 0 && (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-slate-400" aria-hidden="true" />
          <p className="mt-3 text-base font-bold text-slate-800">
            କୌଣସି ପରୀକ୍ଷା ମିଳିଲା ନାହିଁ (No matching tests found)
          </p>
          <p className="mt-1 text-sm text-slate-500">
            ଅନ୍ୟ ଶବ୍ଦ ଲେଖି ଖୋଜନ୍ତୁ କିମ୍ବା ଫିଲ୍ଟର ପରିବର୍ତ୍ତନ କରନ୍ତୁ।
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFilter('all');
            }}
            className="mt-4 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            ସମସ୍ତ ପରୀକ୍ଷା ଦେଖନ୍ତୁ
          </button>
        </div>
      )}

      {/* Teacher Spotlight & Student Exam Process */}
      <section
        id="teacher-section"
        className="mt-16 scroll-mt-24 overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-white to-sky-50/70 p-6 sm:p-9"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="flex items-start gap-4 sm:items-center">
              <TeacherEmblem size="lg" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-indigo-700">
                  {CREATOR_INFO.roleOdia} · {CREATOR_INFO.roleEnglish}
                </p>
                <h2 className="mt-1 font-odia text-2xl font-extrabold text-slate-900">
                  {CREATOR_INFO.nameOdia}
                </h2>
                <p className="text-sm font-semibold text-slate-700">
                  {CREATOR_INFO.nameEnglish}{' '}
                  <span className="text-indigo-700">· {CREATOR_INFO.designation}</span>
                </p>
                <p className="mt-1 break-words font-odia text-xs font-medium leading-relaxed text-slate-600">
                  {CREATOR_INFO.schoolNameOdia}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              “ପ୍ରିୟ ନବମ ଶ୍ରେଣୀ ଛାତ୍ରଛାତ୍ରୀମାନେ, ଭୂଗୋଳ ହେଉଛି ଆମ ପୃଥିବୀ ଓ ଦେଶକୁ ଜାଣିବାର ସୁନ୍ଦର
              ବିଜ୍ଞାନ। ପ୍ରତ୍ୟେକ ଅଧ୍ୟାୟର ପରୀକ୍ଷା ଦେଇ ନିଜର ଦୁର୍ବଳତା ଚିହ୍ନଟ କରନ୍ତୁ ଏବଂ ସଠିକ୍ ଉତ୍ତର
              ତାଲିକା ପଢ଼ି ପରୀକ୍ଷାରେ ଶ୍ରେଷ୍ଠ ପ୍ରଦର୍ଶନ କରନ୍ତୁ।”
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">୧. ଛାତ୍ର ପରିଚୟ ପୂରଣ</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                ପ୍ରତ୍ୟେକ ପରୀକ୍ଷା ପୂର୍ବରୁ ନିଜର ନାମ, ବିଦ୍ୟାଳୟର ନାମ ଓ ରୋଲ୍ ନମ୍ବର ସଠିକ୍ ଭାବେ ଲେଖନ୍ତୁ।
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">୨. ୪-ବିକଳ୍ପ MCQ ପରୀକ୍ଷା</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                ଓଡ଼ିଆ ପାଠ୍ୟପୁସ୍ତକରୁ ପ୍ରସ୍ତୁତ କ, ଖ, ଗ, ଘ ବିକଳ୍ପ ବାଛନ୍ତୁ ଓ ଯେକୌଣସି ପ୍ରଶ୍ନକୁ ପୁନଃବିଚାର କରନ୍ତୁ।
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <FileCheck2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">୩. ରିପୋର୍ଟ କାର୍ଡ ଓ ପ୍ରିଣ୍ଟ</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                ସମ୍ପୂର୍ଣ୍ଣ ସଠିକ୍ ଉତ୍ତର ତାଲିକା ସହିତ ତୁରନ୍ତ ରିପୋର୍ଟ କାର୍ଡ ପ୍ରିଣ୍ଟ କରନ୍ତୁ ଓ ଯେବେ ଚାହିଁବେ ଦେଖନ୍ତୁ।
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
