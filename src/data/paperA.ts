import type { Question } from '../types';

/**
 * Paper A (Grades 1–2) — 40 Competition-Level Open-Ended Questions (Pure Numbers, No Algebra/Variables)
 * 10 questions for each diagnostic field:
 *   1. Arithmetic (Digit Puzzles, Operations, and Sequences)
 *   2. Number Theory (Parity & Invariants)
 *   3. Geometry (Area, Perimeter, and 3D Unit Cubes)
 *   4. Combinatorics (Counting & Lattice Paths)
 */
export const PAPER_A_QUESTIONS: Question[] = [
  /* ===================== 1. ARITHMETIC (10) ===================== */
  {
    id: 'A-AR-1',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Foundation',
    prompt:
      'Compute $$(1 + 3 + 5 + \\cdots + 39) - (2 + 4 + 6 + \\cdots + 38).$$',
    answer: '$20$',
    acceptedAnswers: ['20'],
    answerHint: 'Enter a whole number',
    solution:
      'Group into pairs: $$1 + (3 - 2) + (5 - 4) + \\cdots + (39 - 38) = 1 + 19 \\times 1 = 20.$$',
  },
  {
    id: 'A-AR-2',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Foundation',
    prompt:
      'Evaluate $$100 - 99 + 98 - 97 + \\cdots + 4 - 3 + 2 - 1.$$',
    answer: '$50$',
    acceptedAnswers: ['50'],
    answerHint: 'Enter a whole number',
    solution:
      'Group into $50$ consecutive pairs: $$(100 - 99) + (98 - 97) + \\cdots + (2 - 1).$$ Each pair equals $1$, so $$50 \\times 1 = 50.$$',
  },
  {
    id: 'A-AR-3',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt: 'Compute $98 + 998 + 9998 + 6$.',
    answer: '$11100$',
    acceptedAnswers: ['11100'],
    answerHint: 'Enter a whole number',
    solution:
      'Split $6 = 2 + 2 + 2$: $$(98 + 2) + (998 + 2) + (9998 + 2) = 100 + 1000 + 10000 = 11100.$$',
  },
  {
    id: 'A-AR-4',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Each term is $1$ more than double the previous term. Find the missing $6\\text{th}$ term: $$2,\\ 5,\\ 11,\\ 23,\\ 47,\\ \\underline{\\hspace{1.2em}}$$',
    answer: '$95$',
    acceptedAnswers: ['95'],
    answerHint: 'Enter a whole number',
    solution:
      'Double $47$ and add $1$: $$2 \\times 47 + 1 = 94 + 1 = 95.$$',
  },
  {
    id: 'A-AR-5',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'Find the $10\\text{th}$ term of the interleaved sequence $$1,\\ 20,\\ 4,\\ 18,\\ 7,\\ 16,\\ 10,\\ 14,\\ \\dots$$',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a whole number',
    solution:
      'Look at the even positions ($2\\text{nd},\\ 4\\text{th},\\ 6\\text{th},\\ 8\\text{th},\\ 10\\text{th}$). Each one decreases by $2$: $$20,\\ 18,\\ 16,\\ 14,\\ 12.$$ So the $10\\text{th}$ term is $12$.',
  },
  {
    id: 'A-AR-6',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Intermediate',
    prompt:
      'A two digit whole number is added to itself, and then its ones digit is added one more time, giving a total of $75$. Find the sum of the tens digit and the ones digit of that two digit number.',
    answer: '$8$',
    acceptedAnswers: ['8'],
    answerHint: 'Enter a whole number',
    solution:
      'Adding the ones digit $3$ times must end in $5$. Testing $0$ to $9$, only $5 + 5 + 5 = 15$ ends in $5$, so the ones digit is $5$ (with carry $1$ to the tens place). In the tens place, two equal digits plus the carry $1$ must equal $7$, so each tens digit is $3$. Check: $35 + 35 + 5 = 75$. The digit sum is $3 + 5 = 8$.',
  },
  {
    id: 'A-AR-7',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Two different two digit numbers each have two identical digits (from $11,\\ 22,\\ 33,\\ \\dots,\\ 99$). Their sum is a three digit number whose hundreds digit and ones digit are identical, and whose tens digit equals the repeated digit of the smaller two digit number. Find that three digit sum.',
    answer: '$121$',
    acceptedAnswers: ['121'],
    answerHint: 'Enter a three digit whole number',
    solution:
      'The largest possible sum of two different repeated digit numbers is $99 + 88 = 187$, so the hundreds digit must be $1$ (and therefore the ones digit is also $1$). Adding the two nonzero ones digits must end in $1$, so their sum is $11$ (carrying $1$ to the tens place). Then the tens column gives $11 + 1 = 12$, so the tens digit of the sum is $2$ and the three digit sum is $121$. Check: the smaller number is $22$ and the larger is $99$, with $99 + 22 = 121$.',
  },
  {
    id: 'A-AR-8',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'A two digit whole number minus the number formed by reversing its two digits equals $54$. Find the largest possible value of the original two digit number.',
    answer: '$93$',
    acceptedAnswers: ['93'],
    answerHint: 'Enter a two digit whole number',
    solution:
      'Start with the largest possible tens digit, $9$, and test decreasing ones digits: $99 - 99 = 0$, $98 - 89 = 9$, $97 - 79 = 18$, $96 - 69 = 27$, $95 - 59 = 36$, $94 - 49 = 45$, $93 - 39 = 54$. Since no larger two digit number works, the largest possible value is $93$.',
  },
  {
    id: 'A-AR-9',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Three whole numbers are added in pairs, giving the three sums $13$, $15$, and $18$. Find the sum of all three numbers.',
    answer: '$23$',
    acceptedAnswers: ['23'],
    answerHint: 'Enter a whole number',
    solution:
      'Each of the three numbers appears in exactly $2$ of the $3$ pairs. Adding all three pair sums counts the total twice: $$13 + 15 + 18 = 46.$$ Dividing by $2$ gives $$46 \\div 2 = 23.$$ (The three numbers are $5,\\ 8,$ and $10$.)',
  },
  {
    id: 'A-AR-10',
    paper: 'A',
    topic: 'Arithmetic',
    difficulty: 'Challenge',
    prompt:
      'Starting from the $3\\text{rd}$ term, each term in the sequence below equals the sum of the two previous terms: $$1,\\ 3,\\ 4,\\ 7,\\ 11,\\ 18,\\ \\dots$$ Find the $8\\text{th}$ term.',
    answer: '$47$',
    acceptedAnswers: ['47'],
    answerHint: 'Enter a whole number',
    solution:
      'Continue adding the last two terms: the $7\\text{th}$ term is $11 + 18 = 29$, and the $8\\text{th}$ term is $$18 + 29 = 47.$$',
  },

  /* ===================== 2. NUMBER THEORY (10) ===================== */
  {
    id: 'A-NT-1',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Foundation',
    prompt:
      'Five consecutive whole numbers add up to $85$. What is the largest of these five numbers?',
    answer: '$19$',
    acceptedAnswers: ['19'],
    answerHint: 'Enter a whole number',
    solution:
      'When five consecutive whole numbers are added, the middle ($3\\text{rd}$) number equals the total divided by $5$: $$85 \\div 5 = 17.$$ The five numbers are $15,\\ 16,\\ 17,\\ 18,\\ 19$, so the largest is $19$.',
  },
  {
    id: 'A-NT-2',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Foundation',
    prompt:
      'A storybook has pages numbered from $1$ to $60$. How many times is the digit $5$ printed across all the page numbers?',
    answer: '$16$',
    acceptedAnswers: ['16'],
    answerHint: 'Enter a whole number',
    solution:
      'Count the digit $5$ separately in the ones place and tens place. In the ones place: $5,\\ 15,\\ 25,\\ 35,\\ 45,\\ 55$ ($6$ times). In the tens place: $50,\\ 51,\\ 52,\\ 53,\\ 54,\\ 55,\\ 56,\\ 57,\\ 58,\\ 59$ ($10$ times). Note that page $55$ uses the digit $5$ twice. Total $= 6 + 10 = 16$.',
  },
  {
    id: 'A-NT-3',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'How many whole numbers from $1$ to $60$ are divisible by $4$ but not divisible by $6$?',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Enter a whole number',
    solution:
      'Skip-count by $4$ up to $60$: there are $60 \\div 4 = 15$ multiples of $4$. A number divisible by both $4$ and $6$ must be a multiple of $12$: $12,\\ 24,\\ 36,\\ 48,\\ 60$ ($5$ numbers). Subtracting those leaves $$15 - 5 = 10.$$',
  },
  {
    id: 'A-NT-4',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'A jar holds fewer than $40$ marbles. When the marbles are grouped into piles of $4$, there are $3$ marbles left over. When they are grouped into piles of $5$, there are $2$ marbles left over. What is the largest possible number of marbles in the jar?',
    answer: '$27$',
    acceptedAnswers: ['27'],
    unit: 'marbles',
    answerHint: 'Enter a whole number',
    solution:
      'List all numbers less than $40$ that leave a remainder of $2$ when divided by $5$: $$2,\\ 7,\\ 12,\\ 17,\\ 22,\\ 27,\\ 32,\\ 37.$$ Now check which ones leave a remainder of $3$ when divided by $4$: only $7$ ($4 \\times 1 + 3$) and $27$ ($4 \\times 6 + 3$). The largest possible number of marbles is $27$.',
  },
  {
    id: 'A-NT-5',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'Find the smallest three digit whole number that is divisible by $5$, has three different digits, and has its digits add up to $14$.',
    answer: '$185$',
    acceptedAnswers: ['185'],
    answerHint: 'Enter a three digit whole number',
    solution:
      'A number divisible by $5$ must end in $0$ or $5$. To make the number as small as possible, try hundreds digit $1$. If the ones digit is $0$, the tens digit would need to be $14 - 1 - 0 = 13$, which is impossible. If the ones digit is $5$, the tens digit is $14 - 1 - 5 = 8$, giving $185$. Check: $1,\\ 8,\\ 5$ are all different, $1 + 8 + 5 = 14$, and $185$ is divisible by $5$.',
  },
  {
    id: 'A-NT-6',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Intermediate',
    prompt:
      'A teacher wants to share $36$ stickers equally among a group of students. There are at least $2$ students, and each student must receive at least $3$ stickers. How many different group sizes are possible?',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a whole number',
    solution:
      'Find all ways to divide $36$ equally (factors of $36$): $1,\\ 2,\\ 3,\\ 4,\\ 6,\\ 9,\\ 12,\\ 18,\\ 36$. Exclude $1$ (fewer than $2$ students) and exclude $18$ and $36$ (which give only $2$ and $1$ sticker per student). The valid group sizes are $$2,\\ 3,\\ 4,\\ 6,\\ 9,\\ 12$$ — a total of $6$ possible group sizes.',
  },
  {
    id: 'A-NT-7',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'At a park fountain, Jet A sprays every $4$ minutes and Jet B sprays every $6$ minutes. Both jets spray together at $9{:}00\\text{ AM}$. Including $9{:}00\\text{ AM}$ and $11{:}00\\text{ AM}$, how many times do both jets spray together from $9{:}00\\text{ AM}$ to $11{:}00\\text{ AM}$?',
    answer: '$11$',
    acceptedAnswers: ['11'],
    unit: 'times',
    answerHint: 'Enter a whole number',
    solution:
      'List the spray times after $9{:}00\\text{ AM}$: Jet A sprays at $4,\\ 8,\\ 12,\\ \\dots$ minutes and Jet B at $6,\\ 12,\\ 18,\\ \\dots$ minutes, so they spray together every $12$ minutes. From $9{:}00\\text{ AM}$ to $11{:}00\\text{ AM}$ is $2\\text{ hours} = 120\\text{ minutes}$, which gives $120 \\div 12 = 10$ intervals of $12$ minutes. Including the starting spray at $9{:}00\\text{ AM}$, they spray together $$10 + 1 = 11\\text{ times}.$$',
  },
  {
    id: 'A-NT-8',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Two whole numbers multiply to $72$. When you subtract the smaller number from the larger number, you get $6$. What is the sum of the two numbers?',
    answer: '$18$',
    acceptedAnswers: ['18'],
    answerHint: 'Enter a whole number',
    solution:
      'List all whole number factor pairs of $72$ and check their difference: $1 \\times 72$ (difference $71$), $2 \\times 36$ (difference $34$), $3 \\times 24$ (difference $21$), $4 \\times 18$ (difference $14$), $6 \\times 12$ (difference $6$), and $8 \\times 9$ (difference $1$). The two numbers are $6$ and $12$, so their sum is $$6 + 12 = 18.$$',
  },
  {
    id: 'A-NT-9',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'When a whole number is divided by $7$, the quotient is $8$ and there is a nonzero remainder. What is the sum of the largest possible value and the smallest possible value of that whole number?',
    answer: '$119$',
    acceptedAnswers: ['119'],
    answerHint: 'Enter a whole number',
    solution:
      'When dividing by $7$, a nonzero remainder must be $1,\\ 2,\\ 3,\\ 4,\\ 5,$ or $6$. Because $7 \\times 8 = 56$, the smallest possible number is $56 + 1 = 57$ and the largest possible number is $56 + 6 = 62$. Their sum is $$57 + 62 = 119.$$',
  },
  {
    id: 'A-NT-10',
    paper: 'A',
    topic: 'Number Theory',
    difficulty: 'Challenge',
    prompt:
      'Using each of the six digits $1,\\ 2,\\ 3,\\ 4,\\ 5,\\ 6$ exactly once, form two three digit whole numbers so that both numbers are even. What is the largest possible sum of the two numbers?',
    answer: '$1146$',
    acceptedAnswers: ['1146'],
    answerHint: 'Enter a whole number',
    solution:
      'To maximize the sum, put the two largest digits ($6$ and $5$) in the hundreds places. This is allowed because two even digits ($4$ and $2$) still remain for the two ones places so that both numbers stay even. The remaining digits ($3$ and $1$) go in the tens places. For example, $$634 + 512 = 1146.$$',
  },

  /* ===================== 3. GEOMETRY: AREA, PERIMETER & 3D CUBES (10) ===================== */
  {
    id: 'A-GE-1',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Foundation',
    prompt:
      'A rectangle measuring $12\\text{ cm} \\times 5\\text{ cm}$ is cut straight across, parallel to its shorter side, into two identical rectangles. Find the perimeter of one smaller rectangle.',
    answer: '$22\\text{ cm}$',
    acceptedAnswers: ['22'],
    unit: 'cm',
    answerHint: 'Enter the perimeter in cm',
    solution:
      'Each half measures $6\\text{ cm} \\times 5\\text{ cm}$. Its perimeter is $$6 + 5 + 6 + 5 = 22\\text{ cm}.$$',
    diagramId: 'paperA_bisect_rect',
  },
  {
    id: 'A-GE-2',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'Three identical squares are aligned edge to edge in a single row to form a rectangle of perimeter $32\\text{ cm}$. Find the area of the rectangle.',
    answer: '$48\\text{ cm}^2$',
    acceptedAnswers: ['48'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'The outer boundary consists of $3 + 1 + 3 + 1 = 8$ equal square sides. Each square side is $32 \\div 8 = 4\\text{ cm}$. Each square has area $4 \\times 4 = 16\\text{ cm}^2$, so the rectangle has area $$3 \\times 16 = 48\\text{ cm}^2.$$',
    diagramId: 'paperA_three_squares_row',
  },
  {
    id: 'A-GE-3',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'A square of perimeter $36\\text{ cm}$ is partitioned into a $3 \\times 3$ array of $9$ identical smaller squares. Compute the area of one smaller square.',
    answer: '$9\\text{ cm}^2$',
    acceptedAnswers: ['9'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'The outer side length is $36 \\div 4 = 9\\text{ cm}$. Each smaller square has side length $9 \\div 3 = 3\\text{ cm}$ and area $3 \\times 3 = 9\\text{ cm}^2$.',
    diagramId: 'paperA_square_3x3',
  },
  {
    id: 'A-GE-4',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'A rectangle has its length equal to twice its width and a perimeter of $36\\text{ m}$. Find its area.',
    answer: '$72\\text{ m}^2$',
    acceptedAnswers: ['72'],
    unit: 'm²',
    answerHint: 'Enter the area in m²',
    solution:
      'Because the length equals $2$ widths, the perimeter equals $2 + 1 + 2 + 1 = 6$ widths. So the width is $36 \\div 6 = 6\\text{ m}$ and the length is $2 \\times 6 = 12\\text{ m}$. Therefore the area is $$12 \\times 6 = 72\\text{ m}^2.$$',
    diagramId: 'paperA_rect_2to1',
  },
  {
    id: 'A-GE-5',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Intermediate',
    prompt:
      'A rectangle has positive whole number side lengths and an area of $24\\text{ cm}^2$. Determine its maximum possible perimeter.',
    answer: '$50\\text{ cm}$',
    acceptedAnswers: ['50'],
    unit: 'cm',
    answerHint: 'Enter the perimeter in cm',
    solution:
      'Check all whole number side pairs multiplying to $24$: $1 \\times 24$ gives perimeter $50\\text{ cm}$; $2 \\times 12$ gives $28\\text{ cm}$; $3 \\times 8$ gives $22\\text{ cm}$; $4 \\times 6$ gives $20\\text{ cm}$. The maximum perimeter is $50\\text{ cm}$.',
    diagramId: 'paperA_area_24_rect',
  },
  {
    id: 'A-GE-6',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A square of perimeter $40\\text{ cm}$ is subdivided into $5$ identical rectangles by $4$ parallel cuts. Compute the perimeter of one such rectangle.',
    answer: '$24\\text{ cm}$',
    acceptedAnswers: ['24'],
    unit: 'cm',
    answerHint: 'Enter the perimeter in cm',
    solution:
      'The square has side length $40 \\div 4 = 10\\text{ cm}$. Each strip measures $10\\text{ cm} \\times 2\\text{ cm}$ (since $10 \\div 5 = 2$), so its perimeter is $$10 + 2 + 10 + 2 = 24\\text{ cm}.$$',
    diagramId: 'paperA_square_5strips',
  },
  {
    id: 'A-GE-7',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'Two squares of side lengths $8\\text{ cm}$ and $5\\text{ cm}$ overlap in a $2\\text{ cm} \\times 2\\text{ cm}$ square region. Find the total area covered by the two squares.',
    answer: '$85\\text{ cm}^2$',
    acceptedAnswers: ['85'],
    unit: 'cm²',
    answerHint: 'Enter the area in cm²',
    solution:
      'Add both square areas and subtract the overlapping square counted twice: $$8 \\times 8 + 5 \\times 5 - 2 \\times 2 = 64 + 25 - 4 = 85\\text{ cm}^2.$$',
    diagramId: 'paperA_overlap_squares',
  },
  {
    id: 'A-GE-8',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A rectangular cutout of width $2\\text{ cm}$ and depth $3\\text{ cm}$ is removed from the top edge of a $10\\text{ cm} \\times 6\\text{ cm}$ rectangle, as shown. Compute the perimeter of the resulting shape.',
    answer: '$38\\text{ cm}$',
    acceptedAnswers: ['38'],
    unit: 'cm',
    answerHint: 'Enter the perimeter in cm',
    solution:
      'The horizontal bottom edge of the notch replaces the removed $2\\text{ cm}$ top segment, while two vertical edges of length $3\\text{ cm}$ are added: $$2 \\times (10 + 6) + 2 \\times 3 = 32 + 6 = 38\\text{ cm}.$$',
    diagramId: 'paperA_u_notch',
  },
  {
    id: 'A-GE-9',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A solid $3 \\times 3 \\times 3$ cube is assembled from unit cubes. A $2 \\times 2 \\times 1$ section is removed from its top front right corner, and $1$ additional unit cube is removed directly beneath the frontmost corner cube of that cutout, as shown. How many unit cubes remain?',
    answer: '$22$',
    acceptedAnswers: ['22'],
    unit: 'cubes',
    answerHint: 'Enter a whole number',
    solution:
      'A full $3 \\times 3 \\times 3$ cube contains $3 \\times 3 \\times 3 = 27$ unit cubes. Removing $2 \\times 2 \\times 1 = 4$ cubes from the top layer and $1$ cube from the middle layer leaves $$27 - 4 - 1 = 22\\text{ unit cubes}.$$',
    diagramId: 'paperA_cube_missing_corner',
  },
  {
    id: 'A-GE-10',
    paper: 'A',
    topic: 'Geometry',
    difficulty: 'Challenge',
    prompt:
      'A solid $3 \\times 3 \\times 3$ cube is pierced by three perpendicular $1 \\times 1$ straight tunnels passing through the center of each pair of opposite faces, as shown. How many unit cubes remain?',
    answer: '$20$',
    acceptedAnswers: ['20'],
    unit: 'cubes',
    answerHint: 'Enter a whole number',
    solution:
      'Each tunnel removes $3$ unit cubes, and all three tunnels meet at the single center cube. Counting the center cube only once gives $3 + 3 + 3 - 2 = 7$ removed cubes. Remaining cubes $= 27 - 7 = 20$.',
    diagramId: 'paperA_cube_tunnel',
  },

  /* ===================== 4. COMBINATORICS: COUNTING & LATTICE PATHS (10) ===================== */
  {
    id: 'A-CO-1',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Foundation',
    prompt:
      'How many different two digit whole numbers can be formed from the digits $0,\\ 2,\\ 5,\\ 7$ without repeating any digit?',
    answer: '$9$',
    acceptedAnswers: ['9'],
    answerHint: 'Enter a whole number',
    solution:
      'The tens digit can be $2,\\ 5,$ or $7$ ($3$ choices, since $0$ cannot lead). The ones digit can be any of the $3$ remaining digits ($3$ choices). Total $= 3 \\times 3 = 9$.',
  },
  {
    id: 'A-CO-2',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many different ways can you make a total of $15$ using any number of $1$s, $5$s, and $10$s (order does not matter, and you may use zero of a value)?',
    answer: '$6$',
    acceptedAnswers: ['6'],
    answerHint: 'Enter a whole number',
    solution:
      'Count by the number of $10$s used. Using one $10$: the remaining $5$ can be made with $1$ five or $0$ fives (filling the rest with $1$s), giving $2$ ways. Using zero $10$s: we can use $3,\\ 2,\\ 1,$ or $0$ fives (filling the rest with $1$s), giving $4$ ways. Total $= 2 + 4 = 6$.',
  },
  {
    id: 'A-CO-3',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many ordered triples of positive whole numbers add up to $6$? (For example, $(1,\\ 1,\\ 4)$ and $(1,\\ 4,\\ 1)$ count as two different triples.)',
    answer: '$10$',
    acceptedAnswers: ['10'],
    answerHint: 'Enter a whole number',
    solution:
      'List systematically by the first number: starting with $1$ gives $(1,1,4),\\ (1,2,3),\\ (1,3,2),\\ (1,4,1)$ ($4$ triples); starting with $2$ gives $(2,1,3),\\ (2,2,2),\\ (2,3,1)$ ($3$ triples); starting with $3$ gives $(3,1,2),\\ (3,2,1)$ ($2$ triples); starting with $4$ gives $(4,1,1)$ ($1$ triple). Total $= 4 + 3 + 2 + 1 = 10$.',
  },
  {
    id: 'A-CO-4',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many ordered lists made only from the numbers $1$ and $2$ have a total sum equal to $5$? (For example, $1 + 2 + 2$ and $2 + 1 + 2$ count as different lists.)',
    answer: '$8$',
    acceptedAnswers: ['8'],
    answerHint: 'Enter a whole number',
    solution:
      'Group by how many $2$s are used: zero $2$s gives $1$ list ($1+1+1+1+1$); one $2$ and three $1$s gives $4$ lists (the $2$ can sit in any of the $4$ positions); two $2$s and one $1$ gives $3$ lists (the $1$ can sit in any of the $3$ positions). Total $= 1 + 4 + 3 = 8$.',
  },
  {
    id: 'A-CO-5',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Intermediate',
    prompt:
      'How many ways can the four numbers $1,\\ 2,\\ 3,\\ 4$ be arranged in a row so that $1$ and $2$ sit right next to each other?',
    answer: '$12$',
    acceptedAnswers: ['12'],
    answerHint: 'Enter a whole number',
    solution:
      'Keep $1$ and $2$ together as one paired block. Arranging that block with $3$ and $4$ gives $3 \\times 2 \\times 1 = 6$ orders. Inside the block, the pair can be $(1,\\ 2)$ or $(2,\\ 1)$ ($2$ orders). Total $= 6 \\times 2 = 12$.',
  },
  {
    id: 'A-CO-6',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many three digit whole numbers strictly greater than $230$ can be formed from the digits $1,\\ 2,\\ 3,\\ 4$ without repeating any digit?',
    answer: '$16$',
    acceptedAnswers: ['16'],
    answerHint: 'Enter a whole number',
    solution:
      'Hundreds digit $2$: the tens digit must be $3$ or $4$ ($2$ choices) and the ones digit has $2$ remaining choices, giving $2 \\times 2 = 4$ numbers. Hundreds digit $3$: $3 \\times 2 = 6$ numbers. Hundreds digit $4$: $3 \\times 2 = 6$ numbers. Total $= 4 + 6 + 6 = 16$.',
  },
  {
    id: 'A-CO-7',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'There are $6$ distinct dots placed around a circle. How many straight line segments can be drawn connecting every pair of different dots?',
    answer: '$15$',
    acceptedAnswers: ['15'],
    answerHint: 'Enter a whole number',
    solution:
      'Dot $1$ connects to $5$ other dots; dot $2$ connects to $4$ new dots; dot $3$ to $3$; dot $4$ to $2$; and dot $5$ to $1$. Total $= 5 + 4 + 3 + 2 + 1 = 15$.',
  },
  {
    id: 'A-CO-8',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many shortest grid paths go from $(0,\\ 0)$ to $(3,\\ 2)$ moving only $1$ unit right or $1$ unit up at each step, while avoiding the blocked point $(1,\\ 1)$ shown in the diagram?',
    answer: '$4$',
    acceptedAnswers: ['4'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'Count paths at each grid corner by adding the corner below and the corner to the left, keeping the blocked corner $(1,\\ 1)$ at $0$. Bottom row: $1,\\ 1,\\ 1,\\ 1$. Middle row: $1,\\ 0,\\ 1,\\ 2$. Top row: $1,\\ 1,\\ 2,\\ 4$. So there are $4$ valid paths.',
    diagramId: 'paperA_grid_avoid',
  },
  {
    id: 'A-CO-9',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many shortest grid paths go from $(0,\\ 0)$ to $(4,\\ 2)$ moving only $1$ unit right or $1$ unit up at each step, if every path must pass through the marked point $(2,\\ 1)$ shown in the diagram?',
    answer: '$9$',
    acceptedAnswers: ['9'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'Split each path at $(2,\\ 1)$. From $(0,\\ 0)$ to $(2,\\ 1)$: bottom row is $1,\\ 1,\\ 1$ and middle row is $1,\\ 2,\\ 3$ ($3$ paths). From $(2,\\ 1)$ to $(4,\\ 2)$ is the same $2 \\times 1$ grid ($3$ paths). Multiplying gives $$3 \\times 3 = 9\\text{ paths}.$$',
    diagramId: 'paperA_grid_pass',
  },
  {
    id: 'A-CO-10',
    paper: 'A',
    topic: 'Combinatorics',
    difficulty: 'Challenge',
    prompt:
      'How many shortest grid paths connect $(0,\\ 0)$ to $(3,\\ 3)$ moving only $1$ unit right or $1$ unit up at each step?',
    answer: '$20$',
    acceptedAnswers: ['20'],
    unit: 'paths',
    answerHint: 'Enter a whole number',
    solution:
      'Fill each grid corner with the sum of the numbers below and to its left. Row $0$: $1,\\ 1,\\ 1,\\ 1$. Row $1$: $1,\\ 2,\\ 3,\\ 4$. Row $2$: $1,\\ 3,\\ 6,\\ 10$. Row $3$: $1,\\ 4,\\ 10,\\ 20$. So there are $20$ shortest paths.',
  },
];
