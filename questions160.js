// Math 160 Ascent — Daily Question Bank (questions.js)
// Each day has 4 problems: Warm-Up, Ridge Walk, Cliff Climb, Summit Push.
// Arithmetic Edition: Multiplication & Distributive Property (numbers 1-12)
//
// FORMATTING TIPS:
// - Single $ ... $ for inline math (stays on the same line as text).
// - Double $$ ... $$ for display math (centered on its own line).
// - Inside single-quoted strings ('...'), double every backslash (\\times, \\cdot)
//   and escape apostrophes as \' (e.g., Let\'s).
// - Accepted answers are matched case-insensitively with spaces and parentheses ignored.

const DEFAULT_SETS = [
  // =========================
  // WEEK 1
  // =========================
  {
    id: 'day1',
    title: 'Day 1: Multiplication & Distribution',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$7 \\times 8$$',
        answers: ['56', '56.0'],
        hint: 'Try thinking of $7 \\times 8$ as $(7 \\times 7) + 7$, or $7 \\times 4 \\times 2$.',
        solution: '$$7 \\times 8 = 56.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate using the distributive property: $$4(6 + 5)$$',
        answers: ['44', '44.0'],
        hint: 'Distribute the $4$ to both terms inside the parentheses: $(4 \\times 6) + (4 \\times 5)$.',
        solution: '$$4(6 + 5) = 4(6) + 4(5) = 24 + 20 = 44.$$'
      },
      {
        stage: 'Cliff Climb',
        prompt: 'Evaluate: $$5(9 - 2) + 12$$',
        answers: ['47', '47.0'],
        hint: 'Distribute the $5$ first, then add $12$.',
        solution: '$$5(9 - 2) + 12 = (45 - 10) + 12 = 35 + 12 = 47.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$3(8 + 4) - 2(5 + 1)$$',
        answers: ['24', '24.0'],
        hint: 'Distribute $3$ into the first parentheses and $-2$ into the second parentheses, then combine.',
        solution: '$$3(8 + 4) - 2(5 + 1) = (24 + 12) - (10 + 2) = 36 - 12 = 24.$$'
      }
    ]
  },
  {
    id: 'day2',
    title: 'Day 2: Mental Multiplication & Distribution',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$9 \\times 6$$',
        answers: ['54', '54.0'],
        hint: 'Think of $9 \\times 6$ as $(10 \\times 6) - 6$.',
        solution: '$$9 \\times 6 = 60 - 6 = 54.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate using the distributive property: $$6(9 - 4)$$',
        answers: ['30', '30.0'],
        hint: 'Distribute the $6$ to both terms: $(6 \\times 9) - (6 \\times 4)$.',
        solution: '$$6(9 - 4) = 6(9) - 6(4) = 54 - 24 = 30.$$'
      },
      {
        stage: 'Cliff Climb',
        prompt: 'Evaluate: $$7(8 + 3) - 9$$',
        answers: ['68', '68.0'],
        hint: 'Distribute the $7$ to both terms, then subtract $9$.',
        solution: '$$7(8 + 3) - 9 = (56 + 21) - 9 = 77 - 9 = 68.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$5(7 + 3 - 2) + 4(3)$$',
        answers: ['52', '52.0'],
        hint: 'Distribute $5$ across all three terms inside the parentheses, then add $4 \\times 3$.',
        solution: '$$5(7 + 3 - 2) + 4(3) = (35 + 15 - 10) + 12 = 40 + 12 = 52.$$'
      }
    ]
  },
  {
    id: 'day3',
    title: 'Day 3: Twelves & Grouped Products',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$12 \\times 7$$',
        answers: ['84', '84.0'],
        hint: 'Break $12$ into $10 + 2$: $(10 \\times 7) + (2 \\times 7)$.',
        solution: '$$12 \\times 7 = (10 \\times 7) + (2 \\times 7) = 70 + 14 = 84.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate using the distributive property: $$8(3 + 7)$$',
        answers: ['80', '80.0'],
        hint: 'Multiply $8$ by $3$ and $8$ by $7$, then add them together (or add inside first!).',
        solution: '$$8(3 + 7) = 8(3) + 8(7) = 24 + 56 = 80.$$'
      },
      {
        stage: 'Cliff Climb',
        prompt: 'Evaluate: $$4(12 - 5) + 3(6)$$',
        answers: ['46', '46.0'],
        hint: 'Work out each product separately, then add.',
        solution: '$$4(12 - 5) + 3(6) = (48 - 20) + 18 = 28 + 18 = 46.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$6(4 + 5) - 3(7 - 2)$$',
        answers: ['39', '39.0'],
        hint: 'Evaluate each distributed group separately: $6(4 + 5)$ and $3(7 - 2)$, then subtract.',
        solution: '$$6(4 + 5) - 3(7 - 2) = (24 + 30) - (21 - 6) = 54 - 15 = 39.$$'
      }
    ]
  },
  {
    id: 'day4',
    title: 'Day 4: Elevens & Nested Expressions',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$11 \\times 9$$',
        answers: ['99', '99.0'],
        hint: 'For $11$ times a single-digit number, repeat the digit (or do $10 \\times 9 + 9$).',
        solution: '$$11 \\times 9 = 99.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate using the distributive property: $$5(12 - 4)$$',
        answers: ['40', '40.0'],
        hint: 'Distribute the $5$: $(5 \\times 12) - (5 \\times 4)$.',
        solution: '$$5(12 - 4) = 60 - 20 = 40.$$'
      },
      {
        stage: 'Cliff Climb',
        prompt: 'Evaluate: $$3(11 - 4) + 8(2)$$',
        answers: ['37', '37.0'],
        hint: 'Distribute the $3$, then add $8 \\times 2$.',
        solution: '$$3(11 - 4) + 8(2) = (33 - 12) + 16 = 21 + 16 = 37.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$2(3(4 + 2) - 5)$$',
        answers: ['26', '26.0'],
        hint: 'Work from the inside out: distribute $3(4 + 2)$, subtract $5$, then multiply by $2$.',
        solution: '$$2(3(4 + 2) - 5) = 2(18 - 5) = 2(13) = 26.$$'
      }
    ]
  },
  {
    id: 'day5',
    title: 'Day 5: Challenge Arithmetic',
    problems: [
      {
        stage: 'Warm-Up',
        prompt: 'Evaluate: $$12 \\times 11$$',
        answers: ['132', '132.0'],
        hint: 'Think of $12 \\times 11$ as $(12 \\times 10) + 12$.',
        solution: '$$12 \\times 11 = 120 + 12 = 132.$$'
      },
      {
        stage: 'Ridge Walk',
        prompt: 'Evaluate using the distributive property: $$9(4 + 3)$$',
        answers: ['63', '63.0'],
        hint: 'Distribute $9$ to both terms: $(9 \\times 4) + (9 \\times 3)$.',
        solution: '$$9(4 + 3) = 36 + 27 = 63.$$'
      },
      {
        stage: 'Cliff Climb',
        prompt: 'Evaluate: $$6(12 - 7) + 5(8 + 1)$$',
        answers: ['75', '75.0'],
        hint: 'Simplify each set of parentheses before multiplying.',
        solution: '$$6(12 - 7) + 5(8 + 1) = 6(5) + 5(9) = 30 + 45 = 75.$$'
      },
      {
        stage: 'Summit Push',
        prompt: 'Evaluate: $$4(9 - 3) + 7(2 + 4) - 10$$',
        answers: ['56', '56.0'],
        hint: 'Evaluate $4(9 - 3)$ and $7(2 + 4)$, add them together, and then subtract $10$.',
        solution: '$$4(9 - 3) + 7(2 + 4) - 10 = (36 - 12) + (14 + 28) - 10 = 24 + 42 - 10 = 56.$$'
      }
    ]
  }

  // Copy a day block above, paste it below with a comma, and increment the id/title up to day112!
];