import type { StudentRecord } from '../types';

/**
 * Embedded Student Roster for SEAMO X Pre Camp.
 * Replace or extend this array with your official email list.
 * Each email is automatically matched (case-insensitive) and assigned
 * its specified paper (A–F) with a deterministic, student-specific question order.
 *
 * To lock an exact manual question sequence for any student, include `customQuestionIds`.
 */
export const EMBEDDED_ROSTER: StudentRecord[] = [
  // Paper A (Grades 1–2)
  {
    email: 'nina.tan@camp.edu',
    name: 'Nina Tan',
    paper: 'A',
    grade: 'Grade 2',
    cohort: 'Pre Camp Group 1',
    note: 'Take your time reading each picture and word problem carefully.',
  },
  {
    email: 'leo.chong@camp.edu',
    name: 'Leo Chong',
    paper: 'A',
    grade: 'Grade 1',
    cohort: 'Pre Camp Group 1',
  },

  // Paper B (Grades 3–4)
  {
    email: 'maya.lim@camp.edu',
    name: 'Maya Lim',
    paper: 'B',
    grade: 'Grade 4',
    cohort: 'Pre Camp Group 2',
    note: 'Focus on double-checking perimeter vs. area units before submitting.',
  },
  {
    email: 'ethan.wong@camp.edu',
    name: 'Ethan Wong',
    paper: 'B',
    grade: 'Grade 3',
    cohort: 'Pre Camp Group 2',
  },

  // Paper C (Grades 5–6)
  {
    email: 'aria.nguyen@camp.edu',
    name: 'Aria Nguyen',
    paper: 'C',
    grade: 'Grade 6',
    cohort: 'Pre Camp Group 3',
    note: 'Use scratch paper for divisibility and ratio tables.',
  },
  {
    email: 'lucas.ong@camp.edu',
    name: 'Lucas Ong',
    paper: 'C',
    grade: 'Grade 5',
    cohort: 'Pre Camp Group 3',
  },

  // Paper D (Grades 7–8)
  {
    email: 'chloe.santos@camp.edu',
    name: 'Chloe Santos',
    paper: 'D',
    grade: 'Grade 8',
    cohort: 'Pre Camp Group 4',
  },
  {
    email: 'ryan.putra@camp.edu',
    name: 'Ryan Putra',
    paper: 'D',
    grade: 'Grade 7',
    cohort: 'Pre Camp Group 4',
  },

  // Paper E (Grades 9–10)
  {
    email: 'hana.park@camp.edu',
    name: 'Hana Park',
    paper: 'E',
    grade: 'Grade 10',
    cohort: 'Pre Camp Group 5',
  },
  {
    email: 'daniel.lee@camp.edu',
    name: 'Daniel Lee',
    paper: 'E',
    grade: 'Grade 9',
    cohort: 'Pre Camp Group 5',
  },

  // Paper F (Grades 11–12)
  {
    email: 'sofia.chen@camp.edu',
    name: 'Sofia Chen',
    paper: 'F',
    grade: 'Grade 12',
    cohort: 'Pre Camp Group 6',
    note: 'Show clean modular and inequality checks on your rough sheet.',
  },
  {
    email: 'marcus.koh@camp.edu',
    name: 'Marcus Koh',
    paper: 'F',
    grade: 'Grade 11',
    cohort: 'Pre Camp Group 6',
  },
];
