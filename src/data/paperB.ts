import type { Question } from '../types';

/**
 * Paper B (Grades 3–4) — 40 AMC 8–Caliber Open-Ended Questions (Pure Numbers, No Algebra/Variables)
 * Tuned for Grades 3–4 with the exact requested syllabus (10 questions per field):
 *   1. Arithmetic (Digits, Operations, Efficient Summation / Telescoping, Operation Rules, Speed/Time/Rate)
 *   2. Number Theory (Parity, Divisibility, Remainders)
 *   3. Geometry (Angle Chasing, Area, Perimeter, Missing Cube) — every question includes an SVG figure
 *   4. Combinatorics (Systematic Counting, Venn Diagram, Path Finding)
 */
export const PAPER_B_QUESTIONS: Question[] = [
  /* ===================== 1. ARITHMETIC (10) ===================== */
  {
    id: 'B-AR-1',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Foundation',
    prompt:
      'Compute $$(2026^2 - 2024^2) \\div (2026 - 2024) - (1000^2 - 999^2).$$',
    answer: '$2051$',
    acceptedAnswers: ['2051'],
    answerHint: 'Enter a whole number',
    solution:
      'Use the difference of squares pattern (subtracting two squares equals their sum times their difference). For the first term, the difference cancels out, leaving $$2026 + 2024 = 4050.$$ For the second term, the difference is $1$, leaving $$1000 + 999 = 1999.$$ Subtracting gives $$4050 - 1999 = 2051.$$',
  },
  {
    id: 'B-AR-2',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Evaluate $$1^2 - 2^2 + 3^2 - 4^2 + \\cdots + 19^2 - 20^2 + 21^2.$$',
    answer: '$231$',
    acceptedAnswers: ['231'],
    answerHint: 'Enter a whole number',
    solution:
      'Keep $1^2 = 1$ aside and pair the rest: $$(3^2 - 2^2) + (5^2 - 4^2) + \\cdots + (21^2 - 20^2).$$ Each difference of consecutive squares equals the sum of the two bases, producing the evenly spaced sum $$1 + 5 + 9 + 13 + \\cdots + 41.$$ There are $11$ terms with average $(1 + 41) \\div 2 = 21$, so the sum is $$11 \\times 21 = 231.$$',
  },
  {
    id: 'B-AR-3',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Evaluate: $$21 \\times \\left(\\frac{2}{1 \\times 3} + \\frac{2}{3 \\times 5} + \\frac{2}{5 \\times 7} + \\cdots + \\frac{2}{19 \\times 21}\\right).$$',
    answer: '$20$',
    acceptedAnswers: ['20'],
    answerHint: 'Enter a whole number',
    solution:
      'Because each numerator $2$ equals the gap between the two denominator factors, split every fraction as a difference: $$\\frac{2}{1 \\times 3} = 1 - \\frac{1}{3}, \\quad \\frac{2}{3 \\times 5} = \\frac{1}{3} - \\frac{1}{5}, \\quad \\dots, \\quad \\frac{2}{19 \\times 21} = \\frac{1}{19} - \\frac{1}{21}.$$ Every middle term cancels, leaving $1 - \\frac{1}{21}$. Multiplying by $21$ gives $$21 \\times \\left(1 - \\frac{1}{21}\\right) = 21 - 1 = 20.$$',
  },
  {
    id: 'B-AR-4',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'A three digit whole number (with nonzero hundreds and ones digits) is reversed, and the smaller number is subtracted from the larger number, giving a positive difference of $594$. How many different three digit whole numbers have this property?',
    answer: '$60$',
    acceptedAnswers: ['60'],
    answerHint: 'Enter a whole number',
    solution:
      'When reversing a three digit number, the tens digit cancels out, and the positive difference equals $99$ times the difference between the hundreds and ones digits. Since $594 \\div 99 = 6$, the outer pair must differ by $6$. Valid ordered pairs (both nonzero) are $(9,\\ 3),\\ (8,\\ 2),\\ (7,\\ 1),\\ (3,\\ 9),\\ (2,\\ 8),\\ (1,\\ 7)$, which gives $6$ pairs. The middle digit can be any digit from $0$ to $9$ ($10$ choices). Total $= 6 \\times 10 = 60$.',
  },
  {
    id: 'B-AR-5',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Every whole number from $1$ through $399$ (inclusive) is written in order. How many times is the digit $3$ written in total?',
    answer: '$180$',
    acceptedAnswers: ['180'],
    answerHint: 'Enter a whole number',
    solution:
      'Count by place value across $000$ through $399$ (leading zeros do not affect counts of $3$). Hundreds place: $300$ through $399$ gives $100$ threes. Tens place: in each hundred block there are $10$ numbers with tens digit $3$ ($30\\text{–}39$), giving $4 \\times 10 = 40$ threes. Ones place: in each block of ten there is $1$ number ending in $3$, giving $40 \\times 1 = 40$ threes. Total $= 100 + 40 + 40 = 180$.',
  },
  {
    id: 'B-AR-6',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'When multiplying a whole number by $23$, a student mistakenly multiplied by $32$ instead and accidentally added $45$ extra, getting $653$. Find the correct product of that whole number and $23$.',
    answer: '$437$',
    acceptedAnswers: ['437'],
    answerHint: 'Enter a whole number',
    solution:
      'Remove the extra $45$ first: $653 - 45 = 608$. Because $608$ is $32$ copies of the number, divide to find the number: $$608 \\div 32 = 19.$$ The correct product is $$19 \\times 23 = 437.$$',
  },
  {
    id: 'B-AR-7',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'The operation $\\star$ multiplies two numbers and adds the first number (for example, $3 \\star 5 = 3 \\times 5 + 3 = 18$). The operation $\\diamond$ adds two numbers and subtracts $2$ (for example, $3 \\diamond 5 = 3 + 5 - 2 = 6$). Find the positive whole number that yields $42$ when placed in the blank: $$(\\underline{\\hspace{1em}} \\diamond 4) \\star 5 = 42.$$',
    answer: '$5$',
    acceptedAnswers: ['5'],
    answerHint: 'Enter a whole number',
    solution:
      'Work backward from the outer operation. Multiplying the inner result by $5$ and adding it once more produces $6$ copies of the inner result, which equals $42$. So the inner result must be $42 \\div 6 = 7$. Now invert $\\diamond\\, 4$: adding $4$ and subtracting $2$ simply adds $2$. So the blank number is $$7 - 2 = 5.$$ Check: $(5 \\diamond 4) \\star 5 = 7 \\star 5 = 7 \\times 5 + 7 = 42$.',
  },
  {
    id: 'B-AR-8',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'A machine repeatedly transforms the current number: if it is even, divide by $2$; if it is odd, multiply by $3$ and add $1$. Starting from $7$, what number appears immediately after the $50\\text{th}$ step?',
    answer: '$4$',
    acceptedAnswers: ['4'],
    answerHint: 'Enter a whole number',
    solution:
      'Trace the sequence step by step until a cycle appears: step $1\\colon 22$, step $2\\colon 11$, step $3\\colon 34$, step $4\\colon 17$, step $5\\colon 52$, step $6\\colon 26$, step $7\\colon 13$, step $8\\colon 40$, step $9\\colon 20$, step $10\\colon 10$, step $11\\colon 5$, step $12\\colon 16$, step $13\\colon 8$, step $14\\colon 4$, step $15\\colon 2$, step $16\\colon 1$, step $17\\colon 4$. Starting at step $14$, the output repeats the three step cycle $4,\\ 2,\\ 1$. Since $50 - 14 = 36$ is a multiple of $3$, step $50$ lands on the same value as step $14$: $4$.',
  },
  {
    id: 'B-AR-9',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'A train $180\\text{ m}$ long travels at a constant speed of $25\\text{ m/s}$. How many seconds does it take to completely cross a bridge $420\\text{ m}$ long (from the moment the front enters the bridge until the moment the rear leaves it)?',
    answer: '$24\\text{ seconds}$',
    acceptedAnswers: ['24'],
    unit: 'seconds',
    answerHint: 'Enter the time in seconds',
    solution:
      'To clear the bridge completely, the front of the train must travel the length of the bridge plus the length of the train itself: $$420 + 180 = 600\\text{ m}.$$ At $25\\text{ m/s}$, the time required is $$600 \\div 25 = 24\\text{ seconds}.$$',
  },
  {
    id: 'B-AR-10',
    paper: 'B',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'A tank holds $100\\text{ L}$ and starts empty. During each odd minute ($1\\text{st},\\ 3\\text{rd},\\ 5\\text{th},\\ \\dots$), an inflow pipe pours in $18\\text{ L}$. During each even minute ($2\\text{nd},\\ 4\\text{th},\\ 6\\text{th},\\ \\dots$), a drain empties $8\\text{ L}$. At the end of which minute number does the tank first reach or exceed $100\\text{ L}$?',
    answer: '$19$',
    acceptedAnswers: ['19'],
    unit: 'minutes',
    answerHint: 'Enter the minute number',
    solution:
      'Each two minute pair gives a net gain of $18 - 8 = 10\\text{ L}$. After $16$ minutes ($8$ full pairs), the tank holds $8 \\times 10 = 80\\text{ L}$. At minute $17$ it rises to $80 + 18 = 98\\text{ L}$ (still below $100\\text{ L}$). At minute $18$ it drops to $98 - 8 = 90\\text{ L}$. At minute $19$ it jumps to $90 + 18 = 108\\text{ L} \\ge 100\\text{ L}$. So it first reaches $100\\text{ L}$ at minute $19$.',
  },

  /* ===================== 2. NUMBER THEORY (10) ===================== */
  {
    id: 'B-NT-1',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Foundation',
    prompt:
      'Switches numbered $1$ through $100$ all start off. In round $1$, every multiple of $1$ is toggled; in round $2$, every multiple of $2$ is toggled; continuing through round $100$. How many switches finish on whose numbers are also divisible by $2$?',
    answer: '$5$',
    acceptedAnswers: ['5'],
    answerHint: 'Enter a whole number',
    solution:
      'A switch finishes on only if it has an odd number of positive divisors, meaning it is a perfect square. The perfect squares from $1$ to $100$ are $$1,\\ 4,\\ 9,\\ 16,\\ 25,\\ 36,\\ 49,\\ 64,\\ 81,\\ 100.$$ Counting only the even ones ($4,\\ 16,\\ 36,\\ 64,\\ 100$) gives exactly $5$ switches.',
  },
  {
    id: 'B-NT-2',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'The $25$ whole numbers $1,\\ 2,\\ 3,\\ \\dots,\\ 25$ are written on a board. In each move, erase any two numbers and write their difference (larger minus smaller). After $24$ moves, one number remains. Is the final number Even or Odd?',
    answer: '$\\text{Odd}$',
    acceptedAnswers: ['odd'],
    answerHint: 'Type Even or Odd',
    solution:
      'The starting sum is $$1 + 2 + \\cdots + 25 = \\frac{25 \\times 26}{2} = 325,$$ which is odd. Replacing two numbers by their difference lowers the total sum by twice the smaller number (an even amount), so the sum stays odd at every move. Therefore the single final number must be Odd.',
  },
  {
    id: 'B-NT-3',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many ordered pairs of positive whole numbers (where order matters, so $(2,\\ 18)$ and $(18,\\ 2)$ count separately) have a sum of $20$ and a product divisible by $4$?',
    answer: '$9$',
    acceptedAnswers: ['9'],
    unit: 'pairs',
    answerHint: 'Enter a whole number',
    solution:
      'Because the sum $20$ is even, the two numbers must either both be odd or both be even. Two odd numbers always have an odd product (never divisible by $4$). Two even numbers always have a product divisible by $2 \\times 2 = 4$. The even pairs summing to $20$ are $(2,18),\\ (4,16),\\ (6,14),\\ (8,12),\\ (10,10),\\ (12,8),\\ (14,6),\\ (16,4),\\ (18,2)$, giving exactly $9$ ordered pairs.',
  },
  {
    id: 'B-NT-4',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'The five digit whole number $4\\,\\underline{\\hspace{0.9em}}\\,7\\,2\\,\\underline{\\hspace{0.9em}}$ is divisible by both $8$ and $9$ (hence by $72$). Find the largest possible sum of the two missing digits.',
    answer: '$14$',
    acceptedAnswers: ['14'],
    answerHint: 'Enter a whole number',
    solution:
      'Divisibility by $8$ depends only on the last three digits $7\\,2\\,\\underline{\\hspace{0.8em}}$, so the ones digit must be $0$ or $8$. If the ones digit is $0$, the known digits sum to $4 + 7 + 2 + 0 = 13$, forcing the missing thousands digit to be $5$ (sum $= 5 + 0 = 5$). If the ones digit is $8$, the known digits sum to $4 + 7 + 2 + 8 = 21$, forcing the thousands digit to be $6$ (sum $= 6 + 8 = 14$). The largest possible sum is $14$. (Check: $46728 \\div 72 = 649$.)',
  },
  {
    id: 'B-NT-5',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'Find the single digit ($0$ to $9$) that fills the blank so that the six digit whole number $5\\,2\\,\\underline{\\hspace{0.9em}}\\,7\\,4\\,3$ is divisible by $11$.',
    answer: '$3$',
    acceptedAnswers: ['3'],
    answerHint: 'Enter a single digit (0–9)',
    solution:
      'For divisibility by $11$, compare the sums of alternating positions. Odd positions ($1\\text{st},\\ 3\\text{rd},\\ 5\\text{th}$) sum to $5 + \\text{blank} + 4 = 9 + \\text{blank}$. Even positions ($2\\text{nd},\\ 4\\text{th},\\ 6\\text{th}$) sum to $2 + 7 + 3 = 12$. Making the difference $0$ requires $9 + \\text{blank} = 12$, so the missing digit is $3$. (Check: $523743 \\div 11 = 47613$.)',
  },
  {
    id: 'B-NT-6',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many whole numbers from $1$ through $300$ (inclusive) are divisible by $3$ or $5$, but not by $2$?',
    answer: '$70$',
    acceptedAnswers: ['70'],
    answerHint: 'Enter a whole number',
    solution:
      'Count only odd multiples. Odd multiples of $3$ (divisible by $3$ but not $6$): $300 \\div 3 - 300 \\div 6 = 100 - 50 = 50$. Odd multiples of $5$ (divisible by $5$ but not $10$): $300 \\div 5 - 300 \\div 10 = 60 - 30 = 30$. Odd multiples of both $3$ and $5$ (divisible by $15$ but not $30$): $300 \\div 15 - 300 \\div 30 = 20 - 10 = 10$. By inclusion–exclusion: $$50 + 30 - 10 = 70.$$',
  },
  {
    id: 'B-NT-7',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'Find the remainder when $$2^{2025} + 3^{2026} + 7^{2027}$$ is divided by $10$.',
    answer: '$4$',
    acceptedAnswers: ['4'],
    answerHint: 'Enter a single digit',
    solution:
      'All three bases repeat their units digits in cycles of length $4$: powers of $2$ cycle $(2,\\ 4,\\ 8,\\ 6)$, powers of $3$ cycle $(3,\\ 9,\\ 7,\\ 1)$, and powers of $7$ cycle $(7,\\ 9,\\ 3,\\ 1)$. Using remainders of the exponents modulo $4$: $2025 \\to 1$ gives $2$; $2026 \\to 2$ gives $9$; $2027 \\to 3$ gives $3$. Adding gives $$2 + 9 + 3 = 14,$$ which leaves remainder $4$ when divided by $10$.',
  },
  {
    id: 'B-NT-8',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the smallest three digit whole number that leaves a remainder of $1$ when divided by $3$, a remainder of $2$ when divided by $4$, and a remainder of $3$ when divided by $5$.',
    answer: '$118$',
    acceptedAnswers: ['118'],
    answerHint: 'Enter a three digit whole number',
    solution:
      'Notice that each remainder is exactly $2$ below its divisor ($3 - 1 = 2$, $4 - 2 = 2$, $5 - 3 = 2$). Adding $2$ to the number therefore produces a common multiple of $3,\\ 4,$ and $5$. The least common multiple is $60$, so valid numbers are $2$ below multiples of $60$: $58,\\ 118,\\ 178,\\ \\dots$. The smallest three digit value is $118$.',
  },
  {
    id: 'B-NT-9',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Three whole numbers leave remainders of $3$, $5$, and $6$ when divided by $7$. Find the remainder when the product of all three numbers is divided by $7$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a whole number from 0 to 6',
    solution:
      'The remainder of a product equals the remainder of the product of the individual remainders: $$3 \\times 5 \\times 6 = 90.$$ Dividing $90$ by $7$ gives $7 \\times 12 = 84$ with remainder $$90 - 84 = 6.$$',
  },
  {
    id: 'B-NT-10',
    paper: 'B',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'When $149$, $209$, and $299$ are each divided by the same whole number greater than $1$, all three leave the exact same remainder. Find the largest possible value of that divisor.',
    answer: '$30$',
    acceptedAnswers: ['30'],
    answerHint: 'Enter a whole number',
    solution:
      'If two numbers leave the same remainder when divided by a divisor, their difference must be divisible by that divisor. Compute the pairwise differences: $$209 - 149 = 60, \\qquad 299 - 209 = 90, \\qquad 299 - 149 = 150.$$ The greatest common divisor of $60,\\ 90,$ and $150$ is $30$. (Check: $149,\\ 209,$ and $299$ all leave remainder $29$ when divided by $30$.)',
  },

  /* ===================== 3. GEOMETRY (10) — ALL WITH FIGURES ===================== */
  {
    id: 'B-GE-1',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A large rectangle is partitioned into $4$ smaller rectangles by one horizontal cut and one vertical cut, as shown. The perimeters of the top left, top right, and bottom left rectangles are $16\\text{ cm}$, $20\\text{ cm}$, and $24\\text{ cm}$. Find the perimeter of the shaded bottom right rectangle.',
    answer: '$28\\text{ cm}$',
    acceptedAnswers: ['28'],
    unit: 'cm',
    answerHint: 'Enter the perimeter in cm',
    solution:
      'Compare opposite pairs: combining the top left and bottom right perimeters uses every one of the $4$ side segments (top height, bottom height, left width, right width) exactly twice, the exact same segments used by combining the top right and bottom left perimeters. Therefore $$16 + \\text{bottom right} = 20 + 24 = 44,$$ giving $$44 - 16 = 28\\text{ cm}.$$',
    diagramId: 'paperB_split_rect_perim',
  },
  {
    id: 'B-GE-2',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'Five identical squares form the symmetrical cross shown below, with a total area of $125\\text{ cm}^2$. Find the perimeter of the cross.',
    answer: '$60\\text{ cm}$',
    acceptedAnswers: ['60'],
    unit: 'cm',
    answerHint: 'Enter the perimeter in cm',
    solution:
      'Each square has area $125 \\div 5 = 25\\text{ cm}^2$, so its side length is $5\\text{ cm}$. The outer boundary consists of $12$ equal square sides: $$12 \\times 5 = 60\\text{ cm}.$$',
    diagramId: 'paperB_plus_shape',
  },
  {
    id: 'B-GE-3',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'A $16\\text{ cm} \\times 10\\text{ cm}$ rectangle has two rectangular notches removed: a $4\\text{ cm} \\times 3\\text{ cm}$ notch from the top edge and a $2\\text{ cm} \\times 4\\text{ cm}$ notch from the bottom edge, as shown. Compute the perimeter of the resulting polygon.',
    answer: '$66\\text{ cm}$',
    acceptedAnswers: ['66'],
    unit: 'cm',
    answerHint: 'Enter the perimeter in cm',
    solution:
      'Each horizontal notch floor replaces its removed outer segment. Adding the two vertical walls of each notch gives $$2 \\times (16 + 10) + 2 \\times 3 + 2 \\times 4 = 52 + 6 + 8 = 66\\text{ cm}.$$',
    diagramId: 'paperB_u_cut_both',
  },
  {
    id: 'B-GE-4',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'An outer square has side length $12\\text{ cm}$. The midpoints of its four sides are connected to form a tilted middle square, and the midpoints of that square are connected to form the shaded inner square shown. Find the area of the shaded inner square.',
    answer: '$36\\text{ cm}^2$',
    acceptedAnswers: ['36'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'Each midpoint inscribed square cuts off four corner triangles that fold together to match the inner square exactly, so every step halves the area. Outer square: $12 \\times 12 = 144\\text{ cm}^2$. Middle square: $144 \\div 2 = 72\\text{ cm}^2$. Inner shaded square: $$72 \\div 2 = 36\\text{ cm}^2.$$',
    diagramId: 'paperB_rotated_square',
  },
  {
    id: 'B-GE-5',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'Four identical rectangles surround a central square hole of area $36\\text{ cm}^2$ to form a larger outer square of perimeter $56\\text{ cm}$, as shown. Find the area of one rectangle.',
    answer: '$40\\text{ cm}^2$',
    acceptedAnswers: ['40'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'The outer square has side length $56 \\div 4 = 14\\text{ cm}$, so its total area is $14 \\times 14 = 196\\text{ cm}^2$. Removing the central hole leaves $196 - 36 = 160\\text{ cm}^2$ divided equally among the $4$ identical rectangles: $$160 \\div 4 = 40\\text{ cm}^2.$$',
    diagramId: 'paperB_four_rects',
  },
  {
    id: 'B-GE-6',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'Two straight line segments cross at a central point to form the two triangles shown. The upper triangle has angles measuring $46^\\circ$ and $62^\\circ$, and the lower triangle has one angle measuring $58^\\circ$. Find the marked angle in the lower triangle.',
    answer: '$50^\\circ$',
    acceptedAnswers: ['50'],
    unit: '°',
    answerHint: 'Enter the angle measure in degrees',
    solution:
      'In the upper triangle, the angle at the crossing point is $$180^\\circ - 46^\\circ - 62^\\circ = 72^\\circ.$$ Opposite (vertical) angles across two crossing lines are equal, so the top angle of the lower triangle is also $72^\\circ$. The marked angle is therefore $$180^\\circ - 72^\\circ - 58^\\circ = 50^\\circ.$$',
    diagramId: 'paperB_bowtie_angles',
  },
  {
    id: 'B-GE-7',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'In the triangle shown, two interior angles measure $48^\\circ$ and $67^\\circ$, and the bottom side is extended straight to the right. Find the measure of the marked exterior angle.',
    answer: '$115^\\circ$',
    acceptedAnswers: ['115'],
    unit: '°',
    answerHint: 'Enter the angle measure in degrees',
    solution:
      'The third interior angle measures $180^\\circ - 48^\\circ - 67^\\circ = 65^\\circ$. Because it sits on a straight line with the exterior angle, the exterior angle measures $$180^\\circ - 65^\\circ = 115^\\circ.$$ (Equivalently, $48^\\circ + 67^\\circ = 115^\\circ$.)',
    diagramId: 'paperB_triangle_ext_angle',
  },
  {
    id: 'B-GE-8',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'Two horizontal lines are parallel. A zigzag segment connects them between the top angle of $34^\\circ$ and the bottom angle of $42^\\circ$, as shown. Find the measure of the marked middle angle.',
    answer: '$76^\\circ$',
    acceptedAnswers: ['76'],
    unit: '°',
    answerHint: 'Enter the angle measure in degrees',
    solution:
      'Draw a third horizontal parallel line straight through the middle bend. Alternate interior angles split the middle angle into $34^\\circ$ above and $42^\\circ$ below, giving $$34^\\circ + 42^\\circ = 76^\\circ.$$',
    diagramId: 'paperB_parallel_zigzag',
  },
  {
    id: 'B-GE-9',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A solid $4 \\times 4 \\times 4$ cube is assembled from unit cubes. A $2 \\times 2 \\times 2$ block is removed from the top front right corner, plus $1$ cube directly beneath its frontmost corner, plus $1$ cube directly to the left and $1$ cube directly to the right back along the top edges, as shown. How many unit cubes remain?',
    answer: '$53$',
    acceptedAnswers: ['53'],
    unit: 'cubes',
    answerHint: 'Enter a whole number',
    solution:
      'A complete $4 \\times 4 \\times 4$ cube contains $4 \\times 4 \\times 4 = 64$ unit cubes. Remove the $2 \\times 2 \\times 2 = 8$ corner block and the $3$ additional single cubes: $$64 - 8 - 3 = 53\\text{ unit cubes}.$$',
    diagramId: 'paperB_cube_4x4_cutout',
  },
  {
    id: 'B-GE-10',
    paper: 'B',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A solid $4 \\times 4 \\times 4$ cube is pierced by three mutually perpendicular $2 \\times 2$ straight central tunnels passing completely through opposite faces, as shown. How many unit cubes remain?',
    answer: '$32$',
    acceptedAnswers: ['32'],
    unit: 'cubes',
    answerHint: 'Enter a whole number',
    solution:
      'Each $2 \\times 2$ tunnel removes $2 \\times 2 \\times 4 = 16$ unit cubes. All three tunnels intersect at the exact central $2 \\times 2 \\times 2 = 8$ cube block, which was counted $3$ times instead of $1$. Subtracting the double overlap yields $$3 \\times 16 - 2 \\times 8 = 32\\text{ removed cubes}.$$ Remaining cubes: $$64 - 32 = 32.$$',
    diagramId: 'paperB_cube_4x4_tunnels',
  },

  /* ===================== 4. COMBINATORICS (10) ===================== */
  {
    id: 'B-CO-1',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many shortest grid paths go from $(0,\\ 0)$ to $(4,\\ 3)$ moving only $1$ unit right or $1$ unit up, while avoiding both blocked vertices $(1,\\ 1)$ and $(3,\\ 2)$ shown in the diagram?',
    answer: '$7$',
    acceptedAnswers: ['7'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'Use corner addition while setting blocked vertices $(1,\\ 1)$ and $(3,\\ 2)$ to $0$. Row $0$: $1,\\ 1,\\ 1,\\ 1,\\ 1$. Row $1$: $1,\\ 0,\\ 1,\\ 2,\\ 3$. Row $2$: $1,\\ 1,\\ 2,\\ 0,\\ 3$. Row $3$: $1,\\ 2,\\ 4,\\ 4,\\ 7$. Thus there are $7$ valid paths.',
    diagramId: 'paperB_grid_avoid_two',
  },
  {
    id: 'B-CO-2',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many shortest grid paths go from $(0,\\ 0)$ to $(4,\\ 3)$ moving only $1$ unit right or $1$ unit up, passing through the marked point $(2,\\ 1)$ while avoiding the blocked point $(3,\\ 1)$ shown in the diagram?',
    answer: '$9$',
    acceptedAnswers: ['9'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'Split the path at $(2,\\ 1)$. From $(0,\\ 0)$ to $(2,\\ 1)$ is a $2 \\times 1$ grid with $3$ shortest paths. From $(2,\\ 1)$ to $(4,\\ 3)$ is a $2 \\times 2$ grid with $(3,\\ 1)$ blocked: bottom row is $1,\\ 0,\\ 0$; middle row is $1,\\ 1,\\ 1$; top row is $1,\\ 2,\\ 3$ ($3$ paths). Multiplying gives $$3 \\times 3 = 9\\text{ paths}.$$',
    diagramId: 'paperB_grid_pass_avoid',
  },
  {
    id: 'B-CO-3',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many shortest grid paths connect $(0,\\ 0)$ to $(4,\\ 4)$ moving only $1$ unit right or $1$ unit up at each step, if the path may touch but never rise strictly above the dashed diagonal line shown?',
    answer: '$14$',
    acceptedAnswers: ['14'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'Use corner addition while setting every corner above the diagonal to $0$. Row $0$: $1,\\ 1,\\ 1,\\ 1,\\ 1$. Row $1$: $0,\\ 1,\\ 2,\\ 3,\\ 4$. Row $2$: $0,\\ 0,\\ 2,\\ 5,\\ 9$. Row $3$: $0,\\ 0,\\ 0,\\ 5,\\ 14$. Row $4$: $0,\\ 0,\\ 0,\\ 0,\\ 14$. Thus there are $14$ valid paths.',
    diagramId: 'paperB_grid_4x4_diag',
  },
  {
    id: 'B-CO-4',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Foundation',
    prompt:
      'In the Venn diagram shown, there are $45$ elements in total. The left circle contains $28$ elements, the right circle contains $23$ elements, and $7$ elements lie outside both circles. How many elements lie in the overlapping middle region?',
    answer: '$13$',
    acceptedAnswers: ['13'],
    unit: 'elements',
    answerHint: 'Enter a whole number',
    solution:
      'Elements inside at least one circle total $45 - 7 = 38$. Adding both circles counts the overlap twice: $28 + 23 = 51$. Subtracting gives $$51 - 38 = 13.$$',
    diagramId: 'paperB_venn_2set',
  },
  {
    id: 'B-CO-5',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'In the Venn diagram shown, there are $60$ elements in total. The left circle contains $35$ elements, the right circle contains $29$ elements, and $12$ elements lie in the overlapping middle region. How many elements lie in exactly one of the two circles (the shaded regions)?',
    answer: '$40$',
    acceptedAnswers: ['40'],
    unit: 'elements',
    answerHint: 'Enter a whole number',
    solution:
      'Left only region: $35 - 12 = 23$. Right only region: $29 - 12 = 17$. Adding both shaded exclusive regions gives $$23 + 17 = 40.$$',
    diagramId: 'paperB_venn_only',
  },
  {
    id: 'B-CO-6',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'In the three circle Venn diagram shown, there are $50$ elements in total. The three full circles contain $25$, $22$, and $20$ elements. Each pair of circles shares $10$, $8$, and $9$ elements respectively (including the center), and all three circles share $4$ elements in the center. How many elements lie outside all three circles?',
    answer: '$6$',
    acceptedAnswers: ['6'],
    unit: 'elements',
    answerHint: 'Enter a whole number',
    solution:
      'By inclusion–exclusion, add all three circles, subtract the three pairwise overlaps, and add back the center counted out once too often: $$25 + 22 + 20 - (10 + 8 + 9) + 4 = 67 - 27 + 4 = 44.$$ Subtracting from $50$ gives $$50 - 44 = 6.$$',
    diagramId: 'paperB_venn_3set',
  },
  {
    id: 'B-CO-7',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many four digit even whole numbers can be formed using the digits $0,\\ 1,\\ 2,\\ 3,\\ 4,\\ 5$ without repeating any digit?',
    answer: '$156$',
    acceptedAnswers: ['156'],
    answerHint: 'Enter a whole number',
    solution:
      'Split by the ones digit. Case $1$ (ends in $0$): $5 \\times 4 \\times 3 = 60$. Case $2$ (ends in $2$): thousands cannot be $0$ or $2$ ($4$ choices), hundreds has $4$ remaining, tens has $3$ → $4 \\times 4 \\times 3 = 48$. Case $3$ (ends in $4$): by symmetry, $48$. Total $= 60 + 48 + 48 = 156$.',
  },
  {
    id: 'B-CO-8',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many squares of all sizes lying on the grid lines of the $4 \\times 4$ grid shown contain the shaded unit square?',
    answer: '$10$',
    acceptedAnswers: ['10'],
    unit: 'squares',
    answerHint: 'Enter a whole number',
    solution:
      'Count by size: $1 \\times 1$ squares containing it $= 1$; $2 \\times 2$ squares containing it $= 4$ (it can sit in any of the four corners of a $2 \\times 2$ square); $3 \\times 3$ squares containing it $= 4$ (each of the four possible $3 \\times 3$ squares in a $4 \\times 4$ grid covers this cell); $4 \\times 4$ square $= 1$. Total: $$1 + 4 + 4 + 1 = 10.$$',
    diagramId: 'paperB_grid_squares_4x4',
  },
  {
    id: 'B-CO-9',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many three digit whole numbers have strictly increasing digits from left to right (for example, $147$ or $369$) and have an even middle (tens) digit?',
    answer: '$44$',
    acceptedAnswers: ['44'],
    answerHint: 'Enter a whole number',
    solution:
      'Split into cases by the even tens digit (note $0$ cannot be the middle digit of a strictly increasing three digit number). Tens digit $2$: hundreds $\\in \\{1\\}$ ($1$ choice) $\\times$ ones $\\in \\{3\\text{–}9\\}$ ($7$ choices) $= 7$. Tens digit $4$: $3 \\times 5 = 15$. Tens digit $6$: $5 \\times 3 = 15$. Tens digit $8$: $7 \\times 1 = 7$. Total: $$7 + 15 + 15 + 7 = 44.$$',
  },
  {
    id: 'B-CO-10',
    paper: 'B',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'In how many ways can the five numbers $1,\\ 2,\\ 3,\\ 4,\\ 5$ be arranged in a row so that $1$ and $2$ do not stand adjacent to each other?',
    answer: '$72$',
    acceptedAnswers: ['72'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Total arrangements of five numbers: $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$. Arrangements where $1$ and $2$ stand together (treated as one block): $4 \\times 3 \\times 2 \\times 1 = 24$ block orders times $2$ internal swaps $= 48$. Subtracting gives $$120 - 48 = 72.$$',
  },
];
