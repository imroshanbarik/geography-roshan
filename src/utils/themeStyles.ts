import type { AccentTheme, GradeInfo } from '../types/exam';

export interface AccentStyleSet {
  topBar: string;
  softSurface: string;
  borderHover: string;
  numberText: string;
  iconBg: string;
  iconColor: string;
  buttonBg: string;
  progressFill: string;
}

export const ACCENT_STYLES: Record<AccentTheme, AccentStyleSet> = {
  sky: {
    topBar: 'bg-sky-600',
    softSurface: 'bg-sky-50',
    borderHover: 'hover:border-sky-300',
    numberText: 'text-sky-700',
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-700',
    buttonBg: 'bg-sky-600 hover:bg-sky-700 text-white',
    progressFill: 'bg-sky-600',
  },
  amber: {
    topBar: 'bg-amber-600',
    softSurface: 'bg-amber-50',
    borderHover: 'hover:border-amber-300',
    numberText: 'text-amber-800',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-700',
    buttonBg: 'bg-amber-600 hover:bg-amber-700 text-white',
    progressFill: 'bg-amber-600',
  },
  teal: {
    topBar: 'bg-teal-600',
    softSurface: 'bg-teal-50',
    borderHover: 'hover:border-teal-300',
    numberText: 'text-teal-700',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-700',
    buttonBg: 'bg-teal-600 hover:bg-teal-700 text-white',
    progressFill: 'bg-teal-600',
  },
  indigo: {
    topBar: 'bg-indigo-600',
    softSurface: 'bg-indigo-50',
    borderHover: 'hover:border-indigo-300',
    numberText: 'text-indigo-700',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-700',
    buttonBg: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    progressFill: 'bg-indigo-600',
  },
  emerald: {
    topBar: 'bg-emerald-600',
    softSurface: 'bg-emerald-50',
    borderHover: 'hover:border-emerald-300',
    numberText: 'text-emerald-700',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-700',
    buttonBg: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    progressFill: 'bg-emerald-600',
  },
  rose: {
    topBar: 'bg-rose-600',
    softSurface: 'bg-rose-50',
    borderHover: 'hover:border-rose-300',
    numberText: 'text-rose-700',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-700',
    buttonBg: 'bg-rose-600 hover:bg-rose-700 text-white',
    progressFill: 'bg-rose-600',
  },
  violet: {
    topBar: 'bg-violet-600',
    softSurface: 'bg-violet-50',
    borderHover: 'hover:border-violet-300',
    numberText: 'text-violet-700',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-700',
    buttonBg: 'bg-violet-600 hover:bg-violet-700 text-white',
    progressFill: 'bg-violet-600',
  },
  orange: {
    topBar: 'bg-orange-600',
    softSurface: 'bg-orange-50',
    borderHover: 'hover:border-orange-300',
    numberText: 'text-orange-700',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-700',
    buttonBg: 'bg-orange-600 hover:bg-orange-700 text-white',
    progressFill: 'bg-orange-600',
  },
  blue: {
    topBar: 'bg-blue-700',
    softSurface: 'bg-blue-50',
    borderHover: 'hover:border-blue-300',
    numberText: 'text-blue-700',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-700',
    buttonBg: 'bg-blue-700 hover:bg-blue-800 text-white',
    progressFill: 'bg-blue-700',
  },
};

export const GRADE_TONE_STYLES: Record<
  GradeInfo['tone'],
  { surface: string; border: string; text: string; ring: string }
> = {
  emerald: {
    surface: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-800',
    ring: 'text-emerald-700',
  },
  sky: {
    surface: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-800',
    ring: 'text-sky-700',
  },
  indigo: {
    surface: 'bg-indigo-50',
    border: 'border-indigo-200',
    text: 'text-indigo-800',
    ring: 'text-indigo-700',
  },
  amber: {
    surface: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-900',
    ring: 'text-amber-700',
  },
  orange: {
    surface: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-900',
    ring: 'text-orange-700',
  },
  rose: {
    surface: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-800',
    ring: 'text-rose-700',
  },
};
