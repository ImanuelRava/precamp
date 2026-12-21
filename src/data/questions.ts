import { PAPER_A_QUESTIONS } from './paperA';
import { PAPER_B_QUESTIONS } from './paperB';
import { PAPER_C_QUESTIONS } from './paperC';
import { PAPER_D_QUESTIONS } from './paperD';
import { PAPER_E_QUESTIONS } from './paperE';
import { PAPER_F_QUESTIONS } from './paperF';
import type { PaperCode, Question } from '../types';

export const QUESTION_BANK: Question[] = [
  ...PAPER_A_QUESTIONS,
  ...PAPER_B_QUESTIONS,
  ...PAPER_C_QUESTIONS,
  ...PAPER_D_QUESTIONS,
  ...PAPER_E_QUESTIONS,
  ...PAPER_F_QUESTIONS,
];

export function getQuestionsByPaper(paper: PaperCode): Question[] {
  return QUESTION_BANK.filter((q) => q.paper === paper);
}
