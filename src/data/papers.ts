import type { PaperCode, PaperMeta } from '../types';

export const PAPER_LIST: PaperMeta[] = [
  {
    code: 'A',
    title: 'Paper A',
    grades: 'G.1–2',
    questionCount: 40,
    description:
      'Foundational Olympiad problem solving built purely on arithmetic and visual logic—covering digit puzzles, multiples and remainders, composite shapes, 3D cube solids, and step-by-step grid counting.',
    topics: [
      {
        name: 'Arithmetic',
        focusAdvice:
          'Practice pairing friendly numbers, checking place values column by column in digit puzzles, and spotting growth rules in number sequences.',
      },
      {
        name: 'Number Theory',
        focusAdvice:
          'Practice listing multiples and factor pairs systematically, checking remainders by equal grouping, using middle-number shortcuts for consecutive sums, and respecting place-value and even/odd digit constraints.',
      },
      {
        name: 'Geometry',
        focusAdvice:
          'Keep area (inside space) and perimeter (outside boundary) clearly separated, and practice pushing corner cut-out edges outward on L-shapes.',
      },
      {
        name: 'Combinatorics',
        focusAdvice:
          'List all possibilities systematically from smallest to largest (or largest coin down) so every arrangement or pairing is counted once with none missed.',
      },
    ],
  },
  {
    code: 'B',
    title: 'Paper B',
    grades: 'G.3–4',
    questionCount: 40,
    description:
      'Lower-primary reasoning without formal algebra, featuring telescoping sums, speed and rate puzzles, divisibility and remainders, angle chasing, missing-cube solids, Venn diagrams, and constrained paths.',
    topics: [
      {
        name: 'Arithmetic',
        focusAdvice:
          'Practice place-value digit tracking, cancelling telescoping fraction pairs, following custom operation rules step by step, and using total distance ÷ total time for average speed.',
      },
      {
        name: 'Number Theory',
        focusAdvice:
          'Apply odd/even sum invariants, drill divisibility rules (4, 6, 9, 11, 12), and track repeating remainder cycles carefully.',
      },
      {
        name: 'Geometry',
        focusAdvice:
          'Draw helper parallel lines for angle chasing, separate exterior and interior angles, shift recessed edges outward for perimeter, and subtract overlaps on 4×4×4 missing-cube solids.',
      },
      {
        name: 'Combinatorics',
        focusAdvice:
          'Use corner-addition tables around blocked grid vertices, subtract shared overlaps once in 2- and 3-circle Venn diagrams, and split counting problems cleanly into non-overlapping cases.',
      },
    ],
  },
  {
    code: 'C',
    title: 'Paper C',
    grades: 'G.5–6',
    questionCount: 40,
    description:
      'Upper-primary competition diagnostics spanning divisibility and repeating decimals, ratio and rate modeling, recursive patterns, Pigeonhole logic, circle and area-ratio geometry, and casework combinatorics.',
    topics: [
      {
        name: 'Number Theory & Arithmetic',
        focusAdvice:
          'Review divisibility rules (9, 11, 99) on large patterned integers, prime-factor divisor counts, last-two-digit cycles, repeating decimal conversions, and unit-fraction decompositions.',
      },
      {
        name: 'Word Problems & Applied Math',
        focusAdvice:
          'Identify invariant totals in ratio shifts, multiply sequential percentage factors, separate head-start gaps in relative-motion problems, and solve growing-queue rate systems via net outflow.',
      },
      {
        name: 'Patterns, Algebra & Logic',
        focusAdvice:
          'Identify repeating ones-digit periods in recurrences, invert custom binary operations, use magic-sum constants, test formal statement truth tables, and apply the Pigeonhole Principle and algebraic identities.',
      },
      {
        name: 'Geometry',
        focusAdvice:
          'Chase angles in isosceles chains, combine or subtract semicircles and quarter-circles using π = 22/7, and apply equal-height and diagonal-product area ratios in triangles and quadrilaterals.',
      },
      {
        name: 'Combinatorics',
        focusAdvice:
          'Split restricted counting into disjoint cases, subtract collinear triples in point-array triangle counts, apply Stars and Bars, and use 3-set Inclusion–Exclusion.',
      },
    ],
  },
  {
    code: 'D',
    title: 'Paper D',
    grades: 'G.7–8',
    questionCount: 40,
    description:
      'Junior-division synthesis problems combining algebraic factorizations, inequalities, modular number theory, circle and trigonometric geometry, 3D shortest paths, and recurrence-based counting.',
    topics: [
      {
        name: 'Algebra & Inequalities',
        focusAdvice:
          'Master the Remainder Theorem, difference-of-squares telescoping products, logarithmic AM–GM bounds, radical domain squeezes, factorial ratio tests, Vieta’s formulas with root-location constraints, coupled reciprocal systems, and floor equations.',
      },
      {
        name: 'Number Theory',
        focusAdvice:
          'Drill modular exponentiation, composite moduli (11, 13, 143), digit-sum and square constraints, divisor count/sum formulas, Sophie Germain factoring, GCD–LCM coprime pairs, SFFT Diophantine equations, base conversions, and Legendre’s formula.',
      },
      {
        name: 'Geometry & Trigonometry',
        focusAdvice:
          'Apply double-angle identities in right triangles, coordinate/shoelace methods on polygon composites, unfolding nets for 3D shortest surface paths, the Incenter–Excenter Lemma, triangle similarity, trapezoid area ratios, and tangent-sector geometry.',
      },
      {
        name: 'Combinatorics & Counting',
        focusAdvice:
          'Practice Stirling set partitions, constrained Catalan lattice paths, wheel-graph vertex coloring, domino/square tiling recurrences, non-adjacent polygon selections, state-machine string counting, tournament extremal bounds, balanced matrices, rotational ring counting, and planar region counting.',
      },
    ],
  },
  {
    code: 'E',
    title: 'Paper E',
    grades: 'G.9–10',
    questionCount: 40,
    description:
      'High-rigor secondary Olympiad diagnostics featuring Cauchy–Schwarz and AM–GM inequalities, Sophie Germain and quartic factorizations, floor-function sums and equations, logarithms, and Euclidean geometry.',
    topics: [
      {
        name: 'Algebra, Surds & Expressions',
        focusAdvice:
          'Practice Titu’s Lemma and asymmetric AM–GM inequalities, conjugate-surd floor bounds, n⁴ + n² + 1 quartic telescoping, floor-function equations, and cubic polynomial factorizations.',
      },
      {
        name: 'Logarithms & Exponents',
        focusAdvice:
          'Drill cyclic change-of-base AM–GM inequalities, floor-logarithm sums, divisor-paired reciprocal logs, AM–GM domain bounds on 2ˣ + 2⁻ˣ, and self-exponential equations.',
      },
      {
        name: 'Number Theory & Arithmetic',
        focusAdvice:
          'Strengthen Sophie Germain factorizations, Legendre’s floor formula, floor-root sums, non-monic SFFT Diophantine equations, composite-modulus CRT, and base-10 digit equations.',
      },
      {
        name: 'Geometry & Trigonometry',
        focusAdvice:
          'Combine Alternate Segment angle chasing, Pitot’s tangential trapezium theorem, fold-crease similarity, intersecting-circle common chords, and trigonometric Cauchy–Schwarz minimization.',
      },
      {
        name: 'Combinatorics & Logic',
        focusAdvice:
          'Apply surjection Inclusion–Exclusion, spacing constraints with repeated letters, sequential probability, double-counting extremal bounds, mod-chain Pigeonhole arguments, and bounded Stars and Bars.',
      },
    ],
  },
  {
    code: 'F',
    title: 'Paper F',
    grades: 'G.11–12',
    questionCount: 40,
    description:
      'Senior Olympiad synthesis featuring floor and fractional-part equations, triangle-side inequalities, divisor and repunit number theory, 3D pyramid and Ptolemy circle geometry, Eulerian path counting, and backward-induction game logic.',
    topics: [
      {
        name: 'Algebra & Functional/Piecewise Equations',
        focusAdvice:
          'Practice floor/fractional-part decompositions, nested absolute value inequalities, cyclic and cubic functional equations, Ravi-substitution triangle inequalities, Cauchy–Schwarz bounds, and Newton–Vieta root shifts.',
      },
      {
        name: 'Number Theory',
        focusAdvice:
          'Master divisor-count ratios τ(n), skipped factorial trailing-zero counts and superfactorial v₅ sums, Eisenstein/SFFT Diophantine equations, Euler/CRT power towers, and repunit digit sums and multiplicative orders.',
      },
      {
        name: 'Geometry & Trigonometry',
        focusAdvice:
          'Combine 3D spatial Pythagoras and circumradius altitudes in pyramids with Ptolemy’s theorem, orthodiagonal cyclic circles, secant Power of a Point, tangent-circle packing, Stewart’s angle-bisector theorem, and trigonometric polynomial identities.',
      },
      {
        name: 'Combinatorics, Graph/Path Counting & Game Logic',
        focusAdvice:
          'Drill circle-chord intersection counting, circular gap symmetry, transfer-matrix grid independent sets, capped Stars and Bars with slack, Eulerian trail and cube simple-path enumeration, and backward-induction voting and threshold games.',
      },
    ],
  },
];

export const PAPER_MAP: Record<PaperCode, PaperMeta> = PAPER_LIST.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<PaperCode, PaperMeta>
);

export function getTopicAdvice(paper: PaperCode, topicName: string): string {
  const paperMeta = PAPER_MAP[paper];
  const match = paperMeta.topics.find((t) => t.name === topicName);
  return (
    match?.focusAdvice ??
    'Review the worked solutions for missed questions and solve three similar practice items before camp.'
  );
}
