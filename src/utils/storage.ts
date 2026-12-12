import type { SavedAttempt, StudentInfo } from '../types/exam';

export const ATTEMPTS_STORAGE_KEY = 'roshan_barik_class9_geo_attempts_v1';
export const LAST_STUDENT_STORAGE_KEY = 'roshan_barik_class9_geo_last_student_v1';

export function parseAttempts(rawJson: string | null): SavedAttempt[] {
  if (!rawJson) return [];
  try {
    const parsed = JSON.parse(rawJson);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is SavedAttempt =>
          Boolean(item) &&
          typeof item.id === 'string' &&
          typeof item.testId === 'string' &&
          typeof item.percentage === 'number' &&
          item.student &&
          typeof item.student.name === 'string' &&
          typeof item.student.schoolName === 'string' &&
          typeof item.student.rollNo === 'string'
      )
      .sort((a, b) => new Date(b.submittedAtIso).getTime() - new Date(a.submittedAtIso).getTime());
  } catch {
    return [];
  }
}

export function serializeAttempts(attempts: SavedAttempt[]): string {
  return JSON.stringify(attempts);
}

export function loadSavedAttempts(): SavedAttempt[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  return parseAttempts(window.localStorage.getItem(ATTEMPTS_STORAGE_KEY));
}

export function saveAttemptsList(attempts: SavedAttempt[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(ATTEMPTS_STORAGE_KEY, serializeAttempts(attempts));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function loadLastStudent(): StudentInfo | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(LAST_STUDENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.name === 'string' &&
      typeof parsed.schoolName === 'string' &&
      typeof parsed.rollNo === 'string'
    ) {
      return {
        name: parsed.name,
        schoolName: parsed.schoolName,
        rollNo: parsed.rollNo,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveLastStudent(student: StudentInfo): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(LAST_STUDENT_STORAGE_KEY, JSON.stringify(student));
  } catch {
    // Ignore storage quota issues gracefully
  }
}
