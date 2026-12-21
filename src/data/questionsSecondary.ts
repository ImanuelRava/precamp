import type { Question } from '../types';

export const SECONDARY_QUESTIONS: Question[] = [
  /* ===================== PAPER E (G.9–10) ===================== */
  {
    id: 'E-NT-1',
    paper: 'E',
    topic: 'Number Theory',
    difficulty: 'Foundation',
    prompt:
      'How many pairs of positive integers $(x, y)$ satisfy the equation $xy + 2x + 3y = 24$?',
    answer: '$3$',
    acceptedAnswers: ['3'],
    unit: 'pairs',
    answerHint: 'Enter a whole number',
    solution:
      'Add $6$ to both sides and factor: $$(x + 3)(y + 2) = 30.$$ With $x, y \\ge 1$, we need $x + 3 \\ge 4$ and $y + 2 \\ge 3$. Valid factor pairs are $(5, 6),\\ (6, 5),$ and $(10, 3)$, giving $3$ solutions.',
  },
  {
    id: 'E-NT-2',
    paper: 'E',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt: 'Find the remainder when $3^{2026}$ is divided by $10$.',
    answer: '$9$',
    acceptedAnswers: ['9'],
    answerHint: 'Enter a whole number',
    solution:
      'Powers of $3 \\pmod{10}$ cycle with period $4$: $3, 9, 7, 1$. Since $2026 \\equiv 2 \\pmod{4}$, $$3^{2026} \\equiv 3^2 = 9 \\pmod{10}.$$',
  },
  {
    id: 'E-NT-3',
    paper: 'E',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt: 'What is the largest prime factor of $2^{12} - 1$?',
    answer: '$13$',
    acceptedAnswers: ['13'],
    answerHint: 'Enter a prime number',
    solution:
      'Factor as a difference of squares: $$2^{12} - 1 = (2^6 - 1)(2^6 + 1) = 63 \\cdot 65 = 3^2 \\cdot 5 \\cdot 7 \\cdot 13.$$ The largest prime factor is $13$.',
  },
  {
    id: 'E-AF-1',
    paper: 'E',
    topic: 'Algebra & Functions',
    difficulty: 'Foundation',
    prompt: 'The quadratic $x^2 - 7x + 10 = 0$ has roots $r$ and $s$. What is the value of $r^2 + s^2$?',
    answer: '$29$',
    acceptedAnswers: ['29'],
    answerHint: 'Enter a number',
    solution:
      'By Vieta’s formulas, $r + s = 7$ and $rs = 10$. Thus $$r^2 + s^2 = (r + s)^2 - 2rs = 49 - 20 = 29.$$',
  },
  {
    id: 'E-AF-2',
    paper: 'E',
    topic: 'Algebra & Functions',
    difficulty: 'Intermediate',
    prompt: 'A function $f$ satisfies $f(x) + 2f(1 - x) = x$ for all $x \\in \\mathbb{R}$. Find $f(3)$.',
    answer: '$-\\dfrac{7}{3}$',
    acceptedAnswers: ['-7/3'],
    answerHint: 'Enter an exact fraction like -7/3',
    solution:
      'Setting $x = 3$ gives $f(3) + 2f(-2) = 3$. Setting $x = -2$ gives $f(-2) + 2f(3) = -2$. Doubling the second equation and subtracting the first yields $$3f(3) = -7 \\implies f(3) = -\\frac{7}{3}.$$',
  },
  {
    id: 'E-AF-3',
    paper: 'E',
    topic: 'Algebra & Functions',
    difficulty: 'Challenge',
    prompt: 'What is the minimum possible value of $x^2 - 6x + 17$ over all real numbers $x$?',
    answer: '$8$',
    acceptedAnswers: ['8'],
    answerHint: 'Enter a number',
    solution:
      'Complete the square: $$x^2 - 6x + 17 = (x - 3)^2 + 8.$$ Since $(x - 3)^2 \\ge 0$, the minimum value is $8$ (achieved at $x = 3$).',
  },
  {
    id: 'E-EG-1',
    paper: 'E',
    topic: 'Euclidean Geometry',
    difficulty: 'Foundation',
    prompt:
      'Points $A, B,$ and $C$ lie on a circle with center $O$ such that central angle $\\angle AOB = 104^\\circ$ and $C$ lies on the major arc $\\widehat{AB}$. What is $\\angle ACB$?',
    answer: '$52^\\circ$',
    acceptedAnswers: ['52'],
    unit: '°',
    answerHint: 'Enter the angle measure in degrees',
    solution:
      'By the Inscribed Angle Theorem, $$\\angle ACB = \\frac{1}{2}\\angle AOB = \\frac{104^\\circ}{2} = 52^\\circ.$$',
    diagramId: 'paperE_inscribed_angle',
  },
  {
    id: 'E-EG-2',
    paper: 'E',
    topic: 'Euclidean Geometry',
    difficulty: 'Intermediate',
    prompt: 'A square is inscribed inside a circle of radius $6\\text{ cm}$. What is the area of the square?',
    answer: '$72\\text{ cm}^2$',
    acceptedAnswers: ['72'],
    unit: 'cm²',
    answerHint: 'Enter the numeric value in cm²',
    solution:
      'The diagonal of the inscribed square equals the diameter $d = 12\\text{ cm}$. Hence $$\\text{Area} = \\frac{d^2}{2} = \\frac{12^2}{2} = 72\\text{ cm}^2.$$',
    diagramId: 'paperE_square_in_circle',
  },
  {
    id: 'E-EG-3',
    paper: 'E',
    topic: 'Euclidean Geometry',
    difficulty: 'Challenge',
    prompt:
      'Chords $AB$ and $CD$ intersect inside a circle at point $P$. If $AP = 4,\\ PB = 9,$ and $CP = 3$, find the length of $PD$.',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a number',
    solution:
      'By Power of a Point (Intersecting Chords), $$AP \\cdot PB = CP \\cdot PD \\implies 4 \\cdot 9 = 3 \\cdot PD \\implies PD = 12.$$',
    diagramId: 'paperE_intersecting_chords',
  },
  {
    id: 'E-CC-1',
    paper: 'E',
    topic: 'Combinatorics & Counting',
    difficulty: 'Foundation',
    prompt: 'How many non-negative integer triples $(x, y, z)$ satisfy $x + y + z = 10$?',
    answer: '$66$',
    acceptedAnswers: ['66'],
    answerHint: 'Enter a whole number',
    solution:
      'By Stars and Bars, the count is $$\\binom{10 + 3 - 1}{3 - 1} = \\binom{12}{2} = \\frac{12 \\times 11}{2} = 66.$$',
  },
  {
    id: 'E-CC-2',
    paper: 'E',
    topic: 'Combinatorics & Counting',
    difficulty: 'Intermediate',
    prompt:
      'How many $3$-digit numbers with distinct digits are divisible by $5$ (leading digit cannot be $0$)?',
    answer: '$136$',
    acceptedAnswers: ['136'],
    answerHint: 'Enter a whole number',
    solution:
      'Case $1$ (ends in $0$): $9 \\times 8 = 72$. Case $2$ (ends in $5$): $8$ choices for the hundreds digit (neither $0$ nor $5$) $\\times 8$ choices for the tens digit $= 64$. Total $= 72 + 64 = 136$.',
  },
  {
    id: 'E-CC-3',
    paper: 'E',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt: 'How many subsets of $\\{1, 2, 3, 4, 5, 6\\}$ contain at least $2$ elements?',
    answer: '$57$',
    acceptedAnswers: ['57'],
    unit: 'subsets',
    answerHint: 'Enter a whole number',
    solution:
      'There are $2^6 = 64$ total subsets. Subtract the $1$ empty subset and the $\\binom{6}{1} = 6$ singleton subsets: $$64 - 1 - 6 = 57.$$',
  },

  /* ===================== PAPER F (G.11–12) ===================== */
  {
    id: 'F-NT-1',
    paper: 'F',
    topic: 'Number Theory & Modular',
    difficulty: 'Foundation',
    prompt:
      'How many integers $n$ satisfying $1 \\le n \\le 100$ obey both $n \\equiv 2 \\pmod{3}$ and $n \\equiv 3 \\pmod{5}$?',
    answer: '$7$',
    acceptedAnswers: ['7'],
    answerHint: 'Enter a whole number',
    solution:
      'The smallest positive solution is $n = 8$, and solutions repeat modulo $\\operatorname{lcm}(3, 5) = 15$: $8, 23, 38, 53, 68, 83, 98$ — a total of $7$ integers.',
  },
  {
    id: 'F-NT-2',
    paper: 'F',
    topic: 'Number Theory & Modular',
    difficulty: 'Intermediate',
    prompt: 'How many trailing zeros are at the end of $100!$ when written in base $10$?',
    answer: '$24$',
    acceptedAnswers: ['24'],
    unit: 'zeros',
    answerHint: 'Enter a whole number',
    solution:
      'Count factors of $5$ using Legendre’s formula: $$v_5(100!) = \\left\\lfloor \\frac{100}{5} \\right\\rfloor + \\left\\lfloor \\frac{100}{25} \\right\\rfloor = 20 + 4 = 24.$$',
  },
  {
    id: 'F-NT-3',
    paper: 'F',
    topic: 'Number Theory & Modular',
    difficulty: 'Challenge',
    prompt: 'What is the remainder when $7^{120}$ is divided by $13$?',
    answer: '$1$',
    acceptedAnswers: ['1'],
    answerHint: 'Enter a whole number',
    solution:
      'By Fermat’s Little Theorem, since $13$ is prime and $13 \\nmid 7$, $7^{12} \\equiv 1 \\pmod{13}$. Thus $$7^{120} = (7^{12})^{10} \\equiv 1^{10} = 1 \\pmod{13}.$$',
  },
  {
    id: 'F-AI-1',
    paper: 'F',
    topic: 'Algebra & Inequalities',
    difficulty: 'Foundation',
    prompt:
      'Let $r_1, r_2, r_3$ be the roots of $x^3 - 6x^2 + 11x - 6 = 0$. What is the value of $r_1^2 + r_2^2 + r_3^2$?',
    answer: '$14$',
    acceptedAnswers: ['14'],
    answerHint: 'Enter a number',
    solution:
      'By Vieta’s formulas, $r_1 + r_2 + r_3 = 6$ and $r_1 r_2 + r_2 r_3 + r_3 r_1 = 11$. Hence $$r_1^2 + r_2^2 + r_3^2 = (r_1 + r_2 + r_3)^2 - 2(r_1 r_2 + r_2 r_3 + r_3 r_1) = 36 - 22 = 14.$$',
  },
  {
    id: 'F-AI-2',
    paper: 'F',
    topic: 'Algebra & Inequalities',
    difficulty: 'Intermediate',
    prompt: 'For all real $x > 0$, what is the minimum value of $x + \\dfrac{16}{x}$?',
    answer: '$8$',
    acceptedAnswers: ['8'],
    answerHint: 'Enter a number',
    solution:
      'By the AM–GM inequality, $$x + \\frac{16}{x} \\ge 2\\sqrt{x \\cdot \\frac{16}{x}} = 2\\sqrt{16} = 8,$$ with equality at $x = 4$.',
  },
  {
    id: 'F-AI-3',
    paper: 'F',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt: 'Find the real solution $x$ to $\\log_2(x - 1) + \\log_2(x + 1) = 3$.',
    answer: '$3$',
    acceptedAnswers: ['3'],
    answerHint: 'Enter the value of x',
    solution:
      'Combine logarithms: $$\\log_2(x^2 - 1) = 3 \\implies x^2 - 1 = 8 \\implies x^2 = 9.$$ Domain requires $x > 1$, so $x = 3$.',
  },
  {
    id: 'F-GT-1',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Foundation',
    prompt:
      'From external point $P$, tangent segment $PT$ touches a circle at $T$, and secant $PAB$ meets the circle at $A$ then $B$. If $PT = 12$ and $PA = 8$, find $AB$.',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Enter a number',
    solution:
      'By Tangent–Secant Power of a Point, $$PT^2 = PA \\cdot PB \\implies 144 = 8 \\cdot PB \\implies PB = 18.$$ Therefore $AB = PB - PA = 18 - 8 = 10$.',
    diagramId: 'paperF_tangent_circle',
  },
  {
    id: 'F-GT-2',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Intermediate',
    prompt:
      'In $\\triangle ABC$, side $a = 7$, side $b = 8$, and included angle $\\angle C = 60^\\circ$. Find side $c$.',
    answer: '$\\sqrt{57}$',
    acceptedAnswers: ['sqrt(57)', '√57', 'sqrt57'],
    answerHint: 'Enter exact form like sqrt(57)',
    solution:
      'By the Law of Cosines, $$c^2 = 7^2 + 8^2 - 2(7)(8)\\cos 60^\\circ = 49 + 64 - 56 = 57 \\implies c = \\sqrt{57}.$$',
    diagramId: 'paperF_triangle_cos',
  },
  {
    id: 'F-GT-3',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt: 'Find the exact value of $\\sin 15^\\circ \\cdot \\cos 15^\\circ$.',
    answer: '$\\dfrac{1}{4}$',
    acceptedAnswers: ['1/4', '0.25'],
    answerHint: 'Enter a fraction like 1/4 or decimal',
    solution:
      'Apply $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta$ with $\\theta = 15^\\circ$: $$\\sin 15^\\circ \\cos 15^\\circ = \\frac{1}{2}\\sin 30^\\circ = \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}.$$',
    diagramId: 'paperF_right_tri_15',
  },
  {
    id: 'F-CP-1',
    paper: 'F',
    topic: 'Combinatorics & Probability',
    difficulty: 'Foundation',
    prompt:
      'How many shortest lattice paths from $(0, 0)$ to $(4, 4)$ using steps $(1, 0)$ and $(0, 1)$ never rise strictly above the diagonal $y = x$?',
    answer: '$14$',
    acceptedAnswers: ['14'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'This is the $4\\text{th}$ Catalan number: $$C_4 = \\frac{1}{4 + 1}\\binom{8}{4} = \\frac{70}{5} = 14.$$',
    diagramId: 'paperF_lattice_walk',
  },
  {
    id: 'F-CP-2',
    paper: 'F',
    topic: 'Combinatorics & Probability',
    difficulty: 'Intermediate',
    prompt:
      '$5$ distinct letters are placed uniformly at random into $5$ addressed envelopes (one per envelope). What is the expected number of letters placed in their correct envelope?',
    answer: '$1$',
    acceptedAnswers: ['1'],
    answerHint: 'Enter a number',
    solution:
      'By linearity of expectation, let $X_i$ indicate whether letter $i$ matches envelope $i$. Then $$\\mathbb{E}\\!\\left[\\sum_{i=1}^{5} X_i\\right] = \\sum_{i=1}^{5} \\frac{1}{5} = 1.$$',
  },
  {
    id: 'F-CP-3',
    paper: 'F',
    topic: 'Combinatorics & Probability',
    difficulty: 'Challenge',
    prompt:
      'How many permutations of $(1, 2, 3, 4)$ leave no number in its original position (derangements $D_4$)?',
    answer: '$9$',
    acceptedAnswers: ['9'],
    answerHint: 'Enter a whole number',
    solution:
      'By inclusion–exclusion, $$D_4 = 4!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\frac{1}{4!}\\right) = 24 - 24 + 12 - 4 + 1 = 9.$$',
  },
];
