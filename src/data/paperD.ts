import type { Question } from '../types';

export const PAPER_D_QUESTIONS: Question[] = [
  /* ===================== 1. ALGEBRA & INEQUALITIES (10 HOTS) ===================== */
  {
    id: 'D-AI-1',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Intermediate',
    prompt:
      'Let $P(x)$ be a monic cubic polynomial such that $P(1) = 3$, $P(2) = 6$, and $P(3) = 11$. Find the remainder when $P(x)$ is divided by $(x - 5)$.',
    answer: '$51$',
    acceptedAnswers: ['51'],
    answerHint: 'Enter an integer',
    solution:
      'Observe that $P(n) = n^2 + 2$ for $n \\in \\{1,\\ 2,\\ 3\\}$. Define the auxiliary polynomial $Q(x) = P(x) - (x^2 + 2)$. Since $P(x)$ is monic cubic and $x^2 + 2$ has degree $2$, $Q(x)$ is a monic cubic vanishing at $x = 1,\\ 2,\\ 3$, so $$Q(x) = (x - 1)(x - 2)(x - 3).$$ By the Remainder Theorem, the required remainder is $$P(5) = Q(5) + 5^2 + 2 = (4)(3)(2) + 27 = 24 + 27 = 51.$$',
  },
  {
    id: 'D-AI-2',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Evaluate the exact value of $$\\frac{1}{1 - 3^{1/8}} + \\frac{1}{1 + 3^{1/8}} + \\frac{2}{1 + 3^{1/4}} + \\frac{4}{1 + 3^{1/2}} + \\frac{8}{1 + 3}.$$',
    answer: '$-2$',
    acceptedAnswers: ['-2'],
    answerHint: 'Enter an integer',
    solution:
      'Let $a = 3^{1/8}$, so $a^8 = 3$. Collapse the sum from left to right using $\\dfrac{k}{1 - a^k} + \\dfrac{k}{1 + a^k} = \\dfrac{2k}{1 - a^{2k}}$: $$\\frac{1}{1 - a} + \\frac{1}{1 + a} = \\frac{2}{1 - a^2}, \\qquad \\frac{2}{1 - a^2} + \\frac{2}{1 + a^2} = \\frac{4}{1 - a^4},$$ $$\\frac{4}{1 - a^4} + \\frac{4}{1 + a^4} = \\frac{8}{1 - a^8}, \\qquad \\frac{8}{1 - a^8} + \\frac{8}{1 + a^8} = \\frac{16}{1 - a^{16}}.$$ Since $a^{16} = (a^8)^2 = 9$, the exact value is $\\dfrac{16}{1 - 9} = \\dfrac{16}{-8} = -2$.',
  },
  {
    id: 'D-AI-3',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Real numbers $x > 1$ and $y > 1$ satisfy $\\log_2 x \\cdot \\log_2 y = 8$. Find the minimum possible value of $$(\\log_2 x)^2 + 4(\\log_2 y)^2 + 3\\log_2(xy^2).$$',
    answer: '$56$',
    acceptedAnswers: ['56'],
    answerHint: 'Enter a whole number',
    solution:
      'Set $u = \\log_2 x > 0$ and $v = \\log_2 y > 0$, so $uv = 8$ and $\\log_2(xy^2) = u + 2v$. Let $s = u + 2v$. Then $$u^2 + 4v^2 = (u + 2v)^2 - 4uv = s^2 - 32,$$ so the target expression equals $s^2 + 3s - 32$. By AM–GM, $$s = u + 2v \\ge 2\\sqrt{2uv} = 2\\sqrt{16} = 8,$$ with equality at $u = 4,\\ v = 2$ (i.e., $x = 16,\\ y = 4$). Since $s^2 + 3s - 32$ is strictly increasing for $s > 0$, the minimum occurs at $s = 8$: $$8^2 + 3(8) - 32 = 64 + 24 - 32 = 56.$$',
  },
  {
    id: 'D-AI-4',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Find the minimum possible value of $$\\sqrt{x^2 - 4x + 29} + \\sqrt{x^2 - 14x + 98}$$ over all real numbers $x$.',
    answer: '$13$',
    acceptedAnswers: ['13'],
    answerHint: 'Enter a whole number',
    solution:
      'Complete the square inside each radical: $$\\sqrt{(x - 2)^2 + 5^2} + \\sqrt{(x - 7)^2 + 7^2}.$$ This represents the sum $PA + PB$ of distances from a point $P(x,\\ 0)$ on the $x$ axis to $A(2,\\ 5)$ and $B(7,\\ 7)$. Reflect $B$ across the $x$ axis to $B\'(7,\\ -7)$. By the triangle inequality, $$PA + PB = PA + PB\' \\ge AB\' = \\sqrt{(7 - 2)^2 + (-7 - 5)^2} = \\sqrt{5^2 + 12^2} = 13,$$ with equality when $P$ lies on segment $AB\'$ (at $x = \\dfrac{49}{12}$).',
  },
  {
    id: 'D-AI-5',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'For each positive integer $n$, define $$A_n = \\frac{(n + 1)^2 \\cdot 9^n}{n!}.$$ Find the positive integer $n$ that maximizes $A_n$.',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Enter a positive integer',
    solution:
      'Compute the ratio of consecutive terms: $$\\frac{A_{n+1}}{A_n} = \\frac{(n + 2)^2 \\cdot 9^{n+1} / (n + 1)!}{(n + 1)^2 \\cdot 9^n / n!} = \\frac{9(n + 2)^2}{(n + 1)^3}.$$ Thus $A_{n+1} > A_n \\iff 9(n + 2)^2 > (n + 1)^3$. Testing boundary values: for $n = 9$, $9(11)^2 = 1089 > 1000 = 10^3$, so $A_{10} > A_9$; for $n = 10$, $9(12)^2 = 1296 < 1331 = 11^3$, so $A_{11} < A_{10}$. Since $9(n + 2)^2 / (n + 1)^3$ decreases strictly for $n \\ge 1$, the maximum occurs uniquely at $n = 10$.',
  },
  {
    id: 'D-AI-6',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'When the exact sum $$\\sum_{k=1}^{10} \\frac{k}{k^4 + k^2 + 1}$$ is written as $\\dfrac{m}{n}$ in lowest terms (with positive integers $m$ and $n$), find $m + n$.',
    answer: '$166$',
    acceptedAnswers: ['166'],
    answerHint: 'Enter a whole number',
    solution:
      'Apply the Sophie Germain factorization: $$k^4 + k^2 + 1 = (k^2 + 1)^2 - k^2 = (k^2 - k + 1)(k^2 + k + 1).$$ Observe that $(k^2 + k + 1) - (k^2 - k + 1) = 2k$, so $$\\frac{k}{k^4 + k^2 + 1} = \\frac{1}{2}\\left(\\frac{1}{k^2 - k + 1} - \\frac{1}{k^2 + k + 1}\\right).$$ Replacing $k$ by $k + 1$ shifts $k^2 - k + 1$ to $k^2 + k + 1$, so the series telescopes cleanly: $$\\sum_{k=1}^{10} \\frac{k}{k^4 + k^2 + 1} = \\frac{1}{2}\\left(\\frac{1}{1} - \\frac{1}{10^2 + 10 + 1}\\right) = \\frac{1}{2}\\left(1 - \\frac{1}{111}\\right) = \\frac{55}{111}.$$ Since $\\gcd(55,\\ 111) = 1$, $m + n = 55 + 111 = 166$.',
  },
  {
    id: 'D-AI-7',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Let $k$ be an integer such that the quadratic equation $$x^2 + (2k - 5)x + (k^2 - 8k + 9) = 0$$ has two distinct real roots $\\alpha$ and $\\beta$ satisfying $\\alpha < 1 < \\beta$. Find the minimum possible value of $\\alpha^2 + \\beta^2$.',
    answer: '$7$',
    acceptedAnswers: ['7'],
    answerHint: 'Enter a whole number',
    solution:
      'By Vieta’s formulas, $\\alpha + \\beta = -(2k - 5) = 5 - 2k$ and $\\alpha\\beta = k^2 - 8k + 9$. The condition $\\alpha < 1 < \\beta$ holds if and only if $(\\alpha - 1)(\\beta - 1) < 0$: $$\\alpha\\beta - (\\alpha + \\beta) + 1 = (k^2 - 8k + 9) - (5 - 2k) + 1 = k^2 - 6k + 5 = (k - 1)(k - 5) < 0.$$ Thus $1 < k < 5$, giving integer candidates $k \\in \\{2,\\ 3,\\ 4\\}$. Note that $(\\alpha - 1)(\\beta - 1) < 0$ already guarantees two distinct real roots (since if the roots were complex conjugates, $(\\alpha - 1)(\\beta - 1) = |\\alpha - 1|^2 > 0$). Computing the target sum: $$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = (5 - 2k)^2 - 2(k^2 - 8k + 9) = 2k^2 - 4k + 7.$$ Evaluating all candidates gives $k = 2 \\mapsto 7$, $k = 3 \\mapsto 13$, and $k = 4 \\mapsto 23$. Hence the minimum is $7$.',
  },
  {
    id: 'D-AI-8',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Real numbers $a,\\ b,$ and $c$ satisfy $a + b + c = 9$ and $ab + bc + ca = 24$. Find the maximum possible value of $c$.',
    answer: '$5$',
    acceptedAnswers: ['5'],
    answerHint: 'Enter a whole number',
    solution:
      'Express the sum and product of $a$ and $b$ in terms of $c$: $$a + b = 9 - c, \\qquad ab = 24 - c(a + b) = 24 - 9c + c^2.$$ Since $a$ and $b$ are real, the quadratic $t^2 - (a + b)t + ab = 0$ must have a nonnegative discriminant: $$(9 - c)^2 - 4(c^2 - 9c + 24) \\ge 0 \\iff -3c^2 + 18c - 15 \\ge 0 \\iff (c - 1)(c - 5) \\le 0.$$ Therefore $1 \\le c \\le 5$, with the maximum $c = 5$ attained at $(a,\\ b,\\ c) = (2,\\ 2,\\ 5)$.',
  },
  {
    id: 'D-AI-9',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Positive real numbers $x$, $y$, and $z$ satisfy $$x + \\frac{1}{y} = 4, \\qquad y + \\frac{1}{z} = 1, \\qquad z + \\frac{1}{x} = \\frac{7}{3}.$$ Find the exact value of $30(x + y + z)$.',
    answer: '$107$',
    acceptedAnswers: ['107'],
    answerHint: 'Enter a whole number',
    solution:
      'Multiply all three equations together: $$\\left(x + \\frac{1}{y}\\right)\\left(y + \\frac{1}{z}\\right)\\left(z + \\frac{1}{x}\\right) = 4 \\cdot 1 \\cdot \\frac{7}{3} = \\frac{28}{3}.$$ Expanding the left side gives $$xyz + \\frac{1}{xyz} + \\left(x + \\frac{1}{y}\\right) + \\left(y + \\frac{1}{z}\\right) + \\left(z + \\frac{1}{x}\\right) = xyz + \\frac{1}{xyz} + \\frac{22}{3}.$$ Therefore $xyz + \\dfrac{1}{xyz} = \\dfrac{28}{3} - \\dfrac{22}{3} = 2$. Because $xyz > 0$, AM–GM yields $xyz + \\dfrac{1}{xyz} \\ge 2$ with equality if and only if $xyz = 1$. Substituting $z = \\dfrac{1}{xy}$ into the second equation gives $y + xy = 1 \\implies y = \\dfrac{1}{1 + x}$. Substituting $\\dfrac{1}{y} = 1 + x$ into the first equation yields $2x + 1 = 4 \\implies x = \\dfrac{3}{2}$, so $y = \\dfrac{2}{5}$ and $z = \\dfrac{5}{3}$ (checking $z + \\dfrac{1}{x} = \\dfrac{5}{3} + \\dfrac{2}{3} = \\dfrac{7}{3}$). Thus $$30(x + y + z) = 30\\left(\\frac{3}{2} + \\frac{2}{5} + \\frac{5}{3}\\right) = 45 + 12 + 50 = 107.$$',
  },
  {
    id: 'D-AI-10',
    paper: 'D',
    topic: 'Algebra & Inequalities',
    difficulty: 'Challenge',
    prompt:
      'Let $\\lfloor x \\rfloor$ denote the greatest integer less than or equal to $x$. Find the sum of the squares of all real solutions $x$ to $$x^2 - 5\\lfloor x \\rfloor + 4 = 0.$$',
    answer: '$34$',
    acceptedAnswers: ['34'],
    answerHint: 'Enter a whole number',
    solution:
      'Set $k = \\lfloor x \\rfloor \\in \\mathbb{Z}$. Then $x^2 = 5k - 4$. Since $k \\le x < k + 1$: for $x \\ge 0$ we need $k^2 \\le 5k - 4 < (k + 1)^2$. Solving $k^2 - 5k + 4 \\le 0$ gives $(k - 1)(k - 4) \\le 0$, so $k \\in \\{1,\\ 2,\\ 3,\\ 4\\}$, and each satisfies $5k - 4 < (k + 1)^2$ ($1 < 4$, $6 < 9$, $11 < 16$, $16 < 25$). For $x < 0$ ($k \\le -1$), $5k - 4 < 0$, so no negative solutions exist. The four solutions are $x \\in \\{1,\\ \\sqrt{6},\\ \\sqrt{11},\\ 4\\}$, and the sum of their squares is $$1 + 6 + 11 + 16 = 34.$$',
  },

  /* ===================== 2. NUMBER THEORY (10 HOTS) ===================== */
  {
    id: 'D-NT-1',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the last two digits of $13^{17^{2026}}$ (i.e., the remainder when $13^{17^{2026}}$ is divided by $100$).',
    answer: '$73$',
    acceptedAnswers: ['73'],
    answerHint: 'Enter a two digit number',
    solution:
      'Since $\\gcd(13,\\ 100) = 1$, first find the multiplicative order of $13$ modulo $100$: note $13^2 = 169 \\equiv 69$, $13^4 \\equiv 61$, $13^5 \\equiv 93$, $13^{10} \\equiv 93^2 = 8649 \\equiv 49$, and $13^{20} \\equiv 49^2 = 2401 \\equiv 1 \\pmod{100}$. Thus we need $17^{2026} \\pmod{20}$. Since $\\varphi(20) = 8$ and $2026 = 8(253) + 2$, $$17^{2026} \\equiv (-3)^2 = 9 \\pmod{20}.$$ Therefore $$13^{17^{2026}} \\equiv 13^9 = 13^{10} \\cdot 13^{-1} \\pmod{100}.$$ As $13 \\times 77 = 1001 \\equiv 1 \\pmod{100}$, we get $49 \\times 77 = 3773 \\equiv 73 \\pmod{100}$.',
  },
  {
    id: 'D-NT-2',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'A four digit integer $\\overline{abcd}$ is divisible by $11$, satisfies $b + c = a$, and has $\\overline{bc}$ equal to a perfect square. Given that none of its digits is $0$, find the sum of all such four digit integers.',
    answer: '$26334$',
    acceptedAnswers: ['26334'],
    answerHint: 'Enter a whole number',
    solution:
      'List all two digit perfect squares $\\overline{bc}$ containing no $0$ with $b + c \\le 9$: $16$ ($a = 7$), $25$ ($a = 7$), $36$ ($a = 9$), and $81$ ($a = 9$). Apply divisibility by $11$, requiring $(a + c) - (b + d) \\equiv 0 \\pmod{11}$ with $1 \\le d \\le 9$: ($1$) $a = 7,\\ \\overline{bc} = 16$: $(7 + 6) - (1 + d) = 12 - d \\implies d = 1$, giving $7161$. ($2$) $a = 7,\\ \\overline{bc} = 25$: $(7 + 5) - (2 + d) = 10 - d \\implies d = 10$ (impossible). ($3$) $a = 9,\\ \\overline{bc} = 36$: $(9 + 6) - (3 + d) = 12 - d \\implies d = 1$, giving $9361$. ($4$) $a = 9,\\ \\overline{bc} = 81$: $(9 + 1) - (8 + d) = 2 - d \\implies d = 2$, giving $9812$. The sum is $$7161 + 9361 + 9812 = 26334.$$',
  },
  {
    id: 'D-NT-3',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Digits $a$ and $b$ are chosen so that the seven digit integer $\\overline{3a8b424}$ is divisible by $1287$. Determine the two digit integer $\\overline{ab}$.',
    answer: '$24$',
    acceptedAnswers: ['24'],
    answerHint: 'Enter a two digit number',
    solution:
      'Factor $1287 = 9 \\times 11 \\times 13$. Divisibility by $9$ gives $3 + a + 8 + b + 4 + 2 + 4 = 21 + a + b \\equiv 0 \\pmod{9} \\implies a + b \\in \\{6,\\ 15\\}$. Divisibility by $11$ gives $(4 + 4 + 8 + 3) - (2 + b + a) = 17 - (a + b) \\equiv 0 \\pmod{11} \\implies a + b = 6$, so $b = 6 - a$. Since $1000 \\equiv -1 \\pmod{13}$, divisibility by $13$ requires $$424 - \\overline{a8b} + 3 = 427 - (99a + 86) = 341 - 99a \\equiv 3 - 8a \\equiv 0 \\pmod{13}.$$ Thus $8a \\equiv 16 \\pmod{13} \\implies a = 2$, $b = 4$, and $\\overline{ab} = 24$.',
  },
  {
    id: 'D-NT-4',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'A drone lab maintains a fleet of $N$ identical drones ($N \\ge 1$). When the drones are loaded into transport pods of $7$, the last pod is left with $3$ empty slots. When they are assigned to charging bays of $11$, the last bay is $2$ drones short of being full. During a full system diagnostic, every drone sends one signal to every other drone and one check in signal to a single base station; when all transmitted signals are distributed equally across $5$ monitoring servers, exactly $1$ signal remains unassigned. Find the sum of the two smallest possible fleet sizes $N$.',
    answer: '$645$',
    acceptedAnswers: ['645'],
    answerHint: 'Enter a whole number',
    solution:
      'Translate each operational clue into a congruence: ($1$) Pods of $7$ with $3$ empty slots give $N \\equiv 7 - 3 = 4 \\pmod{7}$. ($2$) Charging bays of $11$ short by $2$ give $N \\equiv 11 - 2 = 9 \\pmod{11}$. ($3$) Each of the $N$ drones sends $(N - 1)$ signals to the other drones plus $1$ signal to the base station, totaling $N(N - 1) + N = N^2$ signals; leaving $1$ unassigned among $5$ servers means $N^2 \\equiv 1 \\pmod{5}$, i.e., $N \\equiv \\pm 1 \\pmod{5}$. Combine the first two congruences: $N = 11k + 9 \\equiv 4k + 2 \\equiv 4 \\pmod{7} \\implies 4k \\equiv 2 \\equiv 16 \\pmod{7} \\implies k \\equiv 4 \\pmod{7}$, so $N = 77t + 53$ ($t \\ge 0$). Reducing modulo $5$ gives $2t + 3 \\equiv 1$ or $4 \\pmod{5}$, so $t \\equiv 4$ or $3 \\pmod{5}$. The two smallest solutions occur at $t = 3$ and $t = 4$: $$N_1 = 77(3) + 53 = 284, \\qquad N_2 = 77(4) + 53 = 361.$$ Their sum is $284 + 361 = 645$.',
  },
  {
    id: 'D-NT-5',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'A positive integer $n$ has exactly $18$ positive divisors, $2n$ has exactly $24$ positive divisors, and $3n$ has exactly $27$ positive divisors. Find the sum of the two smallest possible values of $n$.',
    answer: '$888$',
    acceptedAnswers: ['888'],
    answerHint: 'Enter a whole number',
    solution:
      'Write $n = 2^a 3^b m$ with $\\gcd(m,\\ 6) = 1$, and let $D = d(m)$. Then $(a + 1)(b + 1)D = 18$, $(a + 2)(b + 1)D = 24$, and $(a + 1)(b + 2)D = 27$. Taking ratios yields $$\\frac{a + 2}{a + 1} = \\frac{24}{18} = \\frac{4}{3} \\implies a = 2, \\qquad \\frac{b + 2}{b + 1} = \\frac{27}{18} = \\frac{3}{2} \\implies b = 1.$$ Substituting back gives $3 \\cdot 2 \\cdot D = 18 \\implies D = 3$, so $m = p^2$ for some prime $p \\ge 5$. The two smallest choices are $p = 5$ ($n = 4 \\cdot 3 \\cdot 25 = 300$) and $p = 7$ ($n = 4 \\cdot 3 \\cdot 49 = 588$), whose sum is $888$.',
  },
  {
    id: 'D-NT-6',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt: 'Determine the sum of all distinct prime factors of $2^{14} + 1$.',
    answer: '$147$',
    acceptedAnswers: ['147'],
    answerHint: 'Enter a whole number',
    solution:
      'Rewrite $2^{14} + 1$ in Sophie Germain form $a^4 + 4b^4$ by extracting $4 = 2^2$: $$2^{14} + 1 = 1^4 + 4 \\cdot 2^{12} = 1^4 + 4(2^3)^4 = 1^4 + 4 \\cdot 8^4.$$ Factoring via $(a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2)$ with $a = 1,\\ b = 8$: $$2^{14} + 1 = (1 - 16 + 128)(1 + 16 + 128) = 113 \\times 145 = 5 \\times 29 \\times 113.$$ All three factors are prime, so their sum is $5 + 29 + 113 = 147$.',
  },
  {
    id: 'D-NT-7',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'How many ordered triples of positive integers $(a,\\ b,\\ c)$ satisfy $$\\gcd(a,\\ b,\\ c) = 1 \\qquad \\text{and} \\qquad \\operatorname{lcm}(a,\\ b,\\ c) = 360?$$',
    answer: '$1296$',
    acceptedAnswers: ['1296'],
    unit: 'triples',
    answerHint: 'Enter a whole number',
    solution:
      'Factor $360 = 2^3 \\cdot 3^2 \\cdot 5^1$. For each prime factor $p^e$, the exponents $(x_1,\\ x_2,\\ x_3)$ in $(a,\\ b,\\ c)$ must satisfy $\\min(x_1,\\ x_2,\\ x_3) = 0$ and $\\max(x_1,\\ x_2,\\ x_3) = e$. By Inclusion–Exclusion on the $(e + 1)^3$ choices in $\\{0,\\ 1,\\ \\ldots,\\ e\\}^3$: $$(e + 1)^3 - 2e^3 + (e - 1)^3 = 6e.$$ For $e = 3,\\ 2,\\ 1$, the counts are $18$, $12$, and $6$. Since prime exponents are independent, the total number of ordered triples is $18 \\times 12 \\times 6 = 1296$.',
  },
  {
    id: 'D-NT-8',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of $x + y$ over all ordered pairs of positive integers $(x,\\ y)$ satisfying $$xy - 5x - 6y + 18 = 0.$$',
    answer: '$130$',
    acceptedAnswers: ['130'],
    answerHint: 'Enter a whole number',
    solution:
      'Add $12$ to both sides and factor: $$(x - 6)(y - 5) = 12.$$ Because $x,\\ y \\ge 1$, we have $x - 6 \\ge -5$ and $y - 5 \\ge -4$. Notice two negative factors can reach product $(-5)(-4) = 20 \\ge 12$, so we must check negative factor pairs too! Positive pairs $(d,\\ 12/d)$ give $6$ solutions: $(7,\\ 17),\\ (8,\\ 11),\\ (9,\\ 9),\\ (10,\\ 8),\\ (12,\\ 7),\\ (18,\\ 6)$, with values of $x + y$ summing to $24 + 19 + 18 + 18 + 19 + 24 = 122$. Valid negative pairs in $[-5,\\ -1] \\times [-4,\\ -1]$ are $(-4,\\ -3) \\mapsto (2,\\ 2)$ and $(-3,\\ -4) \\mapsto (3,\\ 1)$, adding $4 + 4 = 8$. Total sum: $122 + 8 = 130$.',
  },
  {
    id: 'D-NT-9',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Find the sum of all integer bases $b \\ge 5$ for which the base $b$ integer $(3412)_b$ is divisible by $(b - 2)$.',
    answer: '$89$',
    acceptedAnswers: ['89'],
    answerHint: 'Enter a whole number',
    solution:
      'Convert to polynomial form: $(3412)_b = 3b^3 + 4b^2 + b + 2$. By the Polynomial Remainder Theorem, its remainder upon division by $(b - 2)$ is $$3(2)^3 + 4(2)^2 + 2 + 2 = 24 + 16 + 4 = 44.$$ Thus $(b - 2) \\mid 44$. Because the digit $4$ appears in $(3412)_b$, we require $b \\ge 5$, i.e., $b - 2 \\ge 3$. The positive divisors of $44$ at least $3$ are $4,\\ 11,\\ 22,$ and $44$, giving $b \\in \\{6,\\ 13,\\ 24,\\ 46\\}$. Their sum is $6 + 13 + 24 + 46 = 89$.',
  },
  {
    id: 'D-NT-10',
    paper: 'D',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Determine the last nonzero digit of $25!$ when written in base $10$.',
    answer: '$4$',
    acceptedAnswers: ['4'],
    answerHint: 'Enter a single digit',
    solution:
      'By Legendre’s formula, $v_5(25!) = \\lfloor 25/5 \\rfloor + \\lfloor 25/25 \\rfloor = 6$ and $v_2(25!) = 12 + 6 + 3 + 1 = 22$. Thus $25!$ ends in $6$ zeros. Stripping the six pairs of $(2,\\ 5)$ leaves $2^{22 - 6} = 2^{16} \\equiv 6 \\pmod{10}$. Next compute the product of all remaining odd parts modulo $10$: each full decade gives $1 \\cdot 3 \\cdot 7 \\cdot 9 \\equiv 9 \\pmod{10}$, so the integers not divisible by $5$ contribute $9^2 \\cdot (1 \\cdot 3) = 243 \\equiv 3 \\pmod{10}$. The odd parts of $\\{5,\\ 10,\\ 15,\\ 20,\\ 25\\}$ (after removing all factors of $5$ and $2$) are $1,\\ 1,\\ 3,\\ 1,\\ 1$, contributing $3$. Therefore the last nonzero digit is $6 \\times 3 \\times 3 = 54 \\equiv 4 \\pmod{10}$.',
  },

  /* ===================== 3. GEOMETRY & TRIGONOMETRY (10 HOTS — ALL WITH FIGURES) ===================== */
  {
    id: 'D-GT-1',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In right $\\triangle ABC$ with $\\angle B = 90^\\circ$, $AB = 5$, $BC = 12$, and $AC = 13$. Point $M$ is the midpoint of hypotenuse $AC$, and $H$ is the foot of the altitude from $B$ to $AC$, as shown. Let $\\theta = \\angle MBH$. When $\\tan\\theta$ is written as $\\dfrac{x}{y}$ in lowest terms (with positive integers $x$ and $y$), find $x + y$.',
    answer: '$239$',
    acceptedAnswers: ['239'],
    answerHint: 'Enter a whole number',
    solution:
      'Since $M$ is the circumcenter of right $\\triangle ABC$, $BM = MC$, so $\\angle MBC = \\angle C$. In right $\\triangle BHC$, $\\angle HBC = 90^\\circ - \\angle C = \\angle A$. Hence $$\\theta = \\angle MBH = \\angle A - \\angle C = 2\\angle A - 90^\\circ.$$ Therefore $$\\sin\\theta = -\\cos 2A = \\sin^2 A - \\cos^2 A = \\frac{12^2 - 5^2}{13^2} = \\frac{119}{169},$$ $$\\cos\\theta = \\sin 2A = 2\\sin A\\cos A = \\frac{2 \\cdot 12 \\cdot 5}{169} = \\frac{120}{169}.$$ Thus $\\tan\\theta = \\dfrac{119}{120}$, and since $\\gcd(119,\\ 120) = 1$, $x + y = 239$.',
    diagramId: 'paperD_trig_right_tri',
  },
  {
    id: 'D-GT-2',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      '$ABCD$ is a square of side length $4\\text{ cm}$, and $\\triangle BPC$ is an equilateral triangle drawn inside the square. Segment $DP$ is extended to meet side $AB$ at $Q$, as shown. When the area of shaded $\\triangle APQ$ is expressed as $a - b\\sqrt{3}\\text{ cm}^2$ with positive integers $a$ and $b$, find $a + b$.',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a whole number',
    solution:
      'Since $\\triangle PCD$ is isosceles ($PC = CD = 4\\text{ cm}$) with $\\angle PCD = 90^\\circ - 60^\\circ = 30^\\circ$, we have $\\angle PDC = 75^\\circ$, and thus $\\angle ADQ = 90^\\circ - 75^\\circ = 15^\\circ$. In right $\\triangle ADQ$, $$AQ = AD\\tan 15^\\circ = 4(2 - \\sqrt{3}) = 8 - 4\\sqrt{3}\\text{ cm}.$$ The altitude from $P$ to side $AB$ equals half the side of the square, $2\\text{ cm}$. Therefore $$[APQ] = \\frac{1}{2} \\cdot AQ \\cdot 2 = 8 - 4\\sqrt{3}\\text{ cm}^2,$$ giving $a + b = 8 + 4 = 12$.',
    diagramId: 'paperD_square_equilateral',
  },
  {
    id: 'D-GT-3',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'The figure shows a solid cube $ABCDEFGH$ of edge length $6\\text{ cm}$. Point $N$ lies on top front edge $EF$ with $EN = 2\\text{ cm}$, and point $M$ lies on vertical edge $GC$ with $GM = 4\\text{ cm}$ and $MC = 2\\text{ cm}$. Find the exact length (in $\\text{cm}$) of the shortest path along the outer surface of the cube from $N$ to $M$.',
    answer: '$10\\text{ cm}$',
    acceptedAnswers: ['10'],
    unit: 'cm',
    answerHint: 'Enter the length in cm',
    solution:
      'Test all candidate two face unfoldings connecting $N(2,\\ 0,\\ 6)$ to $M(6,\\ 6,\\ 2)$: ($1$) Unfold Top face $EFGH$ and Right face $BCGF$ flat along $FG$: in the net, $N$ lies at $(2,\\ 0)$ and $M$ lies at $(6 + GM,\\ 6) = (10,\\ 6)$, giving straight distance $$\\sqrt{(10 - 2)^2 + (6 - 0)^2} = \\sqrt{8^2 + 6^2} = 10\\text{ cm},$$ crossing edge $FG$ cleanly at its midpoint. ($2$) Unfolding Top and Back gives $\\sqrt{4^2 + 10^2} = \\sqrt{116}\\text{ cm}$. ($3$) Unfolding Front and Right gives $\\sqrt{10^2 + 4^2} = \\sqrt{116}\\text{ cm}$. Hence the shortest surface path has length $10\\text{ cm}$.',
    diagramId: 'paperD_cube_ant_path',
  },
  {
    id: 'D-GT-4',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Point $I$ is the incenter of $\\triangle ABC$, and ray $AI$ crosses $BC$ at $E$ and meets the circumcircle again at $D$, as shown. Given $AB = 7$, $AC = 9$, and $[DBC] = 2[IBC]$, write $BC$ as $\\dfrac{m}{n}$ in lowest terms (with positive integers $m$ and $n$) and find $m + n$.',
    answer: '$35$',
    acceptedAnswers: ['35'],
    answerHint: 'Enter a whole number',
    solution:
      'Because $\\triangle DBC$ and $\\triangle IBC$ share base $BC$, $[DBC] = 2[IBC]$ implies $DE = 2IE$, so $ID = IE + DE = 3IE$. By the Incenter–Excenter Lemma, $BD = ID = 3IE$. Since $\\triangle DBE \\sim \\triangle DAB$ (shared $\\angle D$ and $\\angle DBE = \\angle DAC = \\angle DAB$): $$BD^2 = DE \\cdot DA \\implies 9IE^2 = 2IE(AI + 3IE) \\implies AI = \\frac{3}{2}IE.$$ By the Angle Bisector Theorem ratio, $\\dfrac{AI}{IE} = \\dfrac{AB + AC}{BC} = \\dfrac{3}{2}$, so $$BC = \\frac{2}{3}(AB + AC) = \\frac{2}{3}(16) = \\frac{32}{3},$$ giving $m + n = 32 + 3 = 35$.',
    diagramId: 'paperD_incenter_circle',
  },
  {
    id: 'D-GT-5',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Inside a circle of center $O$ and radius $\\sqrt{85}\\text{ cm}$, two perpendicular chords $AB$ and $CD$ intersect at point $P$, with $AP = 3\\text{ cm}$, $PB = 15\\text{ cm}$, and $CP = 5\\text{ cm}$, as shown. Find the exact value of $OP^2$ (in $\\text{cm}^2$).',
    answer: '$40$',
    acceptedAnswers: ['40'],
    answerHint: 'Enter a whole number',
    solution:
      'By the Intersecting Chords Theorem, $PD = \\dfrac{AP \\cdot PB}{CP} = \\dfrac{3 \\cdot 15}{5} = 9\\text{ cm}$. Thus the full chord lengths are $AB = 18\\text{ cm}$ and $CD = 14\\text{ cm}$. Let $M$ and $N$ be the midpoints of $AB$ and $CD$; then $OMPN$ is a rectangle with $$PM = \\frac{AB}{2} - AP = 9 - 3 = 6\\text{ cm}, \\qquad PN = \\frac{CD}{2} - CP = 7 - 5 = 2\\text{ cm}.$$ By the Pythagorean theorem, $OP^2 = PM^2 + PN^2 = 6^2 + 2^2 = 40$ (consistent with $r^2 = 9^2 + 2^2 = 7^2 + 6^2 = 85$).',
    diagramId: 'paperD_chord_circle',
  },
  {
    id: 'D-GT-6',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In right $\\triangle ABC$ with $\\angle B = 90^\\circ$, legs measure $AB = 9\\text{ cm}$ and $BC = 12\\text{ cm}$. Two congruent circles of radius $r\\text{ cm}$ are externally tangent to each other; both are tangent to hypotenuse $AC$, one is tangent to leg $AB$, and the other is tangent to leg $BC$, as shown. When $r$ is written as $\\dfrac{m}{n}$ in lowest terms, find $m + n$.',
    answer: '$22$',
    acceptedAnswers: ['22'],
    answerHint: 'Enter a whole number',
    solution:
      'Place $B(0,\\ 0)$, $A(0,\\ 9)$, and $C(12,\\ 0)$, so hypotenuse $AC$ has equation $3x + 4y = 36$. For a circle of radius $r$ inside the triangle tangent to $AB$ ($x = 0$) and $AC$, its center is $(r,\\ y_1)$ with $\\dfrac{36 - 3r - 4y_1}{5} = r \\implies y_1 = 9 - 2r$. Similarly, the circle tangent to $BC$ ($y = 0$) and $AC$ has center $(x_2,\\ r)$ with $x_2 = 12 - 3r$. External tangency sets the distance between centers equal to $2r$: $$(12 - 4r)^2 + (9 - 3r)^2 = 4r^2 \\implies 25(3 - r)^2 = 4r^2.$$ Taking the root with $r < 3$ gives $5(3 - r) = 2r \\implies r = \\dfrac{15}{7}\\text{ cm}$, so $m + n = 15 + 7 = 22$.',
    diagramId: 'paperD_right_triangle',
  },
  {
    id: 'D-GT-7',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'A regular polygon with $12$ sides, $A_1 A_2 A_3 \\cdots A_{12}$, is inscribed in a circle of center $O$ and radius $2\\text{ cm}$. Shaded cyclic quadrilateral $A_1 A_3 A_6 A_{10}$ is drawn, as shown. When its area is expressed as $a + b\\sqrt{3}\\text{ cm}^2$ with positive integers $a$ and $b$, find $a + b$.',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a whole number',
    solution:
      'Each edge of the regular polygon with $12$ sides subtends a central angle of $\\dfrac{360^\\circ}{12} = 30^\\circ$. Thus center $O$ lies strictly inside quadrilateral $A_1 A_3 A_6 A_{10}$, dividing it into four isosceles triangles with central angles: $\\angle A_1 O A_3 = 60^\\circ$, $\\angle A_3 O A_6 = 90^\\circ$, $\\angle A_6 O A_{10} = 120^\\circ$, and $\\angle A_{10} O A_1 = 90^\\circ$. Using $\\text{Area} = \\dfrac{1}{2}R^2 \\sin\\theta$ with $R = 2$: $$[A_1 A_3 A_6 A_{10}] = 2\\left(\\sin 60^\\circ + \\sin 90^\\circ + \\sin 120^\\circ + \\sin 90^\\circ\\right) = 2\\left(\\frac{\\sqrt{3}}{2} + 1 + \\frac{\\sqrt{3}}{2} + 1\\right) = 4 + 2\\sqrt{3}\\text{ cm}^2.$$ Hence $a + b = 4 + 2 = 6$.',
    diagramId: 'paperD_dodecagon',
  },
  {
    id: 'D-GT-8',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In right $\\triangle ABC$ with $\\angle B = 90^\\circ$, legs measure $AB = 6\\text{ cm}$ and $BC = 8\\text{ cm}$. A square of side length $s\\text{ cm}$ is inscribed with one side lying along hypotenuse $AC$ and its opposite two vertices lying on legs $AB$ and $BC$, as shown. When $s$ is written as $\\dfrac{m}{n}$ in lowest terms, find $m + n$.',
    answer: '$157$',
    acceptedAnswers: ['157'],
    answerHint: 'Enter a whole number',
    solution:
      'The hypotenuse is $AC = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$, and the altitude from $B$ to $AC$ is $$h = \\frac{AB \\cdot BC}{AC} = \\frac{48}{10} = \\frac{24}{5}\\text{ cm}.$$ The upper side of the square cuts off a smaller right triangle similar to $\\triangle ABC$, with base $s$ and altitude $h - s$. By similarity: $$\\frac{s}{10} = \\frac{h - s}{h} \\implies s = \\frac{10h}{10 + h} = \\frac{48}{10 + 4.8} = \\frac{480}{148} = \\frac{120}{37}\\text{ cm}.$$ Since $\\gcd(120,\\ 37) = 1$, $m + n = 120 + 37 = 157$.',
    diagramId: 'paperD_similarity_square',
  },
  {
    id: 'D-GT-9',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'In trapezoid $ABCD$ with $AB \\parallel CD$, bases measure $AB = 6\\text{ cm}$ and $CD = 12\\text{ cm}$, and total area $[ABCD] = 90\\text{ cm}^2$. Diagonals $AC$ and $BD$ intersect at $E$, point $M$ is the midpoint of $BC$, and segment $AM$ intersects diagonal $BD$ at $F$, as shown. Compute the exact area (in $\\text{cm}^2$) of shaded quadrilateral $EFMC$.',
    answer: '$12.5\\text{ cm}^2$',
    acceptedAnswers: ['12.5', '25/2'],
    unit: 'cm²',
    answerHint: 'Enter a decimal or fraction in cm²',
    solution:
      'Because $AB : CD = 1 : 2$, similarity $\\triangle ABE \\sim \\triangle CDE$ divides the area of $ABCD$ into $[ABE] = 10$, $[CDE] = 40$, and $[ADE] = [BCE] = 20\\text{ cm}^2$. Next, place coordinates $D(0,\\ 0)$, $C(12,\\ 0)$, $A(0,\\ 10)$, $B(6,\\ 10)$, so $M = (9,\\ 5)$. Diagonal $BD$ satisfies $y = \\dfrac{5}{3}x$; line $AM$ satisfies $y = 10 - \\dfrac{5}{9}x$. Solving gives $x_F = \\dfrac{9}{2}$, so $BF : BD = \\dfrac{1}{4}$ and $BE : BD = \\dfrac{1}{3}$, hence $BF : BE = \\dfrac{3}{4}$. With $BM : BC = \\dfrac{1}{2}$: $$[BFM] = \\frac{3}{4} \\cdot \\frac{1}{2} \\cdot [BCE] = \\frac{3}{8}(20) = 7.5\\text{ cm}^2.$$ Therefore $[EFMC] = [BCE] - [BFM] = 20 - 7.5 = 12.5\\text{ cm}^2$.',
    diagramId: 'paperD_trapezoid_ratio',
  },
  {
    id: 'D-GT-10',
    paper: 'D',
    topic: 'Geometry & Trigonometry',
    difficulty: 'Challenge',
    prompt:
      'Tangents $PA$ and $PB$ are drawn from $P$ to a circle of center $O$ and radius $12\\text{ cm}$ with $\\angle APB = 60^\\circ$. An infinite sequence of circles is inscribed in the wedge toward $P$, each tangent to $PA$, $PB$, and externally tangent to the preceding circle, as shown. When the shaded area bounded by $PA$, $PB$, and minor arc $AB$ outside all circles is written as $a\\sqrt{3} - b\\pi\\text{ cm}^2$, find $a + b$.',
    answer: '$210$',
    acceptedAnswers: ['210'],
    answerHint: 'Enter a whole number',
    solution:
      'Since $\\angle APO = 30^\\circ$, we have $OP = 24\\text{ cm}$, $PA = PB = 12\\sqrt{3}\\text{ cm}$, and $\\angle AOB = 120^\\circ$. Thus the area between $PA$, $PB$, and minor arc $AB$ is $$[OAPB] - [\\text{sector } AOB] = 144\\sqrt{3} - \\frac{1}{3}\\pi(12^2) = 144\\sqrt{3} - 48\\pi.$$ For each consecutive circle pair of radii $r_k$ and $r_{k+1}$ tangent inside a $60^\\circ$ angle ($\\sin 30^\\circ = \\frac{1}{2}$), $\\dfrac{r_k - r_{k+1}}{r_k + r_{k+1}} = \\dfrac{1}{2} \\implies r_{k+1} = \\dfrac{1}{3}r_k$. So the smaller circles have radii $4,\\ \\frac{4}{3},\\ \\frac{4}{9},\\ \\ldots$, and their total area is an infinite geometric series with ratio $\\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}$: $$\\sum_{k=1}^{\\infty} \\pi r_k^2 = \\frac{\\pi(4^2)}{1 - 1/9} = \\frac{16\\pi}{8/9} = 18\\pi.$$ Subtracting gives $144\\sqrt{3} - 66\\pi\\text{ cm}^2$, so $a + b = 144 + 66 = 210$.',
    diagramId: 'paperD_circle_tangent_sector',
  },

  /* ===================== 4. COMBINATORICS & COUNTING (10 HOTS — NO PROBABILITY) ===================== */
  {
    id: 'D-CO-1',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'In how many ways can $7$ distinct beads, including one red bead and one blue bead, be partitioned into $4$ identical nonempty baskets so that the red and blue beads are not placed in the same basket?',
    answer: '$285$',
    acceptedAnswers: ['285'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Use complementary counting with Stirling numbers of the second kind. First count all partitions of $7$ distinct beads into $4$ identical nonempty baskets by group sizes $(4,\\ 1,\\ 1,\\ 1)$, $(3,\\ 2,\\ 1,\\ 1)$, and $(2,\\ 2,\\ 2,\\ 1)$: $$S(7,\\ 4) = \\frac{7!}{4!\\,3!} + \\frac{7!}{3!\\,2!\\,2!} + \\frac{7!}{2!^3\\,3!} = 35 + 210 + 105 = 350.$$ Next count forbidden partitions where red and blue share a basket by gluing them into one combined bead ($6$ objects into $4$ nonempty baskets): $$S(6,\\ 4) = \\frac{6!}{3!\\,3!} + \\frac{6!}{2!^2\\,2!\\,2!} = 20 + 45 = 65.$$ Subtracting yields $350 - 65 = 285$.',
  },
  {
    id: 'D-CO-2',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'On the $5 \\times 5$ lattice grid shown, a path moves from $A(0,\\ 0)$ to $B(5,\\ 5)$ using only unit steps Right ($R$) and Up ($U$). The path may never rise strictly above the diagonal $y = x$, and it must not pass through point $P(3,\\ 2)$. How many valid paths exist?',
    answer: '$17$',
    acceptedAnswers: ['17'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'The total number of paths from $(0,\\ 0)$ to $(5,\\ 5)$ staying on or below $y = x$ is the $5\\text{th}$ Catalan number: $$C_5 = \\frac{1}{6}\\binom{10}{5} = 42.$$ Now count forbidden paths passing through $P(3,\\ 2)$: ($1$) From $(0,\\ 0)$ to $(3,\\ 2)$ staying on or below $y = x$: by the reflection principle across $y = x + 1$, there are $\\binom{5}{2} - \\binom{5}{1} = 10 - 5 = 5$ paths. ($2$) From $(3,\\ 2)$ to $(5,\\ 5)$ staying on or below $y = x$: total paths equal $\\binom{5}{2} = 10$, and reflecting $(3,\\ 2)$ across $y = x + 1$ to $(1,\\ 4)$ gives $\\binom{5}{1} = 5$ invalid paths, leaving $10 - 5 = 5$ valid paths. Hence $5 \\times 5 = 25$ valid Dyck paths pass through $P(3,\\ 2)$, leaving $42 - 25 = 17$.',
    diagramId: 'paperD_dyck_grid_5x5',
  },
  {
    id: 'D-CO-3',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'The wheel graph shown consists of an outer cycle of five vertices and a central hub connected to all five outer vertices. Using $4$ distinct colors, in how many ways can all $6$ vertices be colored so that no two vertices joined by an edge share the same color?',
    answer: '$120$',
    acceptedAnswers: ['120'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'First choose a color for the central hub in $4$ ways. Because the hub is adjacent to every outer vertex, the remaining cycle of five vertices must be properly colored using only the remaining $3$ colors. Let $c_n$ be the number of proper colorings of a cycle of $n$ vertices using three colors. By the chromatic polynomial of a cycle: $$c_n = (3 - 1)^n + (-1)^n(3 - 1) = 2^n + 2(-1)^n.$$ For $n = 5$, $c_5 = 2^5 - 2 = 30$. Multiplying by the $4$ choices for the hub yields $4 \\times 30 = 120$.',
    diagramId: 'paperD_wheel_w6',
  },
  {
    id: 'D-CO-4',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'In how many ways can a $2 \\times 8$ rectangular board be completely tiled using identical $1 \\times 2$ dominoes (horizontal or vertical) and identical $2 \\times 2$ square tiles, such that at least one $2 \\times 2$ square tile is used?',
    answer: '$137$',
    acceptedAnswers: ['137'],
    unit: 'ways',
    answerHint: 'Enter a whole number',
    solution:
      'Let $a_n$ be the number of unrestricted tilings of a $2 \\times n$ board with $1 \\times 2$ dominoes and $2 \\times 2$ squares. Looking at the rightmost column(s): we place either $1$ vertical domino ($a_{n-1}$ ways), $2$ stacked horizontal dominoes ($a_{n-2}$ ways), or $1$ square $2 \\times 2$ tile ($a_{n-2}$ ways). Thus $a_n = a_{n-1} + 2a_{n-2}$ with $a_0 = 1,\\ a_1 = 1$, producing $$a_2 = 3,\\quad a_3 = 5,\\quad a_4 = 11,\\quad a_5 = 21,\\quad a_6 = 43,\\quad a_7 = 85,\\quad a_8 = 171.$$ Tilings using dominoes only follow the Fibonacci recurrence $f_n = f_{n-1} + f_{n-2}$ with $f_0 = 1,\\ f_1 = 1$, giving $f_8 = 34$. Subtracting leaves $171 - 34 = 137$.',
    diagramId: 'paperD_board_tiling_2x8',
  },
  {
    id: 'D-CO-5',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'How many convex quadrilaterals can be formed using $4$ vertices of a convex polygon with $10$ sides (as illustrated) such that no side of the quadrilateral is a side of the polygon?',
    answer: '$25$',
    acceptedAnswers: ['25'],
    unit: 'quadrilaterals',
    answerHint: 'Enter a whole number',
    solution:
      'We must select $4$ vertices around a cycle of $10$ vertices so that no two selected vertices are adjacent. Label the vertices $1,\\ 2,\\ \\ldots,\\ 10$ and split by whether vertex $1$ is chosen: ($1$) Vertex $1$ is chosen: then vertices $2$ and $10$ are forbidden, so we choose $3$ nonadjacent vertices from the linear row $\\{3,\\ 4,\\ \\ldots,\\ 9\\}$ ($7$ vertices), in $\\binom{7 - 2}{3} = \\binom{5}{3} = 10$ ways. ($2$) Vertex $1$ is not chosen: we choose $4$ nonadjacent vertices from the linear row $\\{2,\\ 3,\\ \\ldots,\\ 10\\}$ ($9$ vertices), in $\\binom{9 - 3}{4} = \\binom{6}{4} = 15$ ways. Total: $10 + 15 = 25$.',
    diagramId: 'paperD_decagon_quad',
  },
  {
    id: 'D-CO-6',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'A binary string consists exclusively of the digits $0$ and $1$. How many binary strings of length $10$ contain neither the substring $11$ nor the substring $000$?',
    answer: '$28$',
    acceptedAnswers: ['28'],
    unit: 'strings',
    answerHint: 'Enter a whole number',
    solution:
      'Classify valid strings of length $n$ by their ending suffix: let $x_n$ end in $1$, $y_n$ end in $10$ (or simply $0$ when $n = 1$), and $z_n$ end in $00$. Appending a legal digit gives the transitions: $$x_{n+1} = y_n + z_n, \\qquad y_{n+1} = x_n, \\qquad z_{n+1} = y_n.$$ Letting $T_n = x_n + y_n + z_n$, starting from $n = 1$ ($x_1 = 1,\\ y_1 = 1,\\ z_1 = 0 \\implies T_1 = 2$): $$T_2 = 3,\\quad T_3 = 4,\\quad T_4 = 5,\\quad T_5 = 7,\\quad T_6 = 9,\\quad T_7 = 12,\\quad T_8 = 16,\\quad T_9 = 21,\\quad T_{10} = 28$$ (following the Padovan recurrence $T_n = T_{n-2} + T_{n-3}$ for $n \\ge 4$).',
  },
  {
    id: 'D-CO-7',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'In a round robin tournament of $7$ players, every pair of players meets exactly once with no draws. A three cycle is an unordered triple of players $\\{X,\\ Y,\\ Z\\}$ such that $X$ defeats $Y$, $Y$ defeats $Z$, and $Z$ defeats $X$. What is the maximum possible number of three cycles in the tournament?',
    answer: '$14$',
    acceptedAnswers: ['14'],
    unit: 'cycles',
    answerHint: 'Enter a whole number',
    solution:
      'Every unordered triple of players is either a three cycle or a transitive triple (in which one unique player defeats both of the others). Let player $i$ win $w_i$ matches; then player $i$ heads exactly $\\binom{w_i}{2}$ transitive triples, so $$\\#(\\text{three cycles}) = \\binom{7}{3} - \\sum_{i=1}^{7} \\binom{w_i}{2} = 35 - \\sum_{i=1}^{7} \\binom{w_i}{2}.$$ Since $\\sum_{i=1}^{7} w_i = \\binom{7}{2} = 21$ and $\\binom{w}{2}$ is convex, the sum is minimized when all $w_i$ are equal: $w_i = 3$ for every $i$. This is achieved by placing the $7$ players on a circle where each defeats the next $3$ clockwise. Thus the maximum is $35 - 7\\binom{3}{2} = 35 - 21 = 14$.',
  },
  {
    id: 'D-CO-8',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'How many $3 \\times 3$ grids filled with nonnegative integers satisfy that the sum of the $3$ entries in every row equals $2$, and the sum of the $3$ entries in every column equals $2$?',
    answer: '$21$',
    acceptedAnswers: ['21'],
    unit: 'grids',
    answerHint: 'Enter a whole number',
    solution:
      'Partition all valid grids by the number of entries equal to $2$: ($1$) Three $2$’s: one $2$ must appear in each row and each column (with all other entries $0$), giving $3! = 6$ grids. ($2$) Exactly two $2$’s: impossible, because the remaining row and column would still need a sum of $2$ in their single intersection cell, forcing a third $2$. ($3$) Exactly one $2$: choose its cell in $9$ ways; its row and column are otherwise $0$, forcing all four cells in the remaining $2 \\times 2$ subgrid to equal $1$ ($1$ way), giving $9$ grids. ($4$) Zero $2$’s: every entry is $0$ or $1$, so each row and column contains exactly one $0$, giving $3! = 6$ grids. Total: $6 + 0 + 9 + 6 = 21$.',
  },
  {
    id: 'D-CO-9',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'Six identical beads are arranged in a circle to form a rotating ring, and each bead is painted red, blue, or green. Two rings are considered identical if one can be obtained from the other by rotation (reflections are treated as distinct). How many distinct rings use all three colors at least once?',
    answer: '$91$',
    acceptedAnswers: ['91'],
    unit: 'rings',
    answerHint: 'Enter a whole number',
    solution:
      'Count using Burnside’s Lemma under the $6$ rotations of a circle of six beads (shifts of $0,\\ 1,\\ 2,\\ 3,\\ 4,\\ 5$ positions), whose cycle counts are $6,\\ 1,\\ 2,\\ 3,\\ 2,\\ 1$ respectively. For $c$ available colors, a rotation with $m$ cycles fixes $c^m$ colorings, so the total number of distinct rings using at most $c$ colors is $$R_c = \\frac{c^6 + 2c^1 + 2c^2 + c^3}{6}.$$ Evaluating for $c = 3,\\ 2,\\ 1$ yields: $$R_3 = \\frac{729 + 6 + 18 + 27}{6} = \\frac{780}{6} = 130, \\qquad R_2 = \\frac{64 + 4 + 8 + 8}{6} = \\frac{84}{6} = 14, \\qquad R_1 = 1.$$ By Inclusion–Exclusion, the number of distinct rings using all three colors at least once is $$R_3 - \\binom{3}{1}R_2 + \\binom{3}{2}R_1 = 130 - 3(14) + 3(1) = 91.$$',
  },
  {
    id: 'D-CO-10',
    paper: 'D',
    topic: 'Combinatorics & Counting',
    difficulty: 'Challenge',
    prompt:
      'Six distinct straight lines and two distinct circles are drawn in a plane in general position (no two lines are parallel, no three curves meet at a single point, every line cuts each circle in $2$ points, and the two circles intersect in $2$ points). What is the maximum total number of regions (bounded and unbounded) into which the plane is divided?',
    answer: '$48$',
    acceptedAnswers: ['48'],
    unit: 'regions',
    answerHint: 'Enter a whole number',
    solution:
      'Add the curves one at a time, counting how many new regions each curve creates: ($1$) Start with $1$ whole plane region. ($2$) Add the $6$ lines one by one: the $k\\text{th}$ line meets the previous $(k - 1)$ lines in $(k - 1)$ distinct points, splitting into $k$ segments/rays and creating $k$ new regions. This adds $1 + 2 + 3 + 4 + 5 + 6 = 21$ regions, for a total of $22$. ($3$) Add Circle $1$: it meets all $6$ lines in $2 \\times 6 = 12$ distinct points, splitting into $12$ arcs and adding $12$ new regions (total $34$). ($4$) Add Circle $2$: it meets all $6$ lines in $12$ points plus Circle $1$ in $2$ points ($14$ points total), splitting into $14$ arcs and adding $14$ new regions. Grand total: $22 + 12 + 14 = 48$ (verified by Euler’s formula: $V = 42,\\ E = 88,\\ F = 2 - V + E = 48$).',
  },
];
