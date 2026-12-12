import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { MODEL_SETS } from './modelSets';
import type { GeographyTest } from '../types/exam';

export const CHAPTER_TESTS: GeographyTest[] = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];
export const MODEL_SET_TESTS: GeographyTest[] = MODEL_SETS;
export const ALL_TESTS: GeographyTest[] = [...CHAPTER_TESTS, ...MODEL_SET_TESTS];

export const ODIA_OPTION_LABELS = ['କ', 'ଖ', 'ଗ', 'ଘ'] as const;

export const CREATOR_INFO = {
  nameEnglish: 'Roshan Barik',
  nameOdia: 'ରୋଶନ ବାରିକ',
  roleEnglish: 'Creator & Geography Teacher',
  roleOdia: 'ସୃଷ୍ଟିକର୍ତ୍ତା ଓ ଭୂଗୋଳ ଶିକ୍ଷକ',
  curriculumOdia: 'ନବମ ଶ୍ରେଣୀ ଭୂଗୋଳ — ଓଡ଼ିଶା ମାଧ୍ୟମିକ ଶିକ୍ଷା ପରିଷଦ (BSE) ପାଠ୍ୟକ୍ରମ',
  curriculumEnglish: 'Class 9 Geography · Odia Medium Textbook & Model Sets',
};

export function findTestById(testId: string): GeographyTest | undefined {
  return ALL_TESTS.find((t) => t.id === testId);
}
