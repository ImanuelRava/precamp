import type { Question } from '../types';

/**
 * Paper E (Grades 9–10 / Secondary 3–4) — 40 Challenge-Level Original SEAMO Paper E Olympiad Problems
 * Solvable without a calculator; 8 Challenge questions across each of the 5 syllabus areas,
 * featuring unique inequalities, advanced factorizations, and floor-function synthesis:
 *   1. Algebra, Surds & Expressions (8)
 *   2. Logarithms & Exponents (8)
 *   3. Number Theory & Arithmetic (8)
 *   4. Geometry & Trigonometry (8)
 *   5. Combinatorics & Logic (8)
 */
export const PAPER_E_QUESTIONS: Question[] = [
  /* ===================== 1. ALGEBRA, SURDS & EXPRESSIONS (8) ===================== */
  {
    id: 'E-AS-1',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Positive real numbers $x, y, z$ satisfy $x + 2y + 3z = 9$. Find the minimum possible value of $$\\dfrac{4}{x} + \\dfrac{8}{y} + \\dfrac{3}{z}.$$',
    answer: '$9$',
    acceptedAnswers: ['9'],
    answerHint: 'Enter a whole number',
    solution:
      'Apply the Cauchy–Schwarz inequality (Titu’s Lemma): $$(x + 2y + 3z)\\left(\\dfrac{4}{x} + \\dfrac{8}{y} + \\dfrac{3}{z}\\right) = (x + 2y + 3z)\\left(\\dfrac{2^2}{x} + \\dfrac{4^2}{2y} + \\dfrac{3^2}{3z}\\right) \\ge (2 + 4 + 3)^2 = 81.$$ Dividing by $x + 2y + 3z = 9$ gives a lower bound of $\\dfrac{81}{9} = 9$. Equality holds when $\\dfrac{2}{x} = \\dfrac{4}{2y} = \\dfrac{3}{3z}$, i.e., $(x, y, z) = (2, 2, 1)$.',
  },
  {
    id: 'E-AS-2',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Let $\\lfloor u \\rfloor$ denote the greatest integer less than or equal to $u$. Compute $$\\left\\lfloor \\left(\\sqrt{3} + \\sqrt{2}\\right)^6 \\right\\rfloor.$$',
    answer: '$969$',
    acceptedAnswers: ['969'],
    answerHint: 'Enter a whole number',
    solution:
      'Set $a = \\sqrt{3} + \\sqrt{2}$ and $b = \\sqrt{3} - \\sqrt{2}$. Note that $ab = 1$, $0 < b < 1$, and $a^2 + b^2 = (5 + 2\\sqrt{6}) + (5 - 2\\sqrt{6}) = 10$. Using $a^6 + b^6 = (a^2 + b^2)^3 - 3(a^2 b^2)(a^2 + b^2)$ gives $$a^6 + b^6 = 10^3 - 3(1)(10) = 970.$$ Because $0 < b^6 < 1$, we have $969 < a^6 = 970 - b^6 < 970$, so $\\lfloor a^6 \\rfloor = 969$.',
  },
  {
    id: 'E-AS-3',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Evaluate the exact value of $$\\dfrac{(2^4 + 2^2 + 1)(4^4 + 4^2 + 1)(6^4 + 6^2 + 1)(8^4 + 8^2 + 1)}{(1^4 + 1^2 + 1)(3^4 + 3^2 + 1)(5^4 + 5^2 + 1)(7^4 + 7^2 + 1)}.$$',
    answer: '$73$',
    acceptedAnswers: ['73'],
    answerHint: 'Enter a whole number',
    solution:
      'Factor $n^4 + n^2 + 1 = (n^2 + 1)^2 - n^2 = (n^2 - n + 1)(n^2 + n + 1)$. Writing $f(n) = n^2 - n + 1$, notice that $f(n + 1) = n^2 + n + 1$, so $n^4 + n^2 + 1 = f(n)f(n + 1)$. The ratio telescopes completely: $$\\dfrac{f(2)f(3) \\cdot f(4)f(5) \\cdot f(6)f(7) \\cdot f(8)f(9)}{f(1)f(2) \\cdot f(3)f(4) \\cdot f(5)f(6) \\cdot f(7)f(8)} = \\dfrac{f(9)}{f(1)} = \\dfrac{9^2 - 9 + 1}{1^2 - 1 + 1} = 73.$$',
  },
  {
    id: 'E-AS-4',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of the absolute values of all real numbers $x$ satisfying $$\\lfloor x \\rfloor^2 + 4x = 34,$$ where $\\lfloor x \\rfloor$ denotes the greatest integer less than or equal to $x$.',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a whole number',
    solution:
      'Write $x = n + f$ with $n = \\lfloor x \\rfloor \\in \\mathbb{Z}$ and $0 \\le f < 1$. Then $n^2 + 4n + 4f = 34 \\implies 4f = 38 - (n + 2)^2$. Since $0 \\le 4f < 4$, we require $34 < (n + 2)^2 \\le 38$, forcing $(n + 2)^2 = 36$. Thus $n = 4$ or $n = -8$, and in both cases $4f = 2 \\implies f = \\dfrac{1}{2}$. The two solutions are $x = 4 + \\dfrac{1}{2} = 4.5$ and $x = -8 + \\dfrac{1}{2} = -7.5$, so $|4.5| + |-7.5| = 12$.',
  },
  {
    id: 'E-AS-5',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Nonzero real numbers $a, b, c$ satisfy $a + b + c = 5$, $ab + bc + ca = 7$, and $abc = 2$. Compute $$\\dfrac{a^2}{bc} + \\dfrac{b^2}{ca} + \\dfrac{c^2}{ab}.$$',
    answer: '$13$',
    acceptedAnswers: ['13'],
    answerHint: 'Enter a whole number',
    solution:
      'Combine over $abc$: $\\dfrac{a^3 + b^3 + c^3}{abc}$. Using the cubic factorization identity $a^3 + b^3 + c^3 - 3abc = (a + b + c)\\big((a + b + c)^2 - 3(ab + bc + ca)\\big)$, we find $$a^3 + b^3 + c^3 = 3(2) + 5(25 - 21) = 26.$$ Dividing by $abc = 2$ gives $\\dfrac{26}{2} = 13$.',
  },
  {
    id: 'E-AS-6',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'For positive real numbers $x$ and $y$, find the minimum possible value of $$\\dfrac{8x^2}{y} + \\dfrac{y^2}{x} + \\dfrac{8}{xy}.$$',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a whole number',
    solution:
      'Apply the $3$-term AM–GM inequality directly: $$\\dfrac{8x^2}{y} + \\dfrac{y^2}{x} + \\dfrac{8}{xy} \\ge 3\\sqrt[3]{\\dfrac{8x^2}{y} \\cdot \\dfrac{y^2}{x} \\cdot \\dfrac{8}{xy}} = 3\\sqrt[3]{64} = 12.$$ Equality occurs when all three terms equal $4$, achieved at $x = 1$ and $y = 2$.',
  },
  {
    id: 'E-AS-7',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of the squares of all real solutions $x$ to the equation $$(x + 1)(x + 2)(x + 3)(x + 4) = 120.$$',
    answer: '$37$',
    acceptedAnswers: ['37'],
    answerHint: 'Enter a whole number',
    solution:
      'Pair the symmetric factors: $(x + 1)(x + 4)(x + 2)(x + 3) = (x^2 + 5x + 4)(x^2 + 5x + 6) = 120$. Let $u = x^2 + 5x + 5$. Then $(u - 1)(u + 1) = 120 \\implies u^2 = 121 \\implies u = \\pm 11$. For $u = -11$, $x^2 + 5x + 16 = 0$ has discriminant $-39 < 0$ (no real roots). For $u = 11$, $(x + 6)(x - 1) = 0$ gives $x = 1$ and $x = -6$, whose squares sum to $1^2 + (-6)^2 = 37$.',
  },
  {
    id: 'E-AS-8',
    paper: 'E',
    topic: 'Algebra, Surds & Expressions',
    difficulty: 'Challenge',
    prompt:
      'A monic cubic polynomial $P(x) = x^3 + ax^2 + bx + c$ satisfies $P(1) = 2$, $P(2) = 5$, and $P(3) = 10$. Find $P(5)$.',
    answer: '$50$',
    acceptedAnswers: ['50'],
    answerHint: 'Enter a whole number',
    solution:
      'Observe that $P(k) = k^2 + 1$ for $k = 1, 2, 3$. Thus $P(x) - (x^2 + 1)$ is a monic cubic vanishing at $1, 2, 3$, yielding the factorization $$P(x) = (x - 1)(x - 2)(x - 3) + x^2 + 1.$$ Hence $P(5) = 4 \\cdot 3 \\cdot 2 + 25 + 1 = 50$.',
  },

  /* ===================== 2. LOGARITHMS & EXPONENTS (8) ===================== */
  {
    id: 'E-LE-1',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'For real numbers $a, b, c > 1$, find the minimum possible value of $$\\log_a(b^2) + \\log_b(c^4) + \\log_c(a^8).$$',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a whole number',
    solution:
      'Set $u = \\log_a b > 0$, $v = \\log_b c > 0$, and $w = \\log_c a > 0$. By the change-of-base formula, $uvw = 1$. Applying $3$-term AM–GM gives $$2u + 4v + 8w \\ge 3\\sqrt[3]{(2u)(4v)(8w)} = 3\\sqrt[3]{64 \\cdot 1} = 12.$$ Equality is achieved when $2u = 4v = 8w = 4$, for example $(a, b, c) = (2, 4, 4)$.',
  },
  {
    id: 'E-LE-2',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Compute the exact integer value of the floor-logarithm sum $$\\sum_{k=1}^{40} \\left\\lfloor \\log_2 k \\right\\rfloor.$$',
    answer: '$143$',
    acceptedAnswers: ['143'],
    answerHint: 'Enter a whole number',
    solution:
      'Partition $k \\in [1, 40]$ by powers of $2$: $\\lfloor \\log_2 k \\rfloor = 0$ for $k = 1$ ($1$ term); $1$ for $2 \\le k \\le 3$ ($2$ terms); $2$ for $4 \\le k \\le 7$ ($4$ terms); $3$ for $8 \\le k \\le 15$ ($8$ terms); $4$ for $16 \\le k \\le 31$ ($16$ terms); and $5$ for $32 \\le k \\le 40$ ($9$ terms). Summing gives $$0(1) + 1(2) + 2(4) + 3(8) + 4(16) + 5(9) = 0 + 2 + 8 + 24 + 64 + 45 = 143.$$',
  },
  {
    id: 'E-LE-3',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Let $d_1, d_2, \\dots, d_{11}$ be all positive divisors of $72$ strictly greater than $1$. Evaluate $$\\sum_{i=1}^{11} \\dfrac{1}{\\log_{d_i}(72)}.$$',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a whole number',
    solution:
      'Using $\\dfrac{1}{\\log_{d_i}(72)} = \\log_{72}(d_i)$, the sum equals $\\log_{72}\\!\\left(\\prod_{d \\mid 72} d\\right)$ (since $d = 1$ does not change the product). Because $72 = 2^3 \\cdot 3^2$ has $(3 + 1)(2 + 1) = 12$ divisors, they pair into $6$ complementary pairs $(d,\\ 72/d)$ each multiplying to $72$. Thus the product is $72^6$ and $\\log_{72}(72^6) = 6$.',
  },
  {
    id: 'E-LE-4',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Find the minimum possible value of $$4^x + 4^{-x} - 3\\left(2^x + 2^{-x}\\right) + 10$$ over all real numbers $x$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a whole number',
    solution:
      'Let $t = 2^x + 2^{-x}$. By AM–GM, $t \\ge 2\\sqrt{2^x \\cdot 2^{-x}} = 2$, with equality at $x = 0$. Since $4^x + 4^{-x} = t^2 - 2$, the expression equals $$f(t) = t^2 - 3t + 8 = \\left(t - \\dfrac{3}{2}\\right)^2 + \\dfrac{23}{4}.$$ Because the vertex $t = \\dfrac{3}{2}$ lies below the domain $t \\ge 2$, $f(t)$ is strictly increasing on $[2, \\infty)$, so the minimum occurs at $t = 2$: $f(2) = 4 - 6 + 8 = 6$.',
  },
  {
    id: 'E-LE-5',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Positive real numbers $x$ and $y$ satisfy $$x^{\\log_2 y} = 256 \\qquad \\text{and} \\qquad xy = 64.$$ Find the maximum possible value of $x$.',
    answer: '$16$',
    acceptedAnswers: ['16'],
    answerHint: 'Enter a whole number',
    solution:
      'Take $\\log_2$ of both equations and set $a = \\log_2 x$, $b = \\log_2 y$: $$ab = 8 \\qquad \\text{and} \\qquad a + b = 6.$$ Thus $a$ and $b$ are the roots of $t^2 - 6t + 8 = (t - 2)(t - 4) = 0$, giving $\\{a, b\\} = \\{2, 4\\}$. The maximum value of $x = 2^a$ is $2^4 = 16$ (with $y = 4$).',
  },
  {
    id: 'E-LE-6',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of the squares of all real solutions $x$ to the equation $$\\left(2 + \\sqrt{3}\\right)^{x - 1} + \\left(2 - \\sqrt{3}\\right)^{x - 1} = 52.$$',
    answer: '$20$',
    acceptedAnswers: ['20'],
    answerHint: 'Enter a whole number',
    solution:
      'Since $(2 + \\sqrt{3})(2 - \\sqrt{3}) = 1$, let $u = (2 + \\sqrt{3})^{x - 1} > 0$, so $u + \\dfrac{1}{u} = 52$. Notice that for $s = (2 + \\sqrt{3}) + (2 - \\sqrt{3}) = 4$, we have $s^3 - 3s = 64 - 12 = 52$, meaning $(2 + \\sqrt{3})^3 + (2 - \\sqrt{3})^3 = 52$. By strict monotonicity of $u + u^{-1}$ on $u \\ge 1$, the only solutions are $x - 1 = 3$ ($x = 4$) and $x - 1 = -3$ ($x = -2$). Their squares sum to $4^2 + (-2)^2 = 20$.',
  },
  {
    id: 'E-LE-7',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Positive real numbers $x, y, z$ satisfy $$\\log_2(xy) = 8, \\qquad \\log_4(yz) = 5, \\qquad \\log_8(zx) = 4.$$ Find the value of $x + y + z$.',
    answer: '$168$',
    acceptedAnswers: ['168'],
    answerHint: 'Enter a whole number',
    solution:
      'Convert all equations to base $2$ with $a = \\log_2 x$, $b = \\log_2 y$, $c = \\log_2 z$: $$a + b = 8, \\qquad b + c = 10, \\qquad c + a = 12.$$ Adding all three gives $2(a + b + c) = 30 \\implies a + b + c = 15$. Subtracting each equation yields $c = 7$, $a = 5$, and $b = 3$, so $x = 2^5 = 32$, $y = 2^3 = 8$, and $z = 2^7 = 128$. Therefore $x + y + z = 32 + 8 + 128 = 168$.',
  },
  {
    id: 'E-LE-8',
    paper: 'E',
    topic: 'Logarithms & Exponents',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of all positive real solutions $x$ to the equation $$x^{\\log_2 x - 2} = 32x^2.$$',
    answer: '$\\dfrac{65}{2}$',
    acceptedAnswers: ['65/2', '32.5'],
    answerHint: 'Enter an exact fraction like 65/2 or decimal',
    solution:
      'Take $\\log_2$ of both sides and set $u = \\log_2 x$: $$(u - 2)u = 5 + 2u \\implies u^2 - 4u - 5 = (u - 5)(u + 1) = 0.$$ Thus $u = 5 \\implies x = 2^5 = 32$ or $u = -1 \\implies x = 2^{-1} = \\dfrac{1}{2}$. Their sum is $32 + \\dfrac{1}{2} = \\dfrac{65}{2}$.',
  },

  /* ===================== 3. NUMBER THEORY & ARITHMETIC (8) ===================== */
  {
    id: 'E-NT-1',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the largest prime factor of $2^{14} + 1$.',
    answer: '$113$',
    acceptedAnswers: ['113'],
    answerHint: 'Enter a prime number',
    solution:
      'Rewrite $2^{14} + 1 = 1^4 + 4 \\cdot (2^3)^4 = 1^4 + 4 \\cdot 8^4$ and apply Sophie Germain’s identity $a^4 + 4b^4 = (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)$ with $a = 1,\\ b = 8$: $$2^{14} + 1 = (1 - 16 + 128)(1 + 16 + 128) = 113 \\cdot 145 = 5 \\cdot 29 \\cdot 113.$$ Since $113$ is not divisible by $2, 3, 5,$ or $7$ ($\\sqrt{113} < 11$), $113$ is prime and is the largest prime factor.',
  },
  {
    id: 'E-NT-2',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the largest positive integer $k$ such that $12^k$ divides $50!$.',
    answer: '$22$',
    acceptedAnswers: ['22'],
    answerHint: 'Enter a whole number',
    solution:
      'Since $12 = 2^2 \\cdot 3$, apply Legendre’s floor formula for both primes: $$v_2(50!) = \\left\\lfloor\\dfrac{50}{2}\\right\\rfloor + \\left\\lfloor\\dfrac{50}{4}\\right\\rfloor + \\left\\lfloor\\dfrac{50}{8}\\right\\rfloor + \\left\\lfloor\\dfrac{50}{16}\\right\\rfloor + \\left\\lfloor\\dfrac{50}{32}\\right\\rfloor = 25 + 12 + 6 + 3 + 1 = 47,$$ $$v_3(50!) = \\left\\lfloor\\dfrac{50}{3}\\right\\rfloor + \\left\\lfloor\\dfrac{50}{9}\\right\\rfloor + \\left\\lfloor\\dfrac{50}{27}\\right\\rfloor = 16 + 5 + 1 = 22.$$ We need $k \\le \\lfloor 47/2 \\rfloor = 23$ and $k \\le 22$, so the maximum is $k = 22$.',
  },
  {
    id: 'E-NT-3',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Compute the exact value of the floor sum $$\\sum_{k=1}^{60} \\left\\lfloor \\sqrt{k} \\right\\rfloor.$$',
    answer: '$287$',
    acceptedAnswers: ['287'],
    answerHint: 'Enter a whole number',
    solution:
      'Group terms by $m = \\lfloor \\sqrt{k} \\rfloor$, which occurs for $m^2 \\le k \\le (m + 1)^2 - 1$ ($2m + 1$ integers): $m = 1$ ($3$ terms $\\to 3$), $m = 2$ ($5$ terms $\\to 10$), $m = 3$ ($7$ terms $\\to 21$), $m = 4$ ($9$ terms $\\to 36$), $m = 5$ ($11$ terms $\\to 55$), $m = 6$ ($13$ terms $\\to 78$), and $m = 7$ for $49 \\le k \\le 60$ ($12$ terms $\\to 84$). Summing gives $$3 + 10 + 21 + 36 + 55 + 78 + 84 = 287.$$',
  },
  {
    id: 'E-NT-4',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of all positive integers $x$ for which there exists a positive integer $y$ satisfying $$2xy - 3x - 5y = 25.$$',
    answer: '$52$',
    acceptedAnswers: ['52'],
    answerHint: 'Enter a whole number',
    solution:
      'Multiply by $2$ and apply Simon’s Favorite Factoring Trick: $$4xy - 6x - 10y + 15 = 65 \\implies (2x - 5)(2y - 3) = 65.$$ Since $x, y \\ge 1$, $2x - 5 \\ge -3$ and $2y - 3 \\ge -1$, so two negative factors cannot multiply to $65$. Thus both factors are positive divisors of $65$: $(2x - 5,\\ 2y - 3) \\in \\{(1, 65),\\ (5, 13),\\ (13, 5),\\ (65, 1)\\}$, yielding $x \\in \\{3, 5, 9, 35\\}$. Their sum is $3 + 5 + 9 + 35 = 52$.',
  },
  {
    id: 'E-NT-5',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the remainder when $7^{2026} + 3^{2026}$ is divided by $100$.',
    answer: '$78$',
    acceptedAnswers: ['78'],
    answerHint: 'Enter a whole number from 0 to 99',
    solution:
      'Work modulo $4$ and modulo $25$. Modulo $4$: $7^{2026} + 3^{2026} \\equiv (-1)^{2026} + (-1)^{2026} = 2 \\pmod{4}$. Modulo $25$: $7^2 = 49 \\equiv -1 \\pmod{25}$, so $7^{2026} = (7^2)^{1013} \\equiv -1 \\pmod{25}$; by Euler’s theorem $\\varphi(25) = 20$, so $3^{2026} \\equiv 3^6 = 729 \\equiv 4 \\pmod{25}$. Thus the sum is $\\equiv -1 + 4 = 3 \\pmod{25}$. Among $\\{3, 28, 53, 78\\}$, only $78 \\equiv 2 \\pmod{4}$, so the remainder is $78$.',
  },
  {
    id: 'E-NT-6',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the unique three-digit positive integer that equals $11$ times the sum of its digits.',
    answer: '$198$',
    acceptedAnswers: ['198'],
    answerHint: 'Enter a three-digit whole number',
    solution:
      'Write the integer as $100a + 10b + c$ ($1 \\le a \\le 9,\\ 0 \\le b, c \\le 9$). Setting $100a + 10b + c = 11(a + b + c)$ yields $89a = b + 10c$. Since $b + 10c \\le 99$, we must have $a = 1$, forcing $10c + b = 89 \\implies c = 8,\\ b = 9$. Thus the unique integer is $198$.',
  },
  {
    id: 'E-NT-7',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of all positive integers $n$ such that $$\\dfrac{2n^2 + 4n + 24}{2n + 1}$$ is an integer.',
    answer: '$36$',
    acceptedAnswers: ['36'],
    answerHint: 'Enter a whole number',
    solution:
      'Because $\\gcd(2, 2n + 1) = 1$, $2n + 1$ divides $2n^2 + 4n + 24$ if and only if it divides $2(2n^2 + 4n + 24) = 4n^2 + 8n + 48$. Dividing out $(2n + 1)$ gives $$4n^2 + 8n + 48 = (2n + 1)(2n + 3) + 45.$$ Thus $2n + 1$ must be a divisor of $45$ that is at least $3$: $2n + 1 \\in \\{3, 5, 9, 15, 45\\}$, yielding $n \\in \\{1, 2, 4, 7, 22\\}$. Their sum is $1 + 2 + 4 + 7 + 22 = 36$.',
  },
  {
    id: 'E-NT-8',
    paper: 'E',
    topic: 'Number Theory & Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Find the smallest positive integer $N$ that leaves a remainder of $3$ when divided by $5$, a remainder of $4$ when divided by $7$, and a remainder of $5$ when divided by $9$.',
    answer: '$158$',
    acceptedAnswers: ['158'],
    answerHint: 'Enter a whole number',
    solution:
      'Doubling each congruence reveals a uniform remainder: $2N \\equiv 1 \\pmod{5}$, $2N \\equiv 1 \\pmod{7}$, and $2N \\equiv 1 \\pmod{9}$. Thus $2N - 1$ is a multiple of $\\operatorname{lcm}(5, 7, 9) = 315$. The smallest positive odd multiple is $2N - 1 = 315$, giving $N = 158$.',
  },

  /* ===================== 4. GEOMETRY & TRIGONOMETRY (8) ===================== */
  {
    id: 'E-GT-1',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Points $A, B, C, D$ lie in order on a circle with diameter $AB$, and $D$ lies on minor arc $\\widehat{AC}$. The tangent to the circle at $C$ meets line $AB$ extended beyond $B$ at $T$ such that $BC = BT$, as shown. Find $\\angle ADC$.',
    answer: '$120^\\circ$',
    acceptedAnswers: ['120'],
    unit: '°',
    answerHint: 'Enter the angle measure in degrees',
    solution:
      'Let $\\angle BTC = \\alpha$. Since $BC = BT$, $\\angle BCT = \\alpha$, and the exterior angle to $\\triangle BCT$ gives $\\angle ABC = 2\\alpha$. By the Alternate Segment Theorem, $\\angle BAC = \\angle BCT = \\alpha$. Because $AB$ is a diameter, $\\angle ACB = 90^\\circ$, so $\\alpha + 2\\alpha = 90^\\circ \\implies \\alpha = 30^\\circ$ and $\\angle ABC = 60^\\circ$. Since $ABCD$ is cyclic, $$\\angle ADC = 180^\\circ - 60^\\circ = 120^\\circ.$$',
    diagramId: 'paperE_cyclic_angle',
  },
  {
    id: 'E-GT-2',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'A circle is inscribed inside an isosceles trapezium $ABCD$ ($AB \\parallel CD$) whose parallel bases have lengths $AB = 18\\text{ cm}$ and $CD = 8\\text{ cm}$, as shown. Find the area of trapezium $ABCD$.',
    answer: '$156\\text{ cm}^2$',
    acceptedAnswers: ['156'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'By Pitot’s theorem for a tangential quadrilateral, $AD + BC = AB + CD = 18 + 8 = 26\\text{ cm}$, so each leg has length $AD = BC = 13\\text{ cm}$. Dropping perpendiculars from $D$ and $C$ to $AB$ creates outer base segments of $\\dfrac{18 - 8}{2} = 5\\text{ cm}$. By Pythagoras ($5\\text{–}12\\text{–}13$), the height is $h = \\sqrt{13^2 - 5^2} = 12\\text{ cm}$, giving $$\\text{Area} = \\dfrac{18 + 8}{2} \\times 12 = 156\\text{ cm}^2.$$',
    diagramId: 'paperE_isosceles_trapezium',
  },
  {
    id: 'E-GT-3',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Rectangle $ABCD$ has $AB = 16\\text{ cm}$ and $BC = 12\\text{ cm}$. Corner $C$ is folded directly onto corner $A$, forming crease $EF$ with $E$ on $AB$ and $F$ on $CD$, as shown. Find the exact length of the crease $EF$.',
    answer: '$15\\text{ cm}$',
    acceptedAnswers: ['15'],
    unit: 'cm',
    answerHint: 'Enter the length in cm',
    solution:
      'Crease $EF$ is the perpendicular bisector of diagonal $AC$, meeting $AC$ at its midpoint $M$. By Pythagoras, $AC = \\sqrt{16^2 + 12^2} = 20\\text{ cm}$, so $AM = 10\\text{ cm}$. Right triangles $\\triangle AME$ and $\\triangle ABC$ share $\\angle BAC$, so $\\triangle AME \\sim \\triangle ABC$: $$\\dfrac{EM}{AM} = \\dfrac{BC}{AB} = \\dfrac{12}{16} = \\dfrac{3}{4} \\implies EM = \\dfrac{15}{2}\\text{ cm}.$$ By symmetry, $EF = 2 \\cdot EM = 15\\text{ cm}$.',
    diagramId: 'paperE_rect_fold',
  },
  {
    id: 'E-GT-4',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In square $ABCD$ of side length $12\\text{ cm}$, point $E$ is the midpoint of $BC$, and point $F$ lies on $CD$ such that $\\angle AEF = 90^\\circ$. Find the area of $\\triangle AEF$.',
    answer: '$45\\text{ cm}^2$',
    acceptedAnswers: ['45'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'Since $\\angle B = \\angle C = 90^\\circ$ and $\\angle BAE = 90^\\circ - \\angle BEA = \\angle CEF$, we have $\\triangle ABE \\sim \\triangle ECF$. With $AB = 12$ and $BE = EC = 6$, similarity yields $\\dfrac{CF}{6} = \\dfrac{6}{12} \\implies CF = 3\\text{ cm}$. Thus $AE = \\sqrt{12^2 + 6^2} = 6\\sqrt{5}$, $EF = \\sqrt{6^2 + 3^2} = 3\\sqrt{5}$, and $$[\\triangle AEF] = \\dfrac{1}{2}(6\\sqrt{5})(3\\sqrt{5}) = 45\\text{ cm}^2.$$',
    diagramId: 'paperE_square_congruence',
  },
  {
    id: 'E-GT-5',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Over all acute angles $\\theta$, find the minimum possible value of $$\\dfrac{9}{\\sin^2\\theta} + \\dfrac{4}{\\cos^2\\theta}.$$',
    answer: '$25$',
    acceptedAnswers: ['25'],
    answerHint: 'Enter a whole number',
    solution:
      'Multiply by $\\sin^2\\theta + \\cos^2\\theta = 1$ and apply Cauchy–Schwarz (or expand $9(1 + \\cot^2\\theta) + 4(1 + \\tan^2\\theta)$): $$(\\sin^2\\theta + \\cos^2\\theta)\\left(\\dfrac{3^2}{\\sin^2\\theta} + \\dfrac{2^2}{\\cos^2\\theta}\\right) \\ge (3 + 2)^2 = 25.$$ Equality holds when $\\dfrac{3}{\\sin^2\\theta} = \\dfrac{2}{\\cos^2\\theta}$, i.e., $\\tan\\theta = \\sqrt{\\dfrac{3}{2}}$.',
    diagramId: 'paperE_trig_identity',
  },
  {
    id: 'E-GT-6',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Two circles of radii $13\\text{ cm}$ and $15\\text{ cm}$ intersect at points $A$ and $B$. Their centers $O_1$ and $O_2$ are $14\\text{ cm}$ apart. Find the length of the common chord $AB$.',
    answer: '$24\\text{ cm}$',
    acceptedAnswers: ['24'],
    unit: 'cm',
    answerHint: 'Enter the length in cm',
    solution:
      'Line $O_1 O_2$ perpendicularly bisects $AB$ at $M$. Letting $O_1 M = x$ and $O_2 M = 14 - x$, equate $AM^2$: $$13^2 - x^2 = 15^2 - (14 - x)^2 \\implies 28x = 140 \\implies x = 5.$$ Thus $AM = \\sqrt{13^2 - 5^2} = 12\\text{ cm}$ and $AB = 2 \\cdot 12 = 24\\text{ cm}$.',
    diagramId: 'paperE_intersecting_circles',
  },
  {
    id: 'E-GT-7',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In $\\triangle ABC$, point $D$ lies on $AB$ and point $E$ lies on $AC$ such that $DE \\parallel BC$ and $\\dfrac{AD}{DB} = \\dfrac{2}{3}$. Segments $BE$ and $CD$ intersect at $P$. If the area of $\\triangle PDE$ is $12\\text{ cm}^2$, find the area of $\\triangle ABC$.',
    answer: '$175\\text{ cm}^2$',
    acceptedAnswers: ['175'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'Since $DE \\parallel BC$, $\\dfrac{DE}{BC} = \\dfrac{AD}{AB} = \\dfrac{2}{5}$. Hence $\\triangle PDE \\sim \\triangle PCB$ gives $[\\triangle PCB] = 12 \\cdot \\left(\\dfrac{5}{2}\\right)^2 = 75\\text{ cm}^2$, and $\\dfrac{PE}{PB} = \\dfrac{2}{5}$ yields $[\\triangle PBD] = [\\triangle PCE] = 30\\text{ cm}^2$. Thus $[DBCE] = 12 + 30 + 30 + 75 = 147\\text{ cm}^2$, which is $\\dfrac{25 - 4}{25} = \\dfrac{21}{25}$ of $[\\triangle ABC]$, so $$[\\triangle ABC] = 147 \\cdot \\dfrac{25}{21} = 175\\text{ cm}^2.$$',
    diagramId: 'paperE_triangle_similarity',
  },
  {
    id: 'E-GT-8',
    paper: 'E',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In convex quadrilateral $ABCD$, $\\angle B = 60^\\circ$, $\\angle D = 90^\\circ$, $AB = 8\\text{ cm}$, $BC = 15\\text{ cm}$, and $CD = 5\\text{ cm}$, as shown. Find the length of $AD$.',
    answer: '$12\\text{ cm}$',
    acceptedAnswers: ['12'],
    unit: 'cm',
    answerHint: 'Enter the length in cm',
    solution:
      'Drop altitude $AH \\perp BC$ in $\\triangle ABC$. Using $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ ratios, $BH = 4\\text{ cm}$, $AH = 4\\sqrt{3}\\text{ cm}$, and $HC = 15 - 4 = 11\\text{ cm}$. Hence $AC = \\sqrt{(4\\sqrt{3})^2 + 11^2} = \\sqrt{169} = 13\\text{ cm}$. In right $\\triangle ADC$, $$AD = \\sqrt{13^2 - 5^2} = 12\\text{ cm}.$$',
    diagramId: 'paperE_trig_quad',
  },

  /* ===================== 5. COMBINATORICS & LOGIC (8) ===================== */
  {
    id: 'E-CL-1',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'How many ways can $5$ distinct Olympiad books be distributed among $3$ students so that every student receives at least $1$ book?',
    answer: '$150$',
    acceptedAnswers: ['150'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Apply Inclusion–Exclusion on the number of students receiving no book: there are $3^5 = 243$ unrestricted distributions, $\\binom{3}{1}2^5 = 96$ distributions missing at least one specific student, and $\\binom{3}{2}1^5 = 3$ distributions giving all books to one student. Thus $$243 - 96 + 3 = 150.$$',
  },
  {
    id: 'E-CL-2',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'How many distinct arrangements of the $7$ letters of $\\text{A L G E B R A}$ have the two $\\text{A}$’s separated by at least two other letters?',
    answer: '$1200$',
    acceptedAnswers: ['1200'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Choose positions $1 \\le i < j \\le 7$ for the two identical $\\text{A}$’s such that $j - i \\ge 3$. Setting $j’ = j - 2$ gives $1 \\le i < j’ \\le 5$, which has $\\binom{5}{2} = 10$ valid pairs. The remaining $5$ distinct letters ($\\text{L, G, E, B, R}$) can be placed in $5! = 120$ ways. Total $= 10 \\times 120 = 1200$.',
  },
  {
    id: 'E-CL-3',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'A box contains $5$ white balls and $3$ black balls. Balls are drawn one by one uniformly at random without replacement until all $3$ black balls have been drawn. What is the probability that the $3\\text{rd}$ black ball is drawn on the $6\\text{th}$ draw?',
    answer: '$\\dfrac{5}{28}$',
    acceptedAnswers: ['5/28'],
    answerHint: 'Enter a simplified fraction like 5/28',
    solution:
      'Imagine drawing all $8$ balls in order; there are $\\binom{8}{3} = 56$ equally likely subsets of $3$ positions for the black balls. For the $3\\text{rd}$ black ball to appear on draw $6$, position $6$ must be black and exactly $2$ of positions $\\{1, 2, 3, 4, 5\\}$ must be black, which occurs in $\\binom{5}{2} = 10$ ways. Hence the probability is $\\dfrac{10}{56} = \\dfrac{5}{28}$.',
  },
  {
    id: 'E-CL-4',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'In a cohort of $120$ students, $98$ solved Algebra, $95$ solved Geometry, $92$ solved Number Theory, and $87$ solved Combinatorics. What is the minimum possible number of students who solved at least $3$ of the $4$ topics?',
    answer: '$66$',
    acceptedAnswers: ['66'],
    unit: 'students',
    answerHint: 'Enter a whole number',
    solution:
      'The total number of topic-solves across all $120$ students is $98 + 95 + 92 + 87 = 372$. Let $m$ be the number of students solving at least $3$ topics. Each of those $m$ students solves at most $4$ topics, while each of the remaining $120 - m$ students solves at most $2$ topics: $$4m + 2(120 - m) \\ge 372 \\implies 2m \\ge 132 \\implies m \\ge 66.$$ Equality is achievable with $66$ students solving all $4$ topics and $54$ students solving $2$ topics each (remaining counts $32, 29, 26, 21$ all $\\le 54$ and sum to $108 = 2 \\times 54$).',
  },
  {
    id: 'E-CL-5',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'A drawer holds $10$ red socks, $12$ blue socks, $8$ green socks, and $6$ yellow socks. Socks are drawn randomly in the dark without replacement. What is the minimum number of socks you must draw to guarantee having at least $3$ socks of one color and at least $2$ socks of a second different color?',
    answer: '$16$',
    acceptedAnswers: ['16'],
    unit: 'socks',
    answerHint: 'Enter a whole number',
    solution:
      'To avoid the condition, either every color has at most $2$ socks (at most $2 \\times 4 = 8$ socks), or one color has $\\ge 3$ socks while every other color has at most $1$ sock. In the worst case, drawing all $12$ blue socks plus $1$ each of red, green, and yellow gives $12 + 3 = 15$ socks without meeting the requirement. Drawing $16$ socks guarantees the condition.',
  },
  {
    id: 'E-CL-6',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'What is the minimum number of integers that must be chosen from $\\{1, 2, 3, \\dots, 30\\}$ to guarantee that two of the chosen integers differ by $4$?',
    answer: '$17$',
    acceptedAnswers: ['17'],
    answerHint: 'Enter a whole number',
    solution:
      'Partition $\\{1, \\dots, 30\\}$ into $4$ arithmetic chains modulo $4$: two chains of length $8$ ($\\equiv 1, 2$) and two chains of length $7$ ($\\equiv 3, 0$). Avoiding adjacent elements in each chain allows at most $\\lceil 8/2 \\rceil = 4$ picks from each length-$8$ chain and $\\lceil 7/2 \\rceil = 4$ picks from each length-$7$ chain, totaling at most $16$ integers. By the Pigeonhole Principle, $17$ integers guarantee a pair differing by $4$.',
  },
  {
    id: 'E-CL-7',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'Two fair six-sided dice are rolled. What is the probability that the product of the two numbers rolled is divisible by $6$?',
    answer: '$\\dfrac{5}{12}$',
    acceptedAnswers: ['5/12'],
    answerHint: 'Enter a simplified fraction like 5/12',
    solution:
      'Out of $36$ equally likely outcomes, count the complement (product not divisible by $2$ or not divisible by $3$). Both odd: $3^2 = 9$ pairs. Neither divisible by $3$: $4^2 = 16$ pairs. Both conditions (values from $\\{1, 5\\}$): $2^2 = 4$ pairs. By Inclusion–Exclusion, $9 + 16 - 4 = 21$ pairs fail, leaving $15$ valid pairs and probability $\\dfrac{15}{36} = \\dfrac{5}{12}$.',
  },
  {
    id: 'E-CL-8',
    paper: 'E',
    topic: 'Combinatorics & Logic',
    difficulty: 'Challenge',
    prompt:
      'How many ways can $15$ identical gold coins be distributed among $3$ distinct treasure chests so that each chest receives at least $2$ coins and at most $8$ coins?',
    answer: '$37$',
    acceptedAnswers: ['37'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Pre-assign $2$ coins per chest, leaving $x_1 + x_2 + x_3 = 9$ with $0 \\le x_i \\le 6$. Unrestricted Stars and Bars gives $\\binom{11}{2} = 55$ solutions. Subtract solutions where some $x_i \\ge 7$: choose which chest ($3$ ways) and distribute the remaining $2$ coins in $\\binom{4}{2} = 6$ ways (two chests cannot simultaneously have $x_i \\ge 7$). Thus $55 - 3(6) = 37$.',
  },
];
