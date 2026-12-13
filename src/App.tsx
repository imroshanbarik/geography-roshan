import { useEffect, useState } from 'react';
import { CHAPTER_TESTS, CREATOR_INFO, findTestById } from './data/index';
import type { GeographyTest, SavedAttempt, StudentInfo } from './types/exam';
import { evaluateExam } from './utils/examLogic';
import {
  loadLastStudent,
  loadSavedAttempts,
  saveAttemptsList,
  saveLastStudent,
} from './utils/storage';
import { ExamView } from './components/ExamView';
import { HomeView } from './components/HomeView';
import { Navbar, type AppScreen } from './components/Navbar';
import { ReportCardView } from './components/ReportCardView';
import { SavedScoresView } from './components/SavedScoresView';
import { StudentEntryModal } from './components/StudentEntryModal';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [attempts, setAttempts] = useState<SavedAttempt[]>(() => loadSavedAttempts());
  const [lastStudent, setLastStudent] = useState<StudentInfo | null>(() => loadLastStudent());

  // Selected test awaiting student validation modal
  const [pendingTest, setPendingTest] = useState<GeographyTest | null>(null);

  // Active exam state
  const [activeTest, setActiveTest] = useState<GeographyTest | null>(null);
  const [activeStudent, setActiveStudent] = useState<StudentInfo | null>(null);

  // Active report card state
  const [viewingAttempt, setViewingAttempt] = useState<SavedAttempt | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [screen, viewingAttempt?.id]);

  const handleNavigateHome = (sectionId?: string) => {
    setScreen('home');
    setViewingAttempt(null);
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const handleRequestStartTest = (test: GeographyTest) => {
    setPendingTest(test);
  };

  const handleConfirmStudentStart = (student: StudentInfo) => {
    if (!pendingTest) return;
    saveLastStudent(student);
    setLastStudent(student);
    setActiveTest(pendingTest);
    setActiveStudent(student);
    setPendingTest(null);
    setScreen('exam');
  };

  const handleSubmitExam = (answers: Record<string, number | null>, durationSeconds: number) => {
    if (!activeTest || !activeStudent) return;
    const { attempt } = evaluateExam(activeTest, activeStudent, answers, durationSeconds);
    const updated = [attempt, ...attempts];
    setAttempts(updated);
    saveAttemptsList(updated);
    setViewingAttempt(attempt);
    setActiveTest(null);
    setActiveStudent(null);
    setScreen('report');
  };

  const handleViewSavedReport = (attempt: SavedAttempt) => {
    setViewingAttempt(attempt);
    setScreen('report');
  };

  const handleDeleteAttempt = (attemptId: string) => {
    const updated = attempts.filter((a) => a.id !== attemptId);
    setAttempts(updated);
    saveAttemptsList(updated);
  };

  const handleClearAllAttempts = () => {
    setAttempts([]);
    saveAttemptsList([]);
  };

  const reportTest = viewingAttempt ? findTestById(viewingAttempt.testId) : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {screen !== 'exam' && (
        <Navbar
          currentScreen={screen}
          savedCount={attempts.length}
          onNavigateHome={handleNavigateHome}
          onNavigateHistory={() => setScreen('history')}
          onStartQuickTest={() => handleRequestStartTest(CHAPTER_TESTS[0])}
        />
      )}

      <div className="flex-1">
        {screen === 'home' && (
          <HomeView
            attempts={attempts}
            onSelectTest={handleRequestStartTest}
            onOpenHistory={() => setScreen('history')}
          />
        )}

        {screen === 'exam' && activeTest && activeStudent && (
          <ExamView
            test={activeTest}
            student={activeStudent}
            onSubmitExam={handleSubmitExam}
            onExitExam={() => {
              setActiveTest(null);
              setActiveStudent(null);
              setScreen('home');
            }}
          />
        )}

        {screen === 'report' && viewingAttempt && reportTest && (
          <ReportCardView
            attempt={viewingAttempt}
            test={reportTest}
            onRetakeTest={handleRequestStartTest}
            onOpenHistory={() => setScreen('history')}
            onBackHome={() => handleNavigateHome()}
          />
        )}

        {screen === 'history' && (
          <SavedScoresView
            attempts={attempts}
            onViewReportCard={handleViewSavedReport}
            onDeleteAttempt={handleDeleteAttempt}
            onClearAllAttempts={handleClearAllAttempts}
            onBackHome={() => handleNavigateHome()}
          />
        )}
      </div>

      {/* Quiet, Dignified Footer */}
      {screen !== 'exam' && (
        <footer className="no-print border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="min-w-0">
              <p className="font-bold text-slate-900">
                ନବମ ଶ୍ରେଣୀ ଭୂଗୋଳ ପରୀକ୍ଷା · Class 9 Geography (Odia Medium)
              </p>
              <p className="mt-1 text-xs text-slate-700">
                {CREATOR_INFO.roleOdia}:{' '}
                <span className="font-odia font-semibold text-slate-900">
                  {CREATOR_INFO.nameOdia}
                </span>{' '}
                ({CREATOR_INFO.nameEnglish}) ·{' '}
                <span className="font-semibold text-sky-800">{CREATOR_INFO.designation}</span>
              </p>
              <p className="mt-0.5 break-words font-odia text-xs leading-relaxed text-slate-600">
                {CREATOR_INFO.schoolNameOdia}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
              <button
                type="button"
                onClick={() => handleNavigateHome('chapters-section')}
                className="hover:text-sky-700"
              >
                ଅଧ୍ୟାୟ ପରୀକ୍ଷା
              </button>
              <button
                type="button"
                onClick={() => handleNavigateHome('model-sets-section')}
                className="hover:text-sky-700"
              >
                ମଡେଲ୍ ସେଟ୍
              </button>
              <button
                type="button"
                onClick={() => setScreen('history')}
                className="hover:text-sky-700"
              >
                ମୋ ଫଳାଫଳ
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Student Validation Modal triggered before every test */}
      {pendingTest && (
        <StudentEntryModal
          test={pendingTest}
          lastStudent={lastStudent}
          onCancel={() => setPendingTest(null)}
          onConfirmStart={handleConfirmStudentStart}
        />
      )}
    </div>
  );
}
