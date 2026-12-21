import type { Question } from '../types';

export const PAPER_F_QUESTIONS: Question[] = [
  /* =========================================================================
   * 1. ALGEBRA & FUNCTIONAL/PIECEWISE EQUATIONS (10 Questions)
   * ========================================================================= */
  {
    id: 'F-AF-1',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Let $\\lfloor x \\rfloor$ denote the greatest integer less than or equal to $x$, and let $\\{x\\} = x - \\lfloor x \\rfloor$ denote its fractional part. Find the sum of $|x|$ over all real solutions $x$ to $$7\\{x\\} = x + \\lfloor x \\rfloor^2.$$',
    answer: '$4$',
    acceptedAnswers: ['4'],
    answerHint: 'Enter a whole number',
    solution:
      'Write $x = n + f$ where $n = \\lfloor x \\rfloor \\in \\mathbb{Z}$ and $f = \\{x\\} \\in [0, 1)$. Substituting gives $7f = (n + f) + n^2 \\implies 6f = n^2 + n = n(n + 1)$, so $$f = \\dfrac{n(n + 1)}{6}.$$ The constraint $0 \\le f < 1$ requires $0 \\le n(n + 1) < 6$. Note that $n = -3$ and $n = 2$ yield $f = 1$, which is excluded since $\\{x\\} < 1$. The valid integers are $n \\in \\{-2, -1, 0, 1\\}$: for $n = -2$, $f = \\dfrac{1}{3} \\implies x = -2 + \\dfrac{1}{3} = -\\dfrac{5}{3}$; for $n = -1$, $x = -1$; for $n = 0$, $x = 0$; and for $n = 1$, $f = \\dfrac{1}{3} \\implies x = \\dfrac{4}{3}$. Summing absolute values gives $$\\dfrac{5}{3} + 1 + 0 + \\dfrac{4}{3} = 4.$$',
  },
  {
    id: 'F-AF-2',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Let $\\{x\\} = x - \\lfloor x \\rfloor$ denote the fractional part of $x$. How many real numbers $x$ in the closed interval $1 \\le x \\le 10$ satisfy $$\\left\\{x^2\\right\\} = \\{x\\}^2?$$',
    answer: '$91$',
    acceptedAnswers: ['91'],
    answerHint: 'Enter a whole number',
    solution:
      'Write $x = n + f$ with $n = \\lfloor x \\rfloor \\in \\mathbb{Z}$ and $0 \\le f < 1$. Then $x^2 = n^2 + 2nf + f^2$. Because $0 \\le f^2 < 1$, we have $\\{x^2\\} = f^2$ if and only if $x^2 - f^2 = n^2 + 2nf$ is an integer, which holds if and only if $2nf \\in \\mathbb{Z}$. For each $n \\in \\{1, 2, \\dots, 9\\}$, $0 \\le 2nf < 2n$ yields exactly $2n$ valid values $f = \\dfrac{k}{2n}$ ($k = 0, 1, \\dots, 2n - 1$). Including the endpoint $x = 10$ (where $\\{100\\} = 0 = \\{10\\}^2$), the total count is $$1 + \\sum_{n=1}^{9} 2n = 1 + 9 \\cdot 10 = 91.$$',
  },
  {
    id: 'F-AF-3',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Find the total length of all real intervals of $x$ satisfying the nested absolute value inequality $$\\big|\\,x^2 - 7|x| + 9\\,\\big| \\le 3.$$',
    answer: '$8$',
    acceptedAnswers: ['8'],
    answerHint: 'Enter a whole number',
    solution:
      'Let $u = |x| \\ge 0$. The inequality $-3 \\le u^2 - 7u + 9 \\le 3$ splits into two quadratic inequalities: $$u^2 - 7u + 6 \\le 0 \\iff (u - 1)(u - 6) \\le 0 \\iff 1 \\le u \\le 6,$$ and $$u^2 - 7u + 12 \\ge 0 \\iff (u - 3)(u - 4) \\ge 0 \\iff u \\le 3 \\text{ or } u \\ge 4.$$ Intersecting these gives $u = |x| \\in [1, 3] \\cup [4, 6]$, so $x \\in [-6, -4] \\cup [-3, -1] \\cup [1, 3] \\cup [4, 6]$. Each of the four disjoint intervals has length $2$, giving a total length of $4 \\times 2 = 8$.',
  },
  {
    id: 'F-AF-4',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'A function $f : \\mathbb{R} \\setminus \\{0, 1\\} \\to \\mathbb{R}$ satisfies $$f(x) + 2f\\!\\left(\\dfrac{1}{1 - x}\\right) = 6x^2 + 3x$$ for all real $x \\neq 0, 1$. Find the exact value of $f(2)$.',
    answer: '$4$',
    acceptedAnswers: ['4'],
    answerHint: 'Enter a number',
    solution:
      'Notice that the map $T(x) = \\dfrac{1}{1 - x}$ forms a $3$-cycle on $2 \\mapsto -1 \\mapsto \\dfrac{1}{2} \\mapsto 2$. Evaluating the functional equation at these three inputs gives: $$f(2) + 2f(-1) = 30, \\qquad f(-1) + 2f\\!\\left(\\tfrac{1}{2}\\right) = 3, \\qquad f\\!\\left(\\tfrac{1}{2}\\right) + 2f(2) = 3.$$ Taking $(\\text{Eq. }1) - 2(\\text{Eq. }2) + 4(\\text{Eq. }3)$ eliminates $f(-1)$ and $f\\!\\left(\\dfrac{1}{2}\\right)$: $$f(2) + 8f(2) = 30 - 6 + 12 = 36 \\implies 9f(2) = 36 \\implies f(2) = 4.$$',
  },
  {
    id: 'F-AF-5',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'A function $f : \\mathbb{Z}^+ \\to \\mathbb{Z}^+$ satisfies $f(1) = 4$ and $$f(m + n) = f(m) + f(n) + 3mn(m + n)$$ for all positive integers $m$ and $n$. Find the exact value of $f(10)$.',
    answer: '$1030$',
    acceptedAnswers: ['1030'],
    answerHint: 'Enter a whole number',
    solution:
      'Recognize $3mn(m + n) = (m + n)^3 - m^3 - n^3$. Define $g(n) = f(n) - n^3$; then the functional equation becomes $$g(m + n) = f(m + n) - (m + n)^3 = \\big(f(m) - m^3\\big) + \\big(f(n) - n^3\\big) = g(m) + g(n).$$ By induction over $\\mathbb{Z}^+$, $g(n) = n \\cdot g(1) = n(f(1) - 1) = 3n$, so $f(n) = n^3 + 3n$. Therefore $$f(10) = 10^3 + 3(10) = 1030.$$',
  },
  {
    id: 'F-AF-6',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Real numbers $a, b, c$ satisfy $a + b + c = 3$, $a^2 + b^2 + c^2 = 11$, and $a^3 + b^3 + c^3 = 33$. Find the exact value of $a^4 + b^4 + c^4$.',
    answer: '$107$',
    acceptedAnswers: ['107'],
    answerHint: 'Enter a whole number',
    solution:
      'Let $p_k = a^k + b^k + c^k$ and let $e_1 = a + b + c = 3$, $e_2 = ab + bc + ca$, $e_3 = abc$. First, $e_2 = \\dfrac{p_1^2 - p_2}{2} = \\dfrac{9 - 11}{2} = -1$. Next, Newton’s identity $p_3 - e_1 p_2 + e_2 p_1 - 3e_3 = 0$ gives $$33 - 3(11) + (-1)(3) - 3e_3 = 0 \\implies e_3 = -1.$$ Thus $a, b, c$ are the roots of $t^3 - 3t^2 - t + 1 = 0$, so $t^4 = 3t^3 + t^2 - t$. Summing over $a, b, c$ yields $$p_4 = 3p_3 + p_2 - p_1 = 3(33) + 11 - 3 = 107.$$',
  },
  {
    id: 'F-AF-7',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Let $a, b, c$ be the side lengths of a triangle. Find the minimum possible value of $$\\dfrac{a}{b + c - a} + \\dfrac{4b}{c + a - b} + \\dfrac{9c}{a + b - c}.$$',
    answer: '$11$',
    acceptedAnswers: ['11'],
    answerHint: 'Enter a whole number',
    solution:
      'Apply the Ravi substitution $x = \\dfrac{b + c - a}{2},\\ y = \\dfrac{c + a - b}{2},\\ z = \\dfrac{a + b - c}{2}$, where $x, y, z > 0$ and $a = y + z,\\ b = z + x,\\ c = x + y$. The expression becomes $$\\dfrac{y + z}{2x} + \\dfrac{4(z + x)}{2y} + \\dfrac{9(x + y)}{2z} = \\dfrac{1}{2}\\left[\\left(\\dfrac{y}{x} + \\dfrac{4x}{y}\\right) + \\left(\\dfrac{z}{x} + \\dfrac{9x}{z}\\right) + \\left(\\dfrac{4z}{y} + \\dfrac{9y}{z}\\right)\\right].$$ By AM–GM on each pair, the three brackets are at least $2\\sqrt{4} = 4$, $2\\sqrt{9} = 6$, and $2\\sqrt{36} = 12$, respectively, giving a lower bound of $\\dfrac{4 + 6 + 12}{2} = 11$. Equality holds simultaneously when $x : y : z = 1 : 2 : 3$ (the $3\\text{–}4\\text{–}5$ triangle $a = 5, b = 4, c = 3$).',
  },
  {
    id: 'F-AF-8',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Real numbers $x$ and $y$ satisfy $x^2 + 2xy + 5y^2 = 9$. Find the maximum possible value of $3x + 11y$.',
    answer: '$15$',
    acceptedAnswers: ['15'],
    answerHint: 'Enter a whole number',
    solution:
      'Complete the square in the constraint: $x^2 + 2xy + 5y^2 = (x + y)^2 + (2y)^2 = 9$. Rewrite the target expression in terms of $(x + y)$ and $(2y)$: $3x + 11y = 3(x + y) + 4(2y)$. By Cauchy–Schwarz, $$(3x + 11y)^2 = \\big(3(x + y) + 4(2y)\\big)^2 \\le (3^2 + 4^2)\\big((x + y)^2 + (2y)^2\\big) = 25 \\cdot 9 = 225,$$ so $3x + 11y \\le 15$. Equality is achieved when $\\dfrac{x + y}{3} = \\dfrac{2y}{4} = \\dfrac{3}{5}$, i.e., $x = \\dfrac{3}{5},\\ y = \\dfrac{6}{5}$.',
  },
  {
    id: 'F-AF-9',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Positive real numbers $a, b, c$ satisfy $ab + bc + ca = 12$. Find the maximum possible value of $$\\dfrac{a}{\\sqrt{a^2 + 12}} + \\dfrac{b}{\\sqrt{b^2 + 12}} + \\dfrac{c}{\\sqrt{c^2 + 12}}.$$',
    answer: '$\\dfrac{3}{2}$',
    acceptedAnswers: ['3/2', '1.5'],
    answerHint: 'Enter a fraction like 3/2 or decimal',
    solution:
      'Replace $12$ with $ab + bc + ca$ inside each radical and factor: $a^2 + 12 = a^2 + ab + bc + ca = (a + b)(a + c)$, and analogously for $b$ and $c$. By AM–GM, $$\\dfrac{a}{\\sqrt{(a + b)(a + c)}} = \\sqrt{\\dfrac{a}{a + b} \\cdot \\dfrac{a}{a + c}} \\le \\dfrac{1}{2}\\left(\\dfrac{a}{a + b} + \\dfrac{a}{a + c}\\right).$$ Summing cyclically pairs complementary fractions: $$\\dfrac{1}{2}\\left(\\dfrac{a + b}{a + b} + \\dfrac{b + c}{b + c} + \\dfrac{c + a}{c + a}\\right) = \\dfrac{3}{2},$$ with equality at $a = b = c = 2$.',
  },
  {
    id: 'F-AF-10',
    paper: 'F',
    topic: 'Algebra & Functional/Piecewise Equations',
    difficulty: 'Challenge',
    prompt:
      'Let $r_1, r_2, r_3, r_4$ be the four roots of $P(x) = x^4 - 6x^3 + 9x^2 + 2x - 7 = 0$. Find the exact value of $$\\dfrac{1}{(r_1 - 2)^2} + \\dfrac{1}{(r_2 - 2)^2} + \\dfrac{1}{(r_3 - 2)^2} + \\dfrac{1}{(r_4 - 2)^2}.$$',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Enter a whole number',
    solution:
      'Shift the polynomial by setting $t = x - 2$, so $Q(t) = P(t + 2) = 0$ has roots $t_i = r_i - 2$. Expanding via Taylor coefficients at $x = 2$: $P(2) = 1$, $P\'(2) = -2$, $\\dfrac{P\'\'(2)}{2} = -3$, $\\dfrac{P\'\'\'(2)}{6} = 2$, giving $$Q(t) = t^4 + 2t^3 - 3t^2 - 2t + 1 = 0.$$ The reciprocals $u_i = \\dfrac{1}{r_i - 2}$ satisfy the reversed polynomial $u^4 - 2u^3 - 3u^2 + 2u + 1 = 0$. By Vieta’s formulas, $\\sum u_i = 2$ and $\\sum_{i < j} u_i u_j = -3$, so $$\\sum_{i=1}^{4} u_i^2 = 2^2 - 2(-3) = 10.$$',
  },

  /* =========================================================================
   * 2. NUMBER THEORY (10 Questions)
   * ========================================================================= */
  {
    id: 'F-NT-1',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Let $\\tau(n)$ denote the number of positive divisors of $n$. Find the smallest positive integer $n$ such that $\\tau(n) = 36$, $\\tau(2n) = 45$, and $\\tau(3n) = 48$.',
    answer: '$1800$',
    acceptedAnswers: ['1800'],
    answerHint: 'Enter a whole number',
    solution:
      'Write $n = 2^a \\cdot 3^b \\cdot k$ with $\\gcd(k, 6) = 1$. Then $\\tau(n) = (a + 1)(b + 1)\\tau(k) = 36$, while $$\\dfrac{\\tau(2n)}{\\tau(n)} = \\dfrac{a + 2}{a + 1} = \\dfrac{45}{36} = \\dfrac{5}{4} \\implies a = 3, \\qquad \\dfrac{\\tau(3n)}{\\tau(n)} = \\dfrac{b + 2}{b + 1} = \\dfrac{48}{36} = \\dfrac{4}{3} \\implies b = 2.$$ Substituting $a = 3$ and $b = 2$ gives $4 \\cdot 3 \\cdot \\tau(k) = 36 \\implies \\tau(k) = 3$, so $k = p^2$ for some prime $p \\ge 5$. Minimizing $n$ takes $p = 5$, yielding $n = 2^3 \\cdot 3^2 \\cdot 5^2 = 1800$.',
  },
  {
    id: 'F-NT-2',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many ordered pairs of positive integers $(a, b)$ satisfy $\\operatorname{lcm}(a, b) = 10800$ and have $\\gcd(a, b)$ equal to a perfect square?',
    answer: '$60$',
    acceptedAnswers: ['60'],
    answerHint: 'Enter a whole number',
    solution:
      'Factor $10800 = 2^4 \\cdot 3^3 \\cdot 5^2$. Writing $a = 2^{x_1} 3^{x_2} 5^{x_3}$ and $b = 2^{y_1} 3^{y_2} 5^{y_3}$, each prime $p^e$ independently requires $\\max(x_i, y_i) = e$ and $\\min(x_i, y_i)$ even: for $2^4$, $(x_1, y_1) \\in \\{(4,0),(0,4),(4,2),(2,4),(4,4)\\}$ ($5$ pairs); for $3^3$, $(x_2, y_2) \\in \\{(3,0),(0,3),(3,2),(2,3)\\}$ ($4$ pairs); for $5^2$, $(x_3, y_3) \\in \\{(2,0),(0,2),(2,2)\\}$ ($3$ pairs). Multiplying gives $5 \\times 4 \\times 3 = 60$ ordered pairs.',
  },
  {
    id: 'F-NT-3',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many integers $k$ with $1 \\le k \\le 100$ can **never** equal the number of trailing zeros at the end of $n!$ (in base $10$) for any positive integer $n$?',
    answer: '$19$',
    acceptedAnswers: ['19'],
    answerHint: 'Enter a whole number',
    solution:
      'The number of trailing zeros of $n!$ is $v_5(n!) = \\lfloor n/5 \\rfloor + \\lfloor n/25 \\rfloor + \\lfloor n/125 \\rfloor + \\cdots$. This function only increases when $n$ hits a multiple of $5$, and each multiple $5m$ produces a strictly larger value than $5(m - 1)$. Checking $n = 405$ gives $$v_5(405!) = 81 + 16 + 3 = 100.$$ Thus, as $m$ runs from $1$ to $81$, $v_5((5m)!)$ achieves exactly $81$ distinct values in $\\{1, 2, \\dots, 100\\}$. Consequently, $100 - 81 = 19$ integers in this range are skipped.',
  },
  {
    id: 'F-NT-4',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the exact number of trailing zeros at the end of the base-$10$ representation of the product $$1! \\cdot 2! \\cdot 3! \\cdots 50!.$$',
    answer: '$262$',
    acceptedAnswers: ['262'],
    unit: 'zeros',
    answerHint: 'Enter a whole number',
    solution:
      'Because factors of $2$ outnumber factors of $5$, the number of trailing zeros equals $\\sum_{k=1}^{50} v_5(k!)$. Counting each multiple of $5$ across all factorials containing it: each multiple $5j$ ($j = 1, \\dots, 10$) appears in $(51 - 5j)$ factorials, contributing $$46 + 41 + 36 + 31 + 26 + 21 + 16 + 11 + 6 + 1 = \\dfrac{10(46 + 1)}{2} = 235.$$ Multiples of $25$ contribute an extra factor of $5$: $25$ appears in $26$ factorials and $50$ appears in $1$, adding $26 + 1 = 27$. Total trailing zeros $= 235 + 27 = 262$.',
  },
  {
    id: 'F-NT-5',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many ordered pairs of integers $(x, y)$ (allowing positive, negative, or zero values) satisfy the Diophantine equation $$x^2 + xy + y^2 = 49?$$',
    answer: '$18$',
    acceptedAnswers: ['18'],
    answerHint: 'Enter a whole number',
    solution:
      'Multiply by $4$ and complete the square: $(2x + y)^2 + 3y^2 = 196$. Hence $3y^2 \\le 196 \\implies |y| \\le 8$. Testing $|y| \\in \\{0, 1, \\dots, 8\\}$ for $196 - 3y^2$ to be a perfect square: $y = 0 \\implies 2x = \\pm 14$ ($2$ pairs); $|y| = 3 \\implies (2x + y)^2 = 169 = 13^2$ ($4$ pairs); $|y| = 5 \\implies 121 = 11^2$ ($4$ pairs); $|y| = 7 \\implies 49 = 7^2$ ($4$ pairs); $|y| = 8 \\implies 4 = 2^2$ ($4$ pairs). Summing gives $2 + 4 + 4 + 4 + 4 = 18$ ordered integer pairs.',
  },
  {
    id: 'F-NT-6',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many ordered pairs of **non-zero** integers $(x, y)$ (positive or negative) satisfy $$\\dfrac{2}{x} + \\dfrac{3}{y} = \\dfrac{1}{6}?$$',
    answer: '$31$',
    acceptedAnswers: ['31'],
    answerHint: 'Enter a whole number',
    solution:
      'Clear denominators by multiplying by $6xy$: $12y + 18x = xy \\implies (x - 12)(y - 18) = 216 = 2^3 \\cdot 3^3$. The positive integer $216$ has $\\tau(216) = (3 + 1)(3 + 1) = 16$ positive divisors, yielding $16$ positive factor pairs and $16$ negative factor pairs ($32$ integer pairs total). However, the negative pair $(-12, -18)$ produces $x = 0, y = 0$, which is excluded since $x, y \\neq 0$; every other factor pair gives non-zero $x$ and $y$. Thus there are $32 - 1 = 31$ valid pairs.',
  },
  {
    id: 'F-NT-7',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the remainder when the power tower $$3^{7^{2026}}$$ is divided by $100$.',
    answer: '$83$',
    acceptedAnswers: ['83'],
    answerHint: 'Enter a whole number',
    solution:
      'Since $3^4 = 81$, we have $3^{20} = (1 + 80)^5 \\equiv 1 + 5(80) \\equiv 1 \\pmod{100}$ (matching Carmichael’s $\\lambda(100) = \\operatorname{lcm}(\\varphi(4), \\varphi(25)) = 20$). Thus we only need the exponent $7^{2026} \\pmod{20}$. Because $7^4 = 2401 \\equiv 1 \\pmod{20}$ and $2026 \\equiv 2 \\pmod{4}$, $$7^{2026} \\equiv 7^2 = 49 \\equiv 9 \\pmod{20}.$$ Therefore $3^{7^{2026}} \\equiv 3^9 = (3^4)^2 \\cdot 3 = 81^2 \\cdot 3 \\equiv 61 \\cdot 3 = 183 \\equiv 83 \\pmod{100}$.',
  },
  {
    id: 'F-NT-8',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the remainder when $$2^{2025} + 3^{2025} + 5^{2025}$$ is divided by $91$.',
    answer: '$76$',
    acceptedAnswers: ['76'],
    answerHint: 'Enter a whole number',
    solution:
      'Factor $91 = 7 \\times 13$. Modulo $7$, Fermat’s Little Theorem gives $a^6 \\equiv 1 \\pmod{7}$, and $2025 \\equiv 3 \\pmod{6}$, so $$2^{2025} + 3^{2025} + 5^{2025} \\equiv 2^3 + 3^3 + 5^3 = 8 + 27 + 125 \\equiv 1 + 6 + 6 \\equiv 6 \\pmod{7}.$$ Modulo $13$, $2025 = 12(168) + 9$, and $2^6 \\equiv -1$, $3^3 \\equiv 1$, $5^2 \\equiv -1 \\pmod{13}$, yielding $$2^9 + 3^9 + 5^9 \\equiv (-8) + 1 + 5 = -2 \\equiv 11 \\pmod{13}.$$ By CRT, $x = 13k + 11 \\equiv -k + 4 \\equiv 6 \\pmod{7} \\implies k \\equiv 5 \\pmod{7}$, so $x = 13(5) + 11 = 76$.',
  },
  {
    id: 'F-NT-9',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Let $A = \\underbrace{333\\dots3}_{80\\text{ digits}}$ and $B = \\underbrace{444\\dots4}_{80\\text{ digits}}$. Find the sum of the base-$10$ digits of the integer $A^2 + B$.',
    answer: '$320$',
    acceptedAnswers: ['320'],
    answerHint: 'Enter a whole number',
    solution:
      'Write both repeated-digit integers using powers of $10$ with $n = 80$: $A = \\dfrac{10^n - 1}{3}$ and $B = \\dfrac{4(10^n - 1)}{9}$. Then $$A^2 + B = \\dfrac{10^{2n} - 2 \\cdot 10^n + 1}{9} + \\dfrac{4 \\cdot 10^n - 4}{9} = \\dfrac{10^{2n} + 2 \\cdot 10^n - 3}{9} = \\dfrac{10^n(10^n - 1)}{9} + \\dfrac{3(10^n - 1)}{9}.$$ In base $10$, this equals $\\underbrace{111\\dots1}_{80\\text{ digits}}\\underbrace{333\\dots3}_{80\\text{ digits}}$, whose digit sum is $80(1) + 80(3) = 320$.',
  },
  {
    id: 'F-NT-10',
    paper: 'F',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Let $R_n = \\underbrace{111\\dots1}_{n\\text{ ones}}$ be the $n$-digit repunit. Find the smallest positive integer $n$ such that $R_n$ is divisible by $27 \\times 7 \\times 41$.',
    answer: '$270$',
    acceptedAnswers: ['270'],
    answerHint: 'Enter a whole number',
    solution:
      'Write $R_n = \\dfrac{10^n - 1}{9}$ and check each pairwise coprime factor separately: (1) $27 \\mid R_n \\iff 243 \\mid (10^n - 1)$. By Lifting the Exponent (since $v_3(10 - 1) = 2$), $v_3(10^n - 1) = 2 + v_3(n) \\ge 5 \\iff 27 \\mid n$. (2) $7 \\mid R_n \\iff 10^n \\equiv 1 \\pmod{7}$; since $10^3 \\equiv -1 \\pmod{7}$, $\\operatorname{ord}_7(10) = 6$, so $6 \\mid n$. (3) $41 \\mid R_n \\iff 10^n \\equiv 1 \\pmod{41}$; since $10^5 - 1 = 99999 = 9 \\cdot 41 \\cdot 271$, $\\operatorname{ord}_{41}(10) = 5$, so $5 \\mid n$. Combining gives $n = \\operatorname{lcm}(27, 6, 5) = 270$.',
  },

  /* =========================================================================
   * 3. GEOMETRY & TRIGONOMETRY (10 Questions)
   * ========================================================================= */
  {
    id: 'F-GT-1',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'A pyramid $V\\text{–}ABCD$ has a rectangular base $ABCD$. Its apex $V$ does **not** lie above the center of the rectangle, and three of its slant edges have lengths $VA = 15\\text{ cm}$, $VB = 7\\text{ cm}$, and $VC = 20\\text{ cm}$. Find the length of the fourth slant edge $VD$ in $\\text{cm}$.',
    answer: '$24$',
    acceptedAnswers: ['24'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'Drop the perpendicular from $V$ to the plane of rectangle $ABCD$ with foot $H$ and height $h = VH$. By the British Flag Theorem in rectangle $ABCD$, $HA^2 + HC^2 = HB^2 + HD^2$. Adding $2h^2$ to both sides and applying the 3D Pythagorean theorem ($VA^2 = h^2 + HA^2$, etc.) gives $$VA^2 + VC^2 = VB^2 + VD^2 \\implies 15^2 + 20^2 = 7^2 + VD^2 \\implies VD^2 = 625 - 49 = 576.$$ Therefore $VD = 24\\text{ cm}$.',
    diagramId: 'paperF_pyramid_3d',
  },
  {
    id: 'F-GT-2',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In triangular pyramid $V\\text{–}ABC$, the base $\\triangle ABC$ has $AB = AC = 30\\text{ cm}$ and $BC = 48\\text{ cm}$. All three lateral edges are equal: $VA = VB = VC = 65\\text{ cm}$. Find the perpendicular height of apex $V$ above plane $ABC$ in $\\text{cm}$.',
    answer: '$60$',
    acceptedAnswers: ['60'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'Let $H$ be the foot of the perpendicular from $V$ to plane $ABC$ with height $h = VH$. Since $VA = VB = VC$, the right triangles $\\triangle VHA, \\triangle VHB, \\triangle VHC$ are congruent, so $HA = HB = HC = R$, the circumradius of $\\triangle ABC$. In isosceles $\\triangle ABC$, the altitude to $BC$ is $\\sqrt{30^2 - 24^2} = 18\\text{ cm}$, giving area $K = \\dfrac{1}{2}(48)(18) = 432\\text{ cm}^2$ and $$R = \\dfrac{AB \\cdot AC \\cdot BC}{4K} = \\dfrac{30 \\cdot 30 \\cdot 48}{4 \\cdot 432} = 25\\text{ cm}.$$ Hence $h = \\sqrt{VA^2 - R^2} = \\sqrt{65^2 - 25^2} = \\sqrt{3600} = 60\\text{ cm}$.',
    diagramId: 'paperF_pyramid_height',
  },
  {
    id: 'F-GT-3',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Cyclic quadrilateral $ABCD$ is inscribed in a circle whose diameter is $AC = 25\\text{ cm}$. Given $AB = 7\\text{ cm}$ and $AD = 15\\text{ cm}$, find the exact length of diagonal $BD$ in $\\text{cm}$.',
    answer: '$20$',
    acceptedAnswers: ['20'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'Because $AC = 25\\text{ cm}$ is a diameter, Thales’ theorem gives $\\angle ABC = \\angle ADC = 90^\\circ$. By Pythagoras, $BC = \\sqrt{25^2 - 7^2} = 24\\text{ cm}$ and $CD = \\sqrt{25^2 - 15^2} = 20\\text{ cm}$. Applying Ptolemy’s theorem to cyclic quadrilateral $ABCD$: $$AC \\cdot BD = AB \\cdot CD + BC \\cdot AD \\implies 25 \\cdot BD = 7(20) + 24(15) = 140 + 360 = 500.$$ Therefore $BD = 20\\text{ cm}$.',
    diagramId: 'paperF_ptolemy_cyclic',
  },
  {
    id: 'F-GT-4',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In cyclic quadrilateral $ABCD$, diagonals $AC$ and $BD$ are perpendicular and intersect at $P$. Given $AP = 9\\text{ cm}$, $BP = 13\\text{ cm}$, and $CP = 39\\text{ cm}$, find the radius $R$ of the circumcircle of $ABCD$ in $\\text{cm}$.',
    answer: '$25$',
    acceptedAnswers: ['25'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'By Power of a Point (Intersecting Chords), $AP \\cdot CP = BP \\cdot DP \\implies 9 \\cdot 39 = 13 \\cdot DP \\implies DP = 27\\text{ cm}$. Drop perpendiculars from circle center $O$ to chords $AC$ (midpoint $M_1$) and $BD$ (midpoint $M_2$). Half-chord $AM_1 = \\dfrac{9 + 39}{2} = 24\\text{ cm}$, and the distance from $O$ to $AC$ equals $PM_2 = \\dfrac{27 - 13}{2} = 7\\text{ cm}$. By Pythagoras (or Archimedes’ Lemma $4R^2 = AP^2 + BP^2 + CP^2 + DP^2 = 2500$), $$R = \\sqrt{24^2 + 7^2} = 25\\text{ cm}.$$',
    diagramId: 'paperF_cyclic_perp',
  },
  {
    id: 'F-GT-5',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'From external point $P$, two secants $PAB$ and $PCD$ meet a circle at $A, B$ and $C, D$ respectively ($A$ between $P, B$ and $C$ between $P, D$). Given $PA = 7\\text{ cm}$, $AB = 9\\text{ cm}$, $PC = 8\\text{ cm}$, and $\\angle BPD = 120^\\circ$, find the exact length of chord $BD$ in $\\text{cm}$.',
    answer: '$26$',
    acceptedAnswers: ['26'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'Here $PB = PA + AB = 16\\text{ cm}$. By Power of a Point for two secants, $PA \\cdot PB = PC \\cdot PD \\implies 7 \\cdot 16 = 8 \\cdot PD \\implies PD = 14\\text{ cm}$. Now apply the Law of Cosines in $\\triangle PBD$ with $\\angle BPD = 120^\\circ$ ($\\cos 120^\\circ = -\\dfrac{1}{2}$): $$BD^2 = 16^2 + 14^2 - 2(16)(14)\\!\\left(-\\dfrac{1}{2}\\right) = 256 + 196 + 224 = 676 \\implies BD = 26\\text{ cm}.$$',
    diagramId: 'paperF_secants_circle',
  },
  {
    id: 'F-GT-6',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Two externally tangent circles of radii $R = 225\\text{ cm}$ and $r = 100\\text{ cm}$ both rest tangent to a straight line $\\ell$. A third smaller circle of radius $\\rho$ sits between them, externally tangent to both circles and also tangent to $\\ell$. Find the exact value of $\\rho$ in $\\text{cm}$.',
    answer: '$36$',
    acceptedAnswers: ['36'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'For any two externally tangent circles of radii $r_1, r_2$ resting on line $\\ell$, the horizontal distance between their tangency points on $\\ell$ is $\\sqrt{(r_1 + r_2)^2 - (r_1 - r_2)^2} = 2\\sqrt{r_1 r_2}$. Since the small circle’s tangency point lies between the other two, $$2\\sqrt{R\\rho} + 2\\sqrt{r\\rho} = 2\\sqrt{Rr} \\implies \\dfrac{1}{\\sqrt{\\rho}} = \\dfrac{1}{\\sqrt{R}} + \\dfrac{1}{\\sqrt{r}} = \\dfrac{1}{15} + \\dfrac{1}{10} = \\dfrac{1}{6}.$$ Thus $\\sqrt{\\rho} = 6 \\implies \\rho = 36\\text{ cm}$.',
    diagramId: 'paperF_tangent_circles',
  },
  {
    id: 'F-GT-7',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'A circle has diameter $AB = 26\\text{ cm}$. Chord $CD$ is perpendicular to $AB$ at $M$ with $AM = 8\\text{ cm}$, and $N$ is the midpoint of segment $CM$. A chord $AE$ passes through $N$ and meets the circle again at $E$. Find the exact length of $AE$ in $\\text{cm}$.',
    answer: '$\\dfrac{104}{5}$',
    acceptedAnswers: ['104/5', '20.8'],
    unit: 'cm',
    answerHint: 'Enter a fraction like 104/5 or decimal',
    solution:
      'Since $MB = 26 - 8 = 18\\text{ cm}$ and $CD \\perp AB$, Intersecting Chords gives $CM^2 = AM \\cdot MB = 8 \\cdot 18 = 144 \\implies CM = MD = 12\\text{ cm}$. Because $N$ is the midpoint of $CM$, $MN = 6\\text{ cm}$, so right $\\triangle AMN$ has $AN = \\sqrt{8^2 + 6^2} = 10\\text{ cm}$. Because $AB$ is a diameter, $\\angle AEB = 90^\\circ = \\angle AMN$, so $\\triangle AMN \\sim \\triangle AEB$: $$\\dfrac{AM}{AE} = \\dfrac{AN}{AB} \\implies AE = \\dfrac{8 \\cdot 26}{10} = \\dfrac{104}{5}\\text{ cm}.$$ (Equivalently, Intersecting Chords at $N$ gives $NE = \\dfrac{CN \\cdot ND}{AN} = \\dfrac{6 \\cdot 18}{10} = \\dfrac{54}{5}$, so $AE = 10 + \\dfrac{54}{5} = \\dfrac{104}{5}\\text{ cm}$.)',
    diagramId: 'paperF_chord_tangent',
  },
  {
    id: 'F-GT-8',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$, $AB = 12\\text{ cm}$, $AC = 15\\text{ cm}$, and $BC = 18\\text{ cm}$. Let $D$ be the point on side $BC$ such that $AD$ bisects $\\angle BAC$. Find the exact length of $AD$ in $\\text{cm}$.',
    answer: '$10$',
    acceptedAnswers: ['10'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'By the Angle Bisector Theorem, $\\dfrac{BD}{DC} = \\dfrac{AB}{AC} = \\dfrac{12}{15} = \\dfrac{4}{5}$. Since $BD + DC = 18\\text{ cm}$, we obtain $BD = 8\\text{ cm}$ and $DC = 10\\text{ cm}$. By the angle-bisector length formula (a consequence of Stewart’s theorem): $$AD^2 = AB \\cdot AC - BD \\cdot DC = 12 \\cdot 15 - 8 \\cdot 10 = 180 - 80 = 100 \\implies AD = 10\\text{ cm}.$$ (Alternatively, Law of Cosines gives $\\cos A = \\dfrac{1}{8} \\implies \\cos\\dfrac{A}{2} = \\dfrac{3}{4}$, and $AD = \\dfrac{2bc\\cos(A/2)}{b + c} = 10\\text{ cm}$.)',
    diagramId: 'paperF_angle_bisector',
  },
  {
    id: 'F-GT-9',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Without a calculator, find the exact value of $$\\tan^2 20^\\circ + \\tan^2 40^\\circ + \\tan^2 80^\\circ.$$',
    answer: '$33$',
    acceptedAnswers: ['33'],
    answerHint: 'Enter a whole number',
    solution:
      'Observe that for $\\theta \\in \\{20^\\circ, 80^\\circ, 140^\\circ\\}$, $\\tan(3\\theta) = \\tan 60^\\circ = \\sqrt{3}$ (and $\\tan^2 140^\\circ = \\tan^2 40^\\circ$). Using $\\tan(3\\theta) = \\dfrac{3t - t^3}{1 - 3t^2} = \\sqrt{3}$ with $t = \\tan\\theta$, square both sides and set $u = t^2$: $$u(3 - u)^2 = 3(1 - 3u)^2 \\implies u^3 - 6u^2 + 9u = 27u^2 - 18u + 3 \\implies u^3 - 33u^2 + 27u - 3 = 0.$$ Its three distinct roots are $\\tan^2 20^\\circ$, $\\tan^2 40^\\circ$, and $\\tan^2 80^\\circ$, so by Vieta’s formulas their sum is $33$.',
  },
  {
    id: 'F-GT-10',
    paper: 'F',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In acute $\\triangle ABC$, altitudes $AD$ (to $BC$) and $BE$ (to $AC$) intersect at orthocenter $H$. Given $AB = 20\\text{ cm}$ and $\\tan C = \\dfrac{4}{3}$, find the exact sum $DE + CH$ in $\\text{cm}$.',
    answer: '$27$',
    acceptedAnswers: ['27'],
    unit: 'cm',
    answerHint: 'Enter a whole number',
    solution:
      'Since $\\angle C$ is acute and $\\tan C = \\dfrac{4}{3}$, we have $\\sin C = \\dfrac{4}{5}$, $\\cos C = \\dfrac{3}{5}$, and $\\cot C = \\dfrac{3}{4}$. Because $\\angle ADB = \\angle AEB = 90^\\circ$, quadrilateral $ABDE$ is cyclic, giving $\\triangle CDE \\sim \\triangle CAB$ with scale factor $\\dfrac{CD}{CA} = \\cos C = \\dfrac{3}{5}$. Thus $$DE = AB\\cos C = 20 \\cdot \\dfrac{3}{5} = 12\\text{ cm}.$$ Furthermore, $\\angle CDH = \\angle CEH = 90^\\circ$ implies $CH$ is the diameter of the circumcircle of $\\triangle CDE$, so by the Extended Law of Sines, $$CH = \\dfrac{DE}{\\sin C} = \\dfrac{12}{4/5} = 15\\text{ cm}.$$ Hence $DE + CH = 12 + 15 = 27\\text{ cm}$.',
    diagramId: 'paperF_trig_tri',
  },

  /* =========================================================================
   * 4. COMBINATORICS, GRAPH/PATH COUNTING & GAME LOGIC (10 Questions)
   * ========================================================================= */
  {
    id: 'F-CG-1',
    paper: 'F',
    topic: 'Combinatorics, Graph/Path Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Eight distinct points are marked on a circle. How many unordered sets of $3$ chords can be drawn using $6$ distinct endpoints (leaving $2$ points unused) such that **exactly one pair** of chords intersects inside the circle?',
    answer: '$168$',
    acceptedAnswers: ['168'],
    answerHint: 'Enter a whole number',
    solution:
      'First choose the $6$ endpoints on the circle in $\\binom{8}{6} = 28$ ways. Among any $6$ points around a circle, there are $5 \\cdot 3 \\cdot 1 = 15$ ways to pair them into $3$ chords: $C_3 = 5$ non-crossing matchings ($0$ intersections), $1$ mutually crossing matching ($3$ intersections), and $3$ matchings where one central chord crosses both others ($2$ intersections). That leaves $15 - 5 - 3 - 1 = 6$ matchings with exactly $1$ intersection (equivalently, pick $1$ of the $6$ cyclic adjacent pairs for the isolated chord, and connect the remaining $4$ points in their unique crossing way). Total sets $= 28 \\times 6 = 168$.',
    diagramId: 'paperF_circle_chords',
  },
  {
    id: 'F-CG-2',
    paper: 'F',
    topic: 'Combinatorics, Graph/Path Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Fifteen chairs numbered $1$ through $15$ are arranged evenly around a circular table. How many ways are there to choose $4$ chairs so that there are **at least $2$ unchosen chairs** between any two chosen chairs along the circle?',
    answer: '$75$',
    acceptedAnswers: ['75'],
    answerHint: 'Enter a whole number',
    solution:
      'First count valid subsets that include chair $1$. The $4$ chosen chairs split the remaining $11$ unchosen chairs into $4$ ordered gaps $g_1, g_2, g_3, g_4 \\ge 2$ with $g_1 + g_2 + g_3 + g_4 = 11$. Setting $h_i = g_i - 2 \\ge 0$ gives $h_1 + h_2 + h_3 + h_4 = 3$, which has $\\binom{3 + 4 - 1}{3} = \\binom{6}{3} = 20$ solutions. By circular symmetry, each of the $15$ chairs belongs to $20$ valid $4$-subsets, and every valid $4$-subset is counted $4$ times, giving $$\\dfrac{15 \\times 20}{4} = 75.$$',
  },
  {
    id: 'F-CG-3',
    paper: 'F',
    topic: 'Combinatorics, Graph/Path Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'A $2 \\times 6$ rectangular grid consists of $12$ unit squares arranged in $2$ rows and $6$ columns. How many ways are there to shade a subset of the squares (including the empty subset) so that **no two shaded squares share an edge**?',
    answer: '$239$',
    acceptedAnswers: ['239'],
    answerHint: 'Enter a whole number',
    solution:
      'Scan column by column from left to right. Each column can be empty ($E_n$ ways) or have exactly one cell shaded—either top or bottom ($S_n$ total ways, split equally). Transitioning to column $n + 1$: an empty column can follow any state, so $E_{n+1} = E_n + S_n$; a top-shaded column follows empty or bottom, and a bottom-shaded column follows empty or top, so $S_{n+1} = 2E_n + S_n$. Starting from $(E_1, S_1) = (1, 2)$, we compute: $(3, 4),\\ (7, 10),\\ (17, 24),\\ (41, 58),\\ (99, 140)$. Thus the total for $n = 6$ is $99 + 140 = 239$.',
  },
  {
    id: 'F-CG-4',
    paper: 'F',
    topic: 'Combinatorics, Graph/Path Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'How many $4$-tuples of integers $(x_1, x_2, x_3, x_4)$ satisfy $$x_1 + x_2 + x_3 + x_4 = 15$$ subject to $1 \\le x_1 \\le 5$, $1 \\le x_2 \\le 6$, $1 \\le x_3 \\le 7$, and $1 \\le x_4 \\le 8$?',
    answer: '$170$',
    acceptedAnswers: ['170'],
    answerHint: 'Enter a whole number',
    solution:
      'Shift $y_i = x_i - 1 \\ge 0$ so $y_1 + y_2 + y_3 + y_4 = 11$ with upper caps $y_1 \\le 4,\\ y_2 \\le 5,\\ y_3 \\le 6,\\ y_4 \\le 7$. Apply Stars and Bars with Inclusion–Exclusion on violations ($y_1 \\ge 5$, $y_2 \\ge 6$, $y_3 \\ge 7$, $y_4 \\ge 8$): unrestricted count is $\\binom{11 + 3}{3} = \\binom{14}{3} = 364$; single violations contribute $\\binom{9}{3} + \\binom{8}{3} + \\binom{7}{3} + \\binom{6}{3} = 84 + 56 + 35 + 20 = 195$; the only feasible double violation is $y_1 \\ge 5$ and $y_2 \\ge 6$ (sum $11$), contributing $\\binom{3}{3} = 1$. Total $= 364 - 195 + 1 = 170$.',
  },
  {
    id: 'F-CG-5',
    paper: 'F',
    topic: 'Combinatorics, Graph/Path Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'How many $4$-tuples of **positive** integers $(a, b, c, d)$ satisfy $$a + b + c + d \\le 14$$ with $a \\le 5$ and $b \\le 5$?',
    answer: '$750$',
    acceptedAnswers: ['750'],
    answerHint: 'Enter a whole number',
    solution:
      'Introduce a non-negative slack variable $s = 14 - (a + b + c + d) \\ge 0$ and shift $a\' = a - 1, b\' = b - 1, c\' = c - 1, d\' = d - 1 \\ge 0$. Then $$a\' + b\' + c\' + d\' + s = 10, \\qquad a\' \\le 4,\\ b\' \\le 4.$$ By Stars and Bars with Inclusion–Exclusion: unrestricted solutions $= \\binom{10 + 4}{4} = \\binom{14}{4} = 1001$; violations $a\' \\ge 5$ or $b\' \\ge 5$ each give $\\binom{5 + 4}{4} = \\binom{9}{4} = 126$; both violated ($a\' \\ge 5, b\' \\ge 5$) gives $\\binom{4}{4} = 1$. Thus the valid count is $1001 - 2(126) + 1 = 750$.',
  },
  {
    id: 'F-CG-6',
    paper: 'F',
    topic: 'Combinatorics, Graph/Path Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'The labeled house diagram below has $5$ vertices ($A, B, C, D, E$) and $8$ edges ($AB, BC, CD, DA, AC, BD, CE, DE$; diagonals $AC$ and $BD$ cross without creating a vertex). How many distinct **Eulerian trails** start at $A$, traverse every edge **exactly once**, and end at $B$?',
    answer: '$44$',
    acceptedAnswers: ['44'],
    unit: 'trails',
    answerHint: 'Enter a whole number',
    solution:
      'Vertices $A$ and $B$ have odd degree $3$ while $C, D, E$ have even degrees, so any Eulerian trail from $A$ ends at $B$. Notice that the roof path $C\\text{–}E\\text{–}D$ behaves like a second parallel edge between $C$ and $D$. Split by the first edge from $A$: (1) Starting $A \\to B$, the next step is $B \\to C$ or $B \\to D$ ($2$ symmetric cases). After $A \\to B \\to C$, the remaining edges must finish at $B$ via $D \\to B$; the $2$ parallel $CD$-edges can both be traversed before $C \\to A \\to D$ ($2$ ways), both after ($2$ ways), or split one before and one after ($2$ ways), giving $2 \\times 6 = 12$ trails. (2) Starting $A \\to C$ (symmetric to $A \\to D$): going $A \\to C \\to B$ leaves $4$ trails ($2$ choices for the rest of the base $\\times 2$ orders of the $CD$-edges), while crossing $C \\to D$ via either $CD$ or $CED$ ($2$ choices) leaves $6$ completions each, giving $4 + 12 = 16$ trails for $A \\to C$ and $16$ for $A \\to D$. Total $= 12 + 16 + 16 = 44$.',
    diagramId: 'paperF_euler_house',
  },
  {
    id: 'F-CG-7',
    paper: 'F',
    topic: 'Combinatorics, Graph/Path Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'A bug walks along the edges of a cube from vertex $A$ to the diagonally opposite vertex $G$, never visiting any vertex more than once. How many distinct simple paths from $A$ to $G$ exist (of any length)?',
    answer: '$18$',
    acceptedAnswers: ['18'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'Label the cube as $\\{0, 1\\}^3$ with $A = (0,0,0)$ and $G = (1,1,1)$. Every path from $A$ to $G$ has odd length ($3$, $5$, or $7$). Start with $3$ choices for the first edge (say to $B = (1,0,0)$) and $2$ choices for the second edge (say to $C = (1,1,0)$): (1) Moving directly $C \\to G$ gives $3 \\times 2 = 6$ paths of length $3$. (2) Otherwise, from $C$ the bug must step to $D = (0,1,0)$ and then up to $H = (0,1,1)$ (forced, since $A$ and $C$ are visited). From $H$, stepping directly to $G$ gives $6$ paths of length $5$, while detouring $H \\to E(0,0,1) \\to F(1,0,1) \\to G$ gives $6$ Hamiltonian paths of length $7$. Total $= 6 + 6 + 6 = 18$.',
    diagramId: 'paperF_cube_paths',
  },
  {
    id: 'F-CG-8',
    paper: 'F',
    topic: 'Combinatorics, Graph/Path Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Five strictly rational council members, ranked $1$ (most senior) to $5$ (most junior), divide $100$ gold coins. The most senior survivor proposes an integer split of all $100$ coins, and all surviving members (including the proposer) vote. If **strictly more than half** vote Yes, it passes; otherwise the proposer is eliminated and the next member proposes. Each member prioritizes: (1) surviving, (2) maximizing gold, and (3) eliminating more senior members when gold is tied. How many gold coins does member $1$ keep?',
    answer: '$97$',
    acceptedAnswers: ['97'],
    unit: 'coins',
    answerHint: 'Enter a whole number',
    solution:
      'Solve by backward induction from the smallest council: (1) $2$ survivors $(4, 5)$ need strictly $> 1$ (both $2$) votes. Member $5$ gets $100$ and eliminates $4$ by voting No, so $4$ is always eliminated and $5$ takes $100$. (2) $3$ survivors $(3, 4, 5)$ need $2$ votes. Since $4$ dies if $3$ fails, $4$ votes Yes even for $0$ coins! Thus $3$ uniquely proposes $(100, 0, 0)$ and passes. (3) $4$ survivors $(2, 3, 4, 5)$ need $3$ votes. Member $2$ buys $4$ and $5$ for $1$ coin each (beating their fallback $0$), uniquely proposing $(98, 0, 1, 1)$. (4) $5$ survivors $(1, 2, 3, 4, 5)$ need $3$ votes. Against fallback $(98, 0, 1, 1)$, buying the two cheapest votes costs $1$ coin for member $3$ and $2$ coins for either member $4$ or $5$ ($3$ coins total), so member $1$ keeps $100 - 3 = 97$ coins.',
  },
  {
    id: 'F-CG-9',
    paper: 'F',
    topic: 'Combinatorics, Graph/Path Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'Alice and Bob play a game starting at the number $1$, with Alice moving first. On each turn, a player multiplies the current number by any integer in $\\{2, 3, 4, 5\\}$. The first player to produce a number $\\ge N$ wins. How many integers $N$ with $2 \\le N \\le 200$ give the **second player** (Bob) a winning strategy?',
    answer: '$55$',
    acceptedAnswers: ['55'],
    answerHint: 'Enter a whole number',
    solution:
      'Use backward induction from the winning threshold $N$: positions $x \\ge \\lceil N/5 \\rceil$ are winning (multiply by $5$ to reach $\\ge N$). Consequently, any $x$ whose moves $2x, \\dots, 5x$ all land in $[\\lceil N/5 \\rceil, N - 1]$ is losing—namely $\\lceil \\lceil N/5 \\rceil / 2 \\rceil = \\lceil N/10 \\rceil \\le x < \\lceil N/5 \\rceil$. Working backward, Bob wins from $x = 1$ iff $1$ falls in a losing block: $1 \\in [\\lceil N/10 \\rceil, \\lceil N/5 \\rceil - 1]$ gives $6 \\le N \\le 10$ ($5$ values); the next losing block $1 \\in [\\lceil N/100 \\rceil, \\lceil N/50 \\rceil - 1]$ gives $51 \\le N \\le 100$ ($50$ values); the following losing block starts at $N = 501 > 200$. Total $= 5 + 50 = 55$.',
  },
  {
    id: 'F-CG-10',
    paper: 'F',
    topic: 'Combinatorics, Graph/Path Counting & Game Logic',
    difficulty: 'Challenge',
    prompt:
      'A $5$-member committee votes Yes or No (no abstentions) with voting weights $6, 4, 3, 2, 1$; a proposal passes if and only if the Yes weights sum to at least $9$. A member is **pivotal** in a passing vote if switching only that member from Yes to No makes the proposal fail. Across all $2^5 = 32$ voting profiles, how many pairs $(\\text{profile}, \\text{member})$ have that member pivotal?',
    answer: '$25$',
    acceptedAnswers: ['25'],
    answerHint: 'Enter a whole number',
    solution:
      'A member of weight $w$ is pivotal whenever the remaining $4$ members’ Yes-weights sum to an integer in $[9 - w, 8]$. Count valid subsets of the other $4$ weights for each member: weight $6$ needs sum in $[3, 8]$ from $\\{4,3,2,1\\}$ ($16 - 3 - 2 = 11$ subsets); weight $4$ needs $[5, 8]$ from $\\{6,3,2,1\\}$ ($\\{6\\},\\{6,1\\},\\{6,2\\},\\{3,2\\},\\{3,2,1\\} \\to 5$); weight $3$ needs $[6, 8]$ from $\\{6,4,2,1\\}$ ($\\{6\\},\\{6,1\\},\\{6,2\\},\\{4,2\\},\\{4,2,1\\} \\to 5$); weight $2$ needs $[7, 8]$ from $\\{6,4,3,1\\}$ ($\\{6,1\\},\\{4,3\\},\\{4,3,1\\} \\to 3$); weight $1$ needs $8$ from $\\{6,4,3,2\\}$ ($\\{6,2\\} \\to 1$). Summing gives $11 + 5 + 5 + 3 + 1 = 25$.',
  },
];
