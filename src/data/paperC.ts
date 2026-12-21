import type { Question } from '../types';

export const PAPER_C_QUESTIONS: Question[] = [
  /* ===================== 1. NUMBER THEORY & ARITHMETIC (8) ===================== */
  {
    id: 'C-NT-1',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Let $N$ be the $2026$ digit positive integer formed by repeating the block $2026$ from left to right: $$N = \\underbrace{20262026\\ldots 202620}_{2026\\text{ digits}}.$$ Find the remainder when $N$ is divided by $99$.',
    answer: '$31$',
    acceptedAnswers: ['31'],
    answerHint: 'Enter a whole number (0–98)',
    solution:
      'Since $\\gcd(9,\\ 11) = 1$ and $99 = 9 \\times 11$, compute $N$ modulo $9$ and modulo $11$. Because $2026 = 506 \\times 4 + 2$, $N$ has $506$ full blocks of $2026$ followed by $20$. Modulo $9$: digit sum is $506(2 + 0 + 2 + 6) + (2 + 0) = 5062 \\equiv 4 \\pmod{9}$. Modulo $11$: alternating sum from right to left is $(0 - 2) + 506(6 - 2 + 0 - 2) = 1010 = 11 \\times 91 + 9 \\equiv 9 \\pmod{11}$. Testing values congruent to $9 \\pmod{11}$ gives $9,\\ 20,\\ 31$; since $31 \\equiv 4 \\pmod{9}$, the remainder modulo $99$ is $31$.',
  },
  {
    id: 'C-NT-2',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'How many positive integer divisors of $1800$ are multiples of $6$?',
    answer: '$18$',
    acceptedAnswers: ['18'],
    unit: 'divisors',
    answerHint: 'Enter a whole number',
    solution:
      'A divisor of $1800$ is divisible by $6$ if and only if it has the form $6d$, where $d$ is a positive divisor of $1800 \\div 6 = 300$. Prime factorizing gives $$300 = 2^2 \\times 3^1 \\times 5^2.$$ Hence the count of such divisors is $$(2 + 1)(1 + 1)(2 + 1) = 3 \\times 2 \\times 3 = 18.$$',
  },
  {
    id: 'C-NT-3',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'How many positive integers strictly less than $500$ have exactly $3$ positive integer divisors?',
    answer: '$8$',
    acceptedAnswers: ['8'],
    answerHint: 'Enter a whole number',
    solution:
      'A positive integer has exactly $3$ positive divisors if and only if it equals $p^2$ for some prime $p$ (its divisors are $1$, $p$, and $p^2$). Since $22^2 = 484 < 500 < 529 = 23^2$, count all primes $p \\le 22$: $$p \\in \\{2,\\ 3,\\ 5,\\ 7,\\ 11,\\ 13,\\ 17,\\ 19\\}.$$ This yields exactly $8$ integers.',
  },
  {
    id: 'C-NT-4',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Determine the two digit integer formed by the tens and units digits of $7^{2026}$.',
    answer: '$49$',
    acceptedAnswers: ['49'],
    answerHint: 'Enter a two digit number',
    solution:
      'Compute powers of $7$ modulo $100$: $7^1 \\equiv 07$, $7^2 \\equiv 49$, $7^3 = 343 \\equiv 43$, and $7^4 = 2401 \\equiv 01 \\pmod{100}$. Thus the last two digits repeat with period $4$. Since $2026 = 4 \\times 506 + 2$, $$7^{2026} = (7^4)^{506} \\times 7^2 \\equiv 1^{506} \\times 49 \\equiv 49 \\pmod{100}.$$',
  },
  {
    id: 'C-NT-5',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the remainder when $2^{2026} + 3^{2026}$ is divided by $7$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a whole number (0–6)',
    solution:
      'Since $2^3 = 8 \\equiv 1 \\pmod{7}$ and $2026 = 3 \\times 675 + 1$, we have $2^{2026} \\equiv 2^1 = 2 \\pmod{7}$. Since $3^6 \\equiv 1 \\pmod{7}$ and $2026 = 6 \\times 337 + 4$, we have $3^{2026} \\equiv 3^4 = 81 \\equiv 4 \\pmod{7}$. Therefore $$2^{2026} + 3^{2026} \\equiv 2 + 4 = 6 \\pmod{7}.$$',
  },
  {
    id: 'C-NT-6',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'What is the $2026\\text{th}$ digit after the decimal point in the repeating decimal expansion of $\\dfrac{5}{7}$?',
    answer: '$2$',
    acceptedAnswers: ['2'],
    answerHint: 'Enter a single digit (0–9)',
    solution:
      'Long division gives $$\\frac{5}{7} = 0.\\overline{714285},$$ which has repeating period $6$. Dividing $2026$ by $6$ yields $2026 = 6 \\times 337 + 4$. The $4\\text{th}$ digit in the block $714285$ is $2$.',
  },
  {
    id: 'C-NT-7',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Express $0.\\overline{27} + 0.1\\overline{6}$ as a reduced fraction $\\dfrac{p}{q}$ with positive integers $p$ and $q$. Find the value of $p + q$.',
    answer: '$95$',
    acceptedAnswers: ['95'],
    answerHint: 'Enter a whole number',
    solution:
      'Convert each repeating decimal to rational form: $$0.\\overline{27} = \\frac{27}{99} = \\frac{3}{11}, \\qquad 0.1\\overline{6} = \\frac{16 - 1}{90} = \\frac{15}{90} = \\frac{1}{6}.$$ Summing gives $$\\frac{3}{11} + \\frac{1}{6} = \\frac{18 + 11}{66} = \\frac{29}{66}.$$ Since $\\gcd(29,\\ 66) = 1$, $p + q = 29 + 66 = 95$.',
  },
  {
    id: 'C-NT-8',
    paper: 'C',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'How many ordered pairs of positive integers $(a,\\ b)$ with $a < b$ satisfy $$\\frac{1}{a} + \\frac{1}{b} = \\frac{1}{6}?$$',
    answer: '$4$',
    acceptedAnswers: ['4'],
    unit: 'pairs',
    answerHint: 'Enter a whole number',
    solution:
      'Clearing denominators gives $6a + 6b = ab$, which rearranges to $$(a - 6)(b - 6) = 36.$$ Because $a < b$, we count positive factor pairs $(d_1,\\ d_2)$ of $36$ with $d_1 < d_2$: $(1,\\ 36)$, $(2,\\ 18)$, $(3,\\ 12)$, and $(4,\\ 9)$. These correspond to the $4$ solutions $(7,\\ 42)$, $(8,\\ 24)$, $(9,\\ 18)$, and $(10,\\ 15)$.',
  },

  /* ===================== 2. WORD PROBLEMS & APPLIED MATH (8) ===================== */
  {
    id: 'C-WP-1',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Intermediate',
    prompt:
      'Two positive quantities $A$ and $B$ are in the ratio $4 : 3$. When $A$ is decreased by $12$ and $B$ is increased by $12$, the ratio becomes $2 : 3$. Determine the value of $A + B$.',
    answer: '$70$',
    acceptedAnswers: ['70'],
    answerHint: 'Enter a whole number',
    solution:
      'The sum $A + B$ remains invariant. Express both ratios with common total $\\operatorname{lcm}(7,\\ 5) = 35$ units: $$4 : 3 = 20 : 15, \\qquad 2 : 3 = 14 : 21.$$ Quantity $A$ decreases by $20 - 14 = 6$ units, corresponding to $12$. Thus $1\\text{ unit} = 2$, and $A + B = 35 \\times 2 = 70$.',
  },
  {
    id: 'C-WP-2',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Intermediate',
    prompt:
      'A positive number is increased by $25\\%$; the resulting value is decreased by $20\\%$; and that result is decreased by $10\\%$. What is the net percentage decrease relative to the original number?',
    answer: '$10\\%$',
    acceptedAnswers: ['10', '10%'],
    unit: '%',
    answerHint: 'Enter the percentage decrease',
    solution:
      'Multiply the sequential scale factors: $$1.25 \\times 0.80 \\times 0.90 = 1.00 \\times 0.90 = 0.90.$$ The final value equals $90\\%$ of the original, a net decrease of $10\\%$.',
  },
  {
    id: 'C-WP-3',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Challenge',
    prompt:
      'A marked value is set $40\\%$ above cost $C$, and a sale value is set $15\\%$ below the marked value. If the difference between the sale value and $C$ equals $\\$57$, determine $C$.',
    answer: '$\\$300$',
    acceptedAnswers: ['300', '$300'],
    unit: '$',
    answerHint: 'Enter the numeric value in dollars',
    solution:
      'The sale value equals $1.40 \\times 0.85 \\times C = 1.19C$. Thus the net gain is $1.19C - C = 0.19C = 57$, which yields $$C = \\frac{57}{0.19} = \\$300.$$',
  },
  {
    id: 'C-WP-4',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Intermediate',
    prompt:
      'Points $A$ and $B$ are $315\\text{ km}$ apart. Object $P$ travels from $A$ to $B$ at a constant speed of $50\\text{ km/h}$. Thirty minutes after $P$ departs, Object $Q$ travels from $B$ to $A$ at a constant speed of $66\\text{ km/h}$. How many hours after $Q$ departs do $P$ and $Q$ meet?',
    answer: '$2.5\\text{ hours}$',
    acceptedAnswers: ['2.5', '5/2'],
    unit: 'hours',
    answerHint: 'Enter a decimal or fraction in hours',
    solution:
      'During the initial $0.5\\text{ h}$, $P$ covers $50 \\times 0.5 = 25\\text{ km}$, leaving $315 - 25 = 290\\text{ km}$ between $P$ and $Q$. Their combined closing speed is $50 + 66 = 116\\text{ km/h}$, so the time until meeting is $$\\frac{290}{116} = \\frac{5}{2} = 2.5\\text{ hours}.$$',
  },
  {
    id: 'C-WP-5',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Challenge',
    prompt:
      'Object $P$ departs origin $O$ along a straight ray at a constant speed of $18\\text{ km/h}$. Forty minutes later, Object $Q$ departs $O$ along the same ray at a constant speed of $30\\text{ km/h}$. At what distance from $O$ does $Q$ overtake $P$?',
    answer: '$30\\text{ km}$',
    acceptedAnswers: ['30'],
    unit: 'km',
    answerHint: 'Enter the distance in km',
    solution:
      'Forty minutes equals $\\dfrac{2}{3}\\text{ h}$, giving $P$ a lead of $18 \\times \\dfrac{2}{3} = 12\\text{ km}$. The relative speed is $30 - 18 = 12\\text{ km/h}$, so overtaking occurs $12 \\div 12 = 1\\text{ h}$ after $Q$ departs. At that instant, $Q$ is $30 \\times 1 = 30\\text{ km}$ from $O$.',
  },
  {
    id: 'C-WP-6',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Intermediate',
    prompt:
      'A set of $12$ numbers has arithmetic mean $78$. When two numbers $x$ and $y$ satisfying $x - y = 8$ are added to the set, the arithmetic mean increases to $80$. Find the value of $x$.',
    answer: '$96$',
    acceptedAnswers: ['96'],
    answerHint: 'Enter a whole number',
    solution:
      'The sum of the original $12$ numbers is $12 \\times 78 = 936$, and the new sum of all $14$ numbers is $14 \\times 80 = 1120$. Thus $x + y = 1120 - 936 = 184$. Adding $x - y = 8$ gives $2x = 192$, so $x = 96$.',
  },
  {
    id: 'C-WP-7',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Challenge',
    prompt:
      'A queue has an initial length $Q$ and receives new arrivals at a constant rate $r$. Three identical gates clear the entire queue in $30\\text{ min}$, while five identical gates clear it in $15\\text{ min}$. How many minutes are required for seven identical gates to clear the queue?',
    answer: '$10\\text{ minutes}$',
    acceptedAnswers: ['10'],
    unit: 'min',
    answerHint: 'Enter the time in minutes',
    solution:
      'Normalize the clearing rate of $1$ gate to $1$ unit per minute. Then $$Q + 30r = 3 \\times 30 = 90, \\qquad Q + 15r = 5 \\times 15 = 75.$$ Subtracting gives $15r = 15 \\implies r = 1$ and $Q = 60$. With $7$ gates, the net clearing rate is $7 - 1 = 6$ units per minute, requiring $$60 \\div 6 = 10\\text{ minutes}.$$',
  },
  {
    id: 'C-WP-8',
    paper: 'C',
    topic: 'Word Problems & Applied Math',
    difficulty: 'Intermediate',
    prompt:
      'A quantity $V$ undergoes three successive reductions: first $\\dfrac{1}{3}$ of $V$ is removed; next $\\dfrac{1}{4}$ of the remaining amount plus $10$ units are removed; finally $\\dfrac{1}{2}$ of what remains is removed, leaving $25$ units. Determine $V$.',
    answer: '$120$',
    acceptedAnswers: ['120'],
    answerHint: 'Enter a whole number',
    solution:
      'Invert each stage in reverse order. Before Stage $3$: $25 \\times 2 = 50$. Adding back the $10$ units removed in Stage $2$ gives $60$, which equals $\\dfrac{3}{4}$ of the amount after Stage $1$, so that amount is $60 \\div \\dfrac{3}{4} = 80$. That equals $\\dfrac{2}{3}V$, yielding $$V = 80 \\div \\frac{2}{3} = 120.$$',
  },

  /* ===================== 3. PATTERNS, ALGEBRA & LOGIC (8) ===================== */
  {
    id: 'C-PA-1',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Intermediate',
    prompt:
      'A sequence satisfies $a_1 = 2$, $a_2 = 4$, and for every integer $n \\ge 3$, $a_n$ equals the units digit of $a_{n-1} + a_{n-2}$. Find $a_{2026}$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a single digit (0–9)',
    solution:
      'Compute terms until the initial pair $(2,\\ 4)$ recurs: $$2,4,6,0,6,6,2,8,0,8,8,6,4,0,4,4,8,2,0,2 \\mid 2,4,\\ldots$$ The sequence is purely periodic with period $20$. Since $2026 = 20 \\times 101 + 6$, we obtain $a_{2026} = a_6 = 6$.',
  },
  {
    id: 'C-PA-2',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Intermediate',
    prompt:
      'Determine the $20\\text{th}$ term of the sequence defined by $$3,\\ 7,\\ 13,\\ 21,\\ 31,\\ \\ldots$$ whose first differences form an arithmetic progression.',
    answer: '$421$',
    acceptedAnswers: ['421'],
    answerHint: 'Enter a whole number',
    solution:
      'The first differences are $4,\\ 6,\\ 8,\\ 10,\\ \\ldots$ (common second difference $2$). Each term matches the closed form $a_n = n^2 + n + 1$ (since $a_1 = 3$, $a_2 = 7$, $a_3 = 13$). Therefore $$a_{20} = 20^2 + 20 + 1 = 421.$$',
  },
  {
    id: 'C-PA-3',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Challenge',
    prompt:
      'For all positive numbers $m$ and $n$, define the binary operation $$m \\star n = \\frac{mn}{m + n}.$$ Find the positive number $x$ such that $$(x \\star 10) \\star (x \\star 15) = 3.$$',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a whole number',
    solution:
      'Take reciprocals of the defining rule: $$\\frac{1}{m \\star n} = \\frac{m + n}{mn} = \\frac{1}{m} + \\frac{1}{n}.$$ Applying this identity twice to $(x \\star 10) \\star (x \\star 15) = 3$ yields $$\\frac{1}{x} + \\frac{1}{10} + \\frac{1}{x} + \\frac{1}{15} = \\frac{1}{3}.$$ Since $\\dfrac{1}{10} + \\dfrac{1}{15} = \\dfrac{5}{30} = \\dfrac{1}{6}$, we get $$\\frac{2}{x} = \\frac{1}{3} - \\frac{1}{6} = \\frac{1}{6} \\implies x = 12.$$',
  },
  {
    id: 'C-PA-4',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Intermediate',
    prompt:
      'In the $3 \\times 3$ magic square shown, every row, every column, and both main diagonals have the same sum. Determine the value of $x$.',
    answer: '$14$',
    acceptedAnswers: ['14'],
    answerHint: 'Enter a whole number',
    solution:
      'In any $3 \\times 3$ magic square, the magic constant equals $3$ times the central entry: $3 \\times 10 = 30$. From the top row, the top middle entry is $30 - 13 - 11 = 6$. From the middle column, $$x = 30 - 6 - 10 = 14.$$',
    diagramId: 'paperC_magic_square',
  },
  {
    id: 'C-PA-5',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Intermediate',
    prompt:
      'For an integer $n \\in \\{1,\\ 2,\\ 3,\\ 4\\}$, consider the four statements: (I) $n$ is a multiple of $2$; (II) $n \\ge 3$; (III) $n$ is prime; (IV) $n < 2$. If exactly one of these four statements is true, find the value of $n$.',
    answer: '$1$',
    acceptedAnswers: ['1'],
    answerHint: 'Enter a single integer (1–4)',
    solution:
      'Test each value of $n$: for $n = 1$, (I) F, (II) F, (III) F, (IV) T ($1$ true); for $n = 2$, (I) T, (II) F, (III) T, (IV) F ($2$ true); for $n = 3$, (I) F, (II) T, (III) T, (IV) F ($2$ true); for $n = 4$, (I) T, (II) T, (III) F, (IV) F ($2$ true). Only $n = 1$ yields exactly one true statement.',
  },
  {
    id: 'C-PA-6',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Challenge',
    prompt:
      'Two numbers $x$ and $y$ satisfy the system $$5x + 3y = 29, \\qquad 3x + 5y = 27.$$ Compute the exact value of $x^2 - y^2$.',
    answer: '$7$',
    acceptedAnswers: ['7'],
    answerHint: 'Enter a whole number',
    solution:
      'Add the two equations to obtain $8(x + y) = 56 \\implies x + y = 7$. Subtract the second equation from the first to obtain $2(x - y) = 2 \\implies x - y = 1$. Factoring as a difference of squares gives $$x^2 - y^2 = (x + y)(x - y) = 7 \\times 1 = 7.$$',
  },
  {
    id: 'C-PA-7',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Challenge',
    prompt:
      'What is the minimum number of elements that must be selected from $\\{1,\\ 2,\\ 3,\\ \\ldots,\\ 50\\}$ to guarantee that some two distinct selected elements sum to $51$?',
    answer: '$26$',
    acceptedAnswers: ['26'],
    unit: 'integers',
    answerHint: 'Enter a whole number',
    solution:
      'Partition $\\{1,\\ 2,\\ \\ldots,\\ 50\\}$ into $25$ disjoint complementary pairs: $$(1,\\ 50),\\ (2,\\ 49),\\ \\ldots,\\ (25,\\ 26).$$ Selecting $25$ integers allows choosing one element from each pair without creating a sum of $51$. By the Pigeonhole Principle, selecting $26$ integers forces at least two elements to lie in the same pair, guaranteeing a sum of $51$.',
  },
  {
    id: 'C-PA-8',
    paper: 'C',
    topic: 'Patterns, Algebra & Logic',
    difficulty: 'Challenge',
    prompt:
      'Given $x > 0$ and $$x + \\frac{1}{x} = 5,$$ evaluate $$x^2 + \\frac{1}{x^2}.$$',
    answer: '$23$',
    acceptedAnswers: ['23'],
    answerHint: 'Enter a whole number',
    solution:
      'Squaring both sides yields $$\\left(x + \\frac{1}{x}\\right)^2 = x^2 + 2 + \\frac{1}{x^2} = 25.$$ Subtracting $2$ gives $$x^2 + \\frac{1}{x^2} = 23.$$',
  },

  /* ===================== 4. GEOMETRY (8 — ALL WITH FIGURES) ===================== */
  {
    id: 'C-GE-1',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Foundation',
    prompt:
      'In square $ABCD$ of side length $10\\text{ cm}$, $M$ is the midpoint of $CD$ and $N$ is the midpoint of $BC$. Compute the area of shaded $\\triangle AMN$.',
    answer: '$37.5\\text{ cm}^2$',
    acceptedAnswers: ['37.5', '75/2'],
    unit: 'cm²',
    answerHint: 'Enter a decimal or fraction in cm²',
    solution:
      'Subtract the three exterior right triangles from square $ABCD$ (area $100\\text{ cm}^2$): $$[AMN] = 100 - \\frac{10 \\times 5}{2} - \\frac{10 \\times 5}{2} - \\frac{5 \\times 5}{2} = 100 - 25 - 25 - 12.5 = 37.5\\text{ cm}^2.$$',
    diagramId: 'paperC_shaded_square',
  },
  {
    id: 'C-GE-2',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$, $AB = AC$, and point $D$ lies on side $AC$ such that $BC = BD = AD$, as shown. Compute the degree measure of $\\angle A$.',
    answer: '$36^\\circ$',
    acceptedAnswers: ['36'],
    unit: '°',
    answerHint: 'Enter the angle measure in degrees',
    solution:
      'Let $\\angle A = x$. Because $AD = BD$, $\\angle ABD = x$. By the Exterior Angle Theorem on $\\triangle ABD$, $\\angle BDC = 2x$. Because $BD = BC$, $\\angle BCD = 2x$. Because $AB = AC$, $\\angle ABC = \\angle ACB = 2x$. Summing angles in $\\triangle ABC$ gives $$x + 2x + 2x = 180^\\circ \\implies 5x = 180^\\circ \\implies x = 36^\\circ.$$',
    diagramId: 'paperC_isosceles_chain',
  },
  {
    id: 'C-GE-3',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'A square of side length $14\\text{ cm}$ contains two inward semicircles constructed on its left and right sides as diameters. Taking $\\pi = \\dfrac{22}{7}$, compute the area of the shaded region outside both semicircles.',
    answer: '$42\\text{ cm}^2$',
    acceptedAnswers: ['42'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'Together the two semicircles form one circle of diameter $14\\text{ cm}$ (radius $7\\text{ cm}$). Subtract its area from the square: $$14^2 - \\frac{22}{7} \\times 7^2 = 196 - 154 = 42\\text{ cm}^2.$$',
    diagramId: 'paperC_semicircle_composite',
  },
  {
    id: 'C-GE-4',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'Inside a square of side length $14\\text{ cm}$, two quarter circles of radius $14\\text{ cm}$ are centered at opposite vertices, forming the shaded intersection region shown. Taking $\\pi = \\dfrac{22}{7}$, compute the area of the shaded region.',
    answer: '$112\\text{ cm}^2$',
    acceptedAnswers: ['112'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'By inclusion–exclusion, the sum of the two quarter circles covers the square once plus the shaded overlap once. Each quarter circle has area $$\\frac{1}{4} \\times \\frac{22}{7} \\times 14^2 = 154\\text{ cm}^2.$$ Subtracting the square’s area yields $$2 \\times 154 - 14^2 = 308 - 196 = 112\\text{ cm}^2.$$',
    diagramId: 'paperC_leaf_square',
  },
  {
    id: 'C-GE-5',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'The shaded region shown is bounded above by a semicircle of diameter $28\\text{ cm}$ and below by two semicircles of diameter $14\\text{ cm}$ each. Taking $\\pi = \\dfrac{22}{7}$, compute the perimeter of the shaded region.',
    answer: '$88\\text{ cm}$',
    acceptedAnswers: ['88'],
    unit: 'cm',
    answerHint: 'Enter the perimeter in cm',
    solution:
      'Sum the three semicircular arcs (outer radius $14\\text{ cm}$ and two inner radii $7\\text{ cm}$): $$\\pi(14) + \\pi(7) + \\pi(7) = 28\\pi = 28 \\times \\frac{22}{7} = 88\\text{ cm}.$$',
    diagramId: 'paperC_semicircle_perim',
  },
  {
    id: 'C-GE-6',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A circle is inscribed in a square of side length $14\\text{ cm}$, and a smaller square is inscribed in that circle, as shown. Taking $\\pi = \\dfrac{22}{7}$, compute the area of the shaded region inside the circle and outside the inner square.',
    answer: '$56\\text{ cm}^2$',
    acceptedAnswers: ['56'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'The circle has radius $7\\text{ cm}$, so its area is $\\dfrac{22}{7} \\times 7^2 = 154\\text{ cm}^2$. The inner square has diagonal equal to the circle’s diameter $14\\text{ cm}$, so its area is $\\dfrac{14^2}{2} = 98\\text{ cm}^2$. Hence the shaded area is $$154 - 98 = 56\\text{ cm}^2.$$',
    diagramId: 'paperC_inscribed_circle',
  },
  {
    id: 'C-GE-7',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'In convex quadrilateral $ABCD$, diagonals $AC$ and $BD$ intersect at $E$. Given $[ABE] = 18\\text{ cm}^2$, $[BCE] = 24\\text{ cm}^2$, and $[CDE] = 36\\text{ cm}^2$, compute $[ADE]$.',
    answer: '$27\\text{ cm}^2$',
    acceptedAnswers: ['27'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'Triangles with equal altitude have areas proportional to their bases. Along diagonal $AC$, $\\dfrac{[ABE]}{[BCE]} = \\dfrac{AE}{EC} = \\dfrac{[ADE]}{[CDE]}$, giving $$[ADE] = \\frac{[ABE] \\times [CDE]}{[BCE]} = \\frac{18 \\times 36}{24} = 27\\text{ cm}^2.$$',
    diagramId: 'paperC_quad_area_ratio',
  },
  {
    id: 'C-GE-8',
    paper: 'C',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$ with $[ABC] = 36\\text{ cm}^2$, segments $AB$, $BC$, and $CA$ are extended beyond $B$, $C$, and $A$ to points $D$, $E$, and $F$ such that $BD = AB$, $CE = BC$, and $AF = CA$. Compute $[DEF]$.',
    answer: '$252\\text{ cm}^2$',
    acceptedAnswers: ['252'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'For $\\triangle BDE$, $BD = AB$ and $BE = 2BC$ share the vertex angle supplement with $\\triangle ABC$, so $[BDE] = 2 \\times [BDC] = 2 \\times [ABC] = 72\\text{ cm}^2$. By symmetry, $[CEF] = [AFD] = 72\\text{ cm}^2$. Summing gives $$[DEF] = [ABC] + 3 \\times 72 = 36 + 216 = 252\\text{ cm}^2.$$',
    diagramId: 'paperC_extended_triangle',
  },

  /* ===================== 5. COMBINATORICS (8 — NO PROBABILITY) ===================== */
  {
    id: 'C-CO-1',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Foundation',
    prompt:
      'How many four digit odd integers can be formed using distinct digits chosen from $\\{0,\\ 1,\\ 2,\\ 3,\\ 4,\\ 5\\}$?',
    answer: '$144$',
    acceptedAnswers: ['144'],
    answerHint: 'Enter a whole number',
    solution:
      'Assign the most restricted positions first: the units digit must lie in $\\{1,\\ 3,\\ 5\\}$ ($3$ choices); the thousands digit cannot be $0$ or the chosen units digit ($4$ choices); the hundreds digit has $4$ remaining choices; the tens digit has $3$. Total $= 3 \\times 4 \\times 4 \\times 3 = 144$.',
  },
  {
    id: 'C-CO-2',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many permutations of the set $\\{1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6\\}$ have the elements $1$ and $2$ placed in adjacent positions?',
    answer: '$240$',
    acceptedAnswers: ['240'],
    answerHint: 'Enter a whole number',
    solution:
      'Treat the adjacent pair $(1,\\ 2)$ as a single block. There are $5$ objects to order in $5! = 120$ ways, and the two elements inside the block can be ordered in $2! = 2$ ways. Total $= 120 \\times 2 = 240$.',
  },
  {
    id: 'C-CO-3',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many four element subsets of $\\{1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6,\\ 7,\\ 8,\\ 9\\}$ contain at least $2$ even integers?',
    answer: '$81$',
    acceptedAnswers: ['81'],
    answerHint: 'Enter a whole number',
    solution:
      'The set contains $4$ even integers $\\{2,\\ 4,\\ 6,\\ 8\\}$ and $5$ odd integers $\\{1,\\ 3,\\ 5,\\ 7,\\ 9\\}$. Sum over cases by the number of even integers: $$\\binom{4}{2}\\binom{5}{2} + \\binom{4}{3}\\binom{5}{1} + \\binom{4}{4}\\binom{5}{0} = 6(10) + 4(5) + 1(1) = 81.$$',
  },
  {
    id: 'C-CO-4',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'Determine the number of diagonals in a convex polygon with $12$ sides.',
    answer: '$54$',
    acceptedAnswers: ['54'],
    unit: 'diagonals',
    answerHint: 'Enter a whole number',
    solution:
      'Every pair of distinct vertices determines either a side or a diagonal. Subtracting the $12$ sides gives $$\\binom{12}{2} - 12 = \\frac{12 \\times 11}{2} - 12 = 66 - 12 = 54.$$',
  },
  {
    id: 'C-CO-5',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many ordered triples of positive integers $(a,\\ b,\\ c)$ satisfy $$a + b + c = 12?$$',
    answer: '$55$',
    acceptedAnswers: ['55'],
    unit: 'triples',
    answerHint: 'Enter a whole number',
    solution:
      'By Stars and Bars, place $2$ dividers among the $11$ internal gaps between $12$ identical units: $$\\binom{12 - 1}{3 - 1} = \\binom{11}{2} = \\frac{11 \\times 10}{2} = 55.$$',
  },
  {
    id: 'C-CO-6',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'Ten distinct points lie on the sides of a rectangle (excluding vertices): $3$ on the top edge, $3$ on the bottom edge, $2$ on the left edge, and $2$ on the right edge, as shown. How many nondegenerate triangles can be formed with vertices among these $10$ points?',
    answer: '$118$',
    acceptedAnswers: ['118'],
    unit: 'triangles',
    answerHint: 'Enter a whole number',
    solution:
      'Total three point subsets equal $\\binom{10}{3} = 120$. The only collinear triples are the $3$ points on the top edge and the $3$ points on the bottom edge ($2$ triples total). Subtracting gives $$120 - 2 = 118.$$',
    diagramId: 'paperC_rect_points',
  },
  {
    id: 'C-CO-7',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many nondegenerate triangles have all three vertices among the $9$ lattice points of the $3 \\times 3$ grid shown?',
    answer: '$76$',
    acceptedAnswers: ['76'],
    unit: 'triangles',
    answerHint: 'Enter a whole number',
    solution:
      'There are $\\binom{9}{3} = 84$ triples of points. Subtract the collinear triples: $3$ rows, $3$ columns, and $2$ main diagonals ($8$ total), leaving $$84 - 8 = 76.$$',
    diagramId: 'paperC_grid_3x3_tri',
  },
  {
    id: 'C-CO-8',
    paper: 'C',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many integers $n$ with $1 \\le n \\le 1000$ are divisible by at least one of $2$, $3$, or $5$?',
    answer: '$734$',
    acceptedAnswers: ['734'],
    answerHint: 'Enter a whole number',
    solution:
      'Apply three set Inclusion–Exclusion using floor division $\\lfloor 1000/d \\rfloor$: $$500 + 333 + 200 - (166 + 100 + 66) + 33 = 1033 - 332 + 33 = 734.$$',
  },
];
