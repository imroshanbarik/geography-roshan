import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, BookOpen, Clock, UserCheck, X } from 'lucide-react';
import type { GeographyTest, StudentInfo, ValidationErrors } from '../types/exam';
import { normalizeStudentInfo, validateStudentInfo } from '../utils/examLogic';
import { ACCENT_STYLES } from '../utils/themeStyles';

interface StudentEntryModalProps {
  test: GeographyTest;
  lastStudent: StudentInfo | null;
  onCancel: () => void;
  onConfirmStart: (student: StudentInfo) => void;
}

export function StudentEntryModal({
  test,
  lastStudent,
  onCancel,
  onConfirmStart,
}: StudentEntryModalProps) {
  const [name, setName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const accent = ACCENT_STYLES[test.accent];

  useEffect(() => {
    nameInputRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  const revalidateIfNeeded = (next: StudentInfo) => {
    if (submittedOnce) {
      setErrors(validateStudentInfo(next));
    }
  };

  const handleFillPrevious = () => {
    if (!lastStudent) return;
    setName(lastStudent.name);
    setSchoolName(lastStudent.schoolName);
    setRollNo(lastStudent.rollNo);
    setErrors({});
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmittedOnce(true);

    const candidate: StudentInfo = { name, schoolName, rollNo };
    const validation = validateStudentInfo(candidate);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    onConfirmStart(normalizeStudentInfo(candidate));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className={`h-2 w-full ${accent.topBar}`} />

        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className={`text-xs font-semibold ${accent.numberText}`}>
                {test.numberLabel} · {test.titleEnglish}
              </p>
              <h2
                id="student-modal-title"
                className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl"
              >
                {test.titleOdia}
              </h2>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {test.questions.length} ପ୍ରଶ୍ନ · {test.questions.length} ମାର୍କ
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  ସୁପାରିଶ ସମୟ: {test.recommendedMinutes} ମିନିଟ୍
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={onCancel}
              aria-label="Close student details modal"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
            <p className="text-sm font-semibold text-slate-800">
              ପରୀକ୍ଷା ପୂର୍ବରୁ ତୁମର ବିବରଣୀ ପୂରଣ କରନ୍ତୁ
            </p>
            {lastStudent && (
              <button
                type="button"
                onClick={handleFillPrevious}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-100"
              >
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                ପୂର୍ବ ବିବରଣୀ ଭରନ୍ତୁ
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="student-name-input"
                className="block text-sm font-semibold text-slate-800"
              >
                ଛାତ୍ର/ଛାତ୍ରୀଙ୍କ ନାମ (Student Name) <span className="text-rose-600">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="student-name-input"
                name="studentName"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  const val = e.target.value;
                  setName(val);
                  revalidateIfNeeded({ name: val, schoolName, rollNo });
                }}
                placeholder="ଯଥା: ରୋଶନ ବାରିକ"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'student-name-error' : undefined}
                className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.name
                    ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-300 bg-white focus:border-sky-500 focus:ring-sky-200'
                }`}
              />
              {errors.name && (
                <p
                  id="student-name-error"
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-rose-700"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="student-school-input"
                className="block text-sm font-semibold text-slate-800"
              >
                ବିଦ୍ୟାଳୟର ନାମ (School Name) <span className="text-rose-600">*</span>
              </label>
              <input
                id="student-school-input"
                name="schoolName"
                type="text"
                autoComplete="organization"
                value={schoolName}
                onChange={(e) => {
                  const val = e.target.value;
                  setSchoolName(val);
                  revalidateIfNeeded({ name, schoolName: val, rollNo });
                }}
                placeholder="ଯଥା: ଶିବତଲା ପଞ୍ଚାୟତ ଉଚ୍ଚ ବିଦ୍ୟାଳୟ"
                aria-invalid={Boolean(errors.schoolName)}
                aria-describedby={errors.schoolName ? 'student-school-error' : undefined}
                className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.schoolName
                    ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-300 bg-white focus:border-sky-500 focus:ring-sky-200'
                }`}
              />
              {errors.schoolName && (
                <p
                  id="student-school-error"
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-rose-700"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.schoolName}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="student-roll-input"
                className="block text-sm font-semibold text-slate-800"
              >
                ରୋଲ୍ ନମ୍ବର (Roll No.) <span className="text-rose-600">*</span>
              </label>
              <input
                id="student-roll-input"
                name="rollNo"
                type="text"
                value={rollNo}
                onChange={(e) => {
                  const val = e.target.value;
                  setRollNo(val);
                  revalidateIfNeeded({ name, schoolName, rollNo: val });
                }}
                placeholder="ଯଥା: 14 କିମ୍ବା 9A-14"
                aria-invalid={Boolean(errors.rollNo)}
                aria-describedby={errors.rollNo ? 'student-roll-error' : undefined}
                className={`mt-1.5 block w-full rounded-xl border px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.rollNo
                    ? 'border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-slate-300 bg-white focus:border-sky-500 focus:ring-sky-200'
                }`}
              />
              {errors.rollNo && (
                <p
                  id="student-roll-error"
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-rose-700"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.rollNo}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onCancel}
                className="min-h-11 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                ବାତିଲ୍ କରନ୍ତୁ
              </button>
              <button
                type="submit"
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-colors ${accent.buttonBg}`}
              >
                <span>ପରୀକ୍ଷା ଆରମ୍ଭ କରନ୍ତୁ</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
