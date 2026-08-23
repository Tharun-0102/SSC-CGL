// Official SSC CGL 2026 Hierarchical Syllabus Database with Full Learning Modules

export const SYLLABUS_DATA = [
  {
    id: 'tier-1',
    title: 'Tier 1 (Prelims)',
    description: 'Qualifying Stage — 100 Questions | 200 Marks | 60 Mins | -0.50 Negative Marking',
    subjects: [
      {
        id: 't1-reasoning',
        title: 'A. General Intelligence & Reasoning',
        icon: 'Brain',
        color: 'purple',
        description: '25 Questions | 50 Marks | -0.50 Negative Marking',
        topics: [
          {
            id: 't1-reasoning-verbal',
            title: 'Verbal Reasoning',
            difficulty: 'Medium',
            subtopics: [
              {
                id: 'reas-analogy-semantic',
                title: 'Analogy / Semantic Analogy',
                completed: false,
                confidence: 4,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: {
                    definition: 'Identifying semantic, word, or logical relationship pairs.',
                    importance: '3-4 direct questions in Tier 1.',
                    examWeightage: 'High',
                    questionTypes: ['Word relationships', 'Country-Capital pairs', 'Synonym/Antonym analogy']
                  },
                  concepts: ['Identify the exact relation between the first pair and apply to the second.'],
                  formulas: ['A : B :: C : D (A is to B as C is to D)'],
                  shortcuts: ['Check for opposite pairs, worker-tool relations, or cause-effect.'],
                  examples: [{ question: 'Architect : Building :: Sculptor : ?', solution: 'Architect designs Building; Sculptor creates Statue. Answer: Statue.', tip: 'Identify creator-creation relationship.' }],
                  commonMistakes: ['Selecting superficial rhyming words instead of underlying logical relationship.'],
                  examStrategy: 'Establish relationship pattern sentence before choosing option.',
                  revisionSummary: ['Creator-Creation', 'Worker-Tool', 'Country-Capital/Currency']
                }
              },
              {
                id: 'reas-classification',
                title: 'Classification (Odd One Out) — Semantic & Figural',
                completed: false,
                confidence: 4,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Selecting the item that does not belong to the group.', importance: '2-3 questions in Tier 1.', examWeightage: 'Medium', questionTypes: ['Word classification', 'Number grouping', 'Letter shift classification'] },
                  concepts: ['3 items share a common rule or property; 1 item violates it.'],
                  formulas: ['Group Rule = 3 Options Match, 1 Differs'],
                  shortcuts: ['Test prime numbers vs composite or vowel count.'],
                  examples: [{ question: 'Find odd one: (a) 27 (b) 64 (c) 125 (d) 144', solution: '27=3³, 64=4³, 125=5³ are perfect cubes. 144=12² is a square. Answer: 144.', tip: 'Check square vs cube properties.' }],
                  commonMistakes: ['Overlooking basic arithmetic properties like primes and parity.'],
                  examStrategy: 'Apply prime, square/cube, sum of digits in order.',
                  revisionSummary: ['Check Primes -> Squares/Cubes -> Digit Sum']
                }
              },
              {
                id: 'reas-series',
                title: 'Series — Number Series & Alphabet Series',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Finding missing terms in sequential numerical or alphabetical patterns.', importance: '3-4 questions guaranteed.', examWeightage: 'High', questionTypes: ['Double difference series', 'Alternate series', 'Multiplication + Addition'] },
                  concepts: ['Difference of terms, ratio of terms, square/cube additions.'],
                  formulas: ['T(n) = T(n-1) ± Difference'],
                  shortcuts: ['If numbers grow slowly -> check difference. If numbers grow rapidly -> check multiplication/cubes.'],
                  examples: [{ question: '2, 6, 12, 20, 30, ?', solution: 'Differences: +4, +6, +8, +10. Next difference is +12. 30 + 12 = 42.', tip: 'Check double difference.' }],
                  commonMistakes: ['Stopping at single difference when second difference holds constant pattern.'],
                  examStrategy: 'Calculate difference sequence first.',
                  revisionSummary: ['Slow growth = Addition/Difference', 'Fast growth = Multiplication/Powers']
                }
              },
              {
                id: 'reas-coding-decoding',
                title: 'Coding–Decoding',
                completed: false,
                confidence: 4,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Encrypting or decrypting word codes using alphabet positions.', importance: '2-3 questions in Tier 1.', examWeightage: 'High', questionTypes: ['Position shift coding', 'Opposite letter coding', 'Direct symbol substitution'] },
                  concepts: ['Alphabet values A=1 to Z=26. Reverse sum = 27.'],
                  formulas: ['Reverse Position = 27 - Direct Position'],
                  shortcuts: ['EJOTY Rule: E=5, J=10, O=15, T=20, Y=25.'],
                  examples: [{ question: 'If MAN = 28, find BOY.', solution: 'M(13)+A(1)+N(14) = 28. B(2)+O(15)+Y(25) = 42.', tip: 'Sum of positional values.' }],
                  commonMistakes: ['Mistaking reverse positional value for direct value.'],
                  examStrategy: 'Write letter positions 1-26 on scratch paper before exam starts.',
                  revisionSummary: ['EJOTY = 5,10,15,20,25', 'Reverse Sum = 27']
                }
              },
              {
                id: 'reas-blood-relations',
                title: 'Blood Relations',
                completed: false,
                confidence: 4,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Tracing family relations from coded expressions or descriptive statements.', importance: '1-2 questions.', examWeightage: 'Medium', questionTypes: ['Family tree setup', 'Coded relation (A+B)', 'Pointing statement'] },
                  concepts: ['Male (+), Female (-), Generation gap (+1/-1).'],
                  formulas: ['Sibling = 0, Parent = +1, Child = -1'],
                  shortcuts: ['Use gender elimination first.'],
                  examples: [{ question: 'A + B means A is father of B. A - B means A is sister of B. What does P + Q - R mean?', solution: 'P is father of Q, Q is sister of R. So P is father of R.', tip: 'Decode left to right.' }],
                  commonMistakes: ['Assuming gender from names without given information.'],
                  examStrategy: 'Draw quick 3-level family tree.',
                  revisionSummary: ['Male = Square, Female = Circle', 'Parent = Upper Tier']
                }
              },
              {
                id: 'reas-syllogism',
                title: 'Syllogism (Statement–Conclusion)',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Deductive logic evaluating conclusions based on given statements.', importance: '2 questions guaranteed.', examWeightage: 'High', questionTypes: ['All/Some/No statements', 'Either-Or complementary pairs'] },
                  concepts: ['Use Venn diagrams or 100-50 rules.'],
                  formulas: ['Positive + Positive = Positive Conclusion'],
                  shortcuts: ['"Some" statement can NEVER generate "All" in conclusion.'],
                  examples: [{ question: 'Statements: All A are B. All B are C. Conclusion: I. All A are C.', solution: 'A is inside B, B is inside C. Conclusion I is TRUE.', tip: 'Concentric circles.' }],
                  commonMistakes: ['Applying real world facts instead of strict statement logic.'],
                  examStrategy: 'Draw minimal overlap Venn diagram.',
                  revisionSummary: ['Either-Or requires complementary positive/negative pair']
                }
              }
            ]
          },
          {
            id: 't1-reasoning-nonverbal',
            title: 'Non-Verbal Reasoning',
            difficulty: 'Easy',
            subtopics: [
              {
                id: 'reas-paper-folding',
                title: 'Paper Folding & Cutting & Mirror Images',
                completed: false,
                confidence: 4,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Visualizing paper unfolding cuts and mirror/water reflection reflections.', importance: '2-3 visual questions in Tier 1.', examWeightage: 'Medium', questionTypes: ['Paper cut unfolding', 'Mirror reflection left-right flip', 'Water reflection top-bottom flip'] },
                  concepts: ['Mirror image flips Left <-> Right. Water image flips Top <-> Bottom.'],
                  formulas: ['Mirror = L <-> R Flip, Water = T <-> B Flip'],
                  shortcuts: ['Look for asymmetric details in corner options.'],
                  examples: [{ question: 'Find mirror image of clock at 3:00.', solution: 'Mirror flips left-right. 3:00 becomes 9:00.', tip: 'Subtract given time from 11:60.' }],
                  commonMistakes: ['Confusing mirror flip with water flip.'],
                  examStrategy: 'Eliminate options with wrong corner orientations.',
                  revisionSummary: ['Mirror = Horizontal flip', 'Water = Vertical flip']
                }
              }
            ]
          }
        ]
      },
      {
        id: 't1-quant',
        title: 'B. Quantitative Aptitude',
        icon: 'Calculator',
        color: 'blue',
        description: '25 Questions | 50 Marks | -0.50 Negative Marking',
        topics: [
          {
            id: 't1-quant-number-system',
            title: 'Number System',
            difficulty: 'Easy',
            subtopics: [
              {
                id: 'quant-whole-numbers',
                title: 'Computation of Whole Numbers, Decimals & Fractions',
                completed: false,
                confidence: 4,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Properties of numbers, recurring decimals, fractions, and divisibility rules.', importance: '2 questions.', examWeightage: 'Medium', questionTypes: ['Recurring decimal to fraction', 'Divisibility by 72/88', 'Unit digit'] },
                  concepts: ['Divisibility rules for 3,8,9,11.'],
                  formulas: ['Recurring 0.ab... = ab/99'],
                  shortcuts: ['0.777... = 7/9'],
                  examples: [{ question: 'Convert 0.363636... to fraction.', solution: '0.3636... = 36/99 = 4/11.', tip: 'Divide by as many 9s as repeating digits.' }],
                  commonMistakes: ['Forgetting non-repeating part in mixed recurring decimals.'],
                  examStrategy: 'Simplify fractions early before applying arithmetic operations.',
                  revisionSummary: ['0.a... = a/9', '0.ab... = ab/99', '72 = 8 x 9']
                }
              }
            ]
          },
          {
            id: 't1-quant-arithmetic',
            title: 'Arithmetic',
            difficulty: 'Medium',
            subtopics: [
              {
                id: 'quant-percentage-main',
                title: 'Percentage & Net Change',
                completed: false,
                confidence: 4,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Per-hundred proportions, fraction conversion, successive percentage.', importance: 'Foundation of Profit/Loss, SI/CI, DI.', examWeightage: 'Very High', questionTypes: ['Fraction conversion', 'Net change (a+b+ab/100)', 'Consumption change'] },
                  concepts: ['1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.66%, 1/7=14.28%, 1/8=12.5%.'],
                  formulas: ['Net % Change = a + b + (a x b)/100'],
                  shortcuts: ['Product Constancy: Price +1/x -> Consumption -1/(x+1).'],
                  examples: [{ question: 'Price increases by 25%. By how much must consumption decrease?', solution: '+1/4 increase -> -1/(4+1) = -1/5 = 20% decrease.', tip: 'Fraction trick saves time!' }],
                  commonMistakes: ['Calculating percentage on new base instead of initial base.'],
                  examStrategy: 'Use standard fraction conversions.',
                  revisionSummary: ['Price +1/x => Consumption -1/(x+1)', 'a + b + ab/100']
                }
              },
              {
                id: 'quant-profit-loss-main',
                title: 'Profit, Loss & Discount',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Cost Price, Selling Price, Marked Price, and Successive Discounts.', importance: '2-3 questions in Tier 1.', examWeightage: 'Very High', questionTypes: ['Dishonest dealer', 'MP/CP ratio formula', 'Equivalent discounts'] },
                  concepts: ['Profit % is calculated on Cost Price (CP). Discount % is calculated on Marked Price (MP).'],
                  formulas: ['MP / CP = (100 + P%) / (100 - D%)'],
                  shortcuts: ['MP/CP formula solves 80% of discount questions in 10 seconds!'],
                  examples: [{ question: 'Trader marks 40% above CP and gives 20% discount. Find profit %.', solution: 'MP/CP ratio = 140/100. SP = 140 x 0.8 = 112. Profit = 12%.', tip: 'Use MP/CP = (100+P)/(100-D).' }],
                  commonMistakes: ['Calculating discount on CP.'],
                  examStrategy: 'Memorize MP/CP ratio formula.',
                  revisionSummary: ['MP/CP = (100+P%)/(100-D%)', 'Profit on CP, Discount on MP']
                }
              },
              {
                id: 'quant-sici',
                title: 'Simple Interest & Compound Interest',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Interest calculations on principal amount over time.', importance: '2 questions.', examWeightage: 'High', questionTypes: ['Difference between CI and SI for 2 & 3 years', 'Compounding half-yearly'] },
                  concepts: ['SI remains constant every year. CI compounds previous year interest.'],
                  formulas: ['2-Year CI - SI Difference = P(R/100)²', '3-Year CI - SI Difference = P(R/100)² x (3 + R/100)'],
                  shortcuts: ['Effective CI rate for 2 yrs at R%: 2R + R²/100.'],
                  examples: [{ question: 'Find difference between CI and SI on Rs 10000 at 10% for 2 years.', solution: 'Diff = P(R/100)² = 10000(10/100)² = 10000 x 1/100 = Rs 100.', tip: 'Direct difference formula.' }],
                  commonMistakes: ['Forgetting to halve the rate and double time for half-yearly compounding.'],
                  examStrategy: 'Use effective rate method for CI.',
                  revisionSummary: ['2-Yr Diff = P(R/100)²', 'Effective CI 2 yrs = 2R + R²/100']
                }
              },
              {
                id: 'quant-time-work',
                title: 'Time & Work, Pipes & Cisterns',
                completed: false,
                confidence: 4,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Work rate, efficiency, and time taken by individuals/pipes.', importance: '2 questions.', examWeightage: 'High', questionTypes: ['Alternate day work', 'Efficiency ratio', 'Inlet/Outlet pipes'] },
                  concepts: ['Total Work = LCM of individual days taken. Efficiency = Total Work / Time.'],
                  formulas: ['Work = Efficiency x Time', 'M1 D1 H1 / W1 = M2 D2 H2 / W2'],
                  shortcuts: ['LCM method eliminates fractions.'],
                  examples: [{ question: 'A takes 10 days, B takes 15 days. Together how long?', solution: 'LCM Total Work = 30 units. A eff = 3, B eff = 2. Total eff = 5. Time = 30/5 = 6 days.', tip: 'Use LCM method.' }],
                  commonMistakes: ['Adding days directly instead of adding work rates/efficiencies.'],
                  examStrategy: 'Assume total work equal to LCM of days.',
                  revisionSummary: ['Total Work = LCM(Days)', 'Efficiency = Work / Time']
                }
              },
              {
                id: 'quant-speed-distance',
                title: 'Time, Speed & Distance & Trains',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Motion, relative speed, trains crossing platforms, and average speed.', importance: '2 questions.', examWeightage: 'High', questionTypes: ['Average speed', 'Relative speed of 2 trains', 'Boats and streams'] },
                  concepts: ['Speed = Distance / Time. km/h to m/s: multiply by 5/18.'],
                  formulas: ['Average Speed (Equal Distances) = 2xy / (x + y)', '1 km/h = 5/18 m/s'],
                  shortcuts: ['Relative speed: Same direction = S1 - S2, Opposite = S1 + S2.'],
                  examples: [{ question: 'Convert 72 km/h to m/s.', solution: '72 x 5/18 = 20 m/s.', tip: 'Multiply by 5/18.' }],
                  commonMistakes: ['Using arithmetic mean (x+y)/2 for average speed when distance is equal.'],
                  examStrategy: 'Convert all units to m/s and meters before solving train questions.',
                  revisionSummary: ['Avg Speed = 2xy/(x+y)', 'km/h to m/s = x 5/18']
                }
              }
            ]
          },
          {
            id: 't1-quant-advanced',
            title: 'Advanced Maths (Algebra, Geometry, Trig, Mensuration)',
            difficulty: 'Hard',
            subtopics: [
              {
                id: 'quant-algebra-identities',
                title: 'Algebra: Basic Identities & x + 1/x',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Standard algebraic expansions and symmetric equations.', importance: '3 questions in Tier 1.', examWeightage: 'Very High', questionTypes: ['x + 1/x = k shortcuts', 'a³+b³+c³ - 3abc = 0 condition'] },
                  concepts: ['If x + 1/x = k, then x² + 1/x² = k² - 2 and x³ + 1/x³ = k³ - 3k.'],
                  formulas: ['a³ + b³ + c³ - 3abc = (a+b+c)(a²+b²+c² - ab-bc-ca)'],
                  shortcuts: ['If x + 1/x = 2, then x = 1. If x + 1/x = 1, x³ = -1.'],
                  examples: [{ question: 'If x + 1/x = 4, find x² + 1/x².', solution: 'k² - 2 = 4² - 2 = 16 - 2 = 14.', tip: 'k² - 2 shortcut.' }],
                  commonMistakes: ['Confusing sign in k³ - 3k.'],
                  examStrategy: 'Test special values x=1, x=-1.',
                  revisionSummary: ['x+1/x=k => x²+1/x²=k²-2', 'x+1/x=k => x³+1/x³=k³-3k']
                }
              },
              {
                id: 'quant-geometry-triangles',
                title: 'Geometry: Triangles, Circles & Centres',
                completed: false,
                confidence: 2,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Triangle properties, incenter, circumcenter, orthocenter, circle chords and tangents.', importance: '3-4 questions in Tier 1.', examWeightage: 'Very High', questionTypes: ['Incenter angle (90+A/2)', 'Tangent-chord theorem', 'Similarity ratio'] },
                  concepts: ['Incenter angle BIC = 90 + A/2. Circumcenter angle BOC = 2A.'],
                  formulas: ['Inradius r = Area / Semi-perimeter (Δ/s)', 'Circumradius R = abc / 4Δ'],
                  shortcuts: ['Right triangle inradius r = (a + b - c) / 2.'],
                  examples: [{ question: 'In triangle ABC, ∠A = 60°. I is incenter. Find ∠BIC.', solution: '90° + 60°/2 = 90° + 30° = 120°.', tip: '90 + A/2 formula.' }],
                  commonMistakes: ['Confusing incenter (90+A/2) with circumcenter (2A).'],
                  examStrategy: 'Draw clear geometric diagram.',
                  revisionSummary: ['Incenter = 90 + A/2', 'Circumcenter = 2A', 'Right r = (a+b-c)/2']
                }
              },
              {
                id: 'quant-trig-ratios',
                title: 'Trigonometry: Ratios, Identities & Heights',
                completed: false,
                confidence: 2,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Trigonometric identities, value putting, and elevation/depression angles.', importance: '2-3 questions in Tier 1.', examWeightage: 'High', questionTypes: ['Value putting θ=45°', 'secθ + tanθ = x property', 'Heights & distances'] },
                  concepts: ['sin²θ + cos²θ = 1. sec²θ - tan²θ = 1.'],
                  formulas: ['If secθ + tanθ = x, then secθ - tanθ = 1/x'],
                  shortcuts: ['Put θ = 45° for symmetric expressions.'],
                  examples: [{ question: 'If secθ + tanθ = 5, find secθ - tanθ.', solution: 'secθ - tanθ = 1/5 = 0.2.', tip: 'Inverse relationship.' }],
                  commonMistakes: ['Putting θ=90° when tanθ is present.'],
                  examStrategy: 'Use value putting θ=45°.',
                  revisionSummary: ['secθ+tanθ=x => secθ-tanθ=1/x', 'θ=45° value putting']
                }
              }
            ]
          }
        ]
      },
      {
        id: 't1-english',
        title: 'C. English Language & Comprehension',
        icon: 'BookOpen',
        color: 'emerald',
        description: '25 Questions | 50 Marks | -0.50 Negative Marking',
        topics: [
          {
            id: 't1-eng-grammar',
            title: 'Grammar & Usage',
            difficulty: 'Medium',
            subtopics: [
              {
                id: 'eng-spot-error',
                title: 'Spot the Error & Sentence Improvement',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Identifying grammatical errors in subject-verb agreement, tenses, prepositions, and articles.', importance: '5 questions in Tier 1.', examWeightage: 'High', questionTypes: ['Subject-Verb agreement', 'Preposition usage', 'Parallelism'] },
                  concepts: ['Subject-Verb rule: Neither...nor agrees with nearer subject. Along with agrees with first subject.'],
                  formulas: ['Sub 1 + (along with) + Sub 2 => Verb agrees with Sub 1'],
                  shortcuts: ['Isolate main subject by ignoring prepositional phrases.'],
                  examples: [{ question: 'Find error: The captain along with his crew (A) / were drowned (B) / in the sea (C)', solution: 'Error in (B). Subject is "captain" (singular). Use "was drowned".', tip: 'Ignore "along with crew".' }],
                  commonMistakes: ['Matching verb with nearest noun instead of main subject.'],
                  examStrategy: 'Read sentence carefully to locate subject.',
                  revisionSummary: ['Neither..nor => Nearer', 'Along with => First']
                }
              },
              {
                id: 'eng-active-passive',
                title: 'Active/Passive Voice & Direct/Indirect Speech',
                completed: false,
                confidence: 4,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Transforming voice and narration without changing meaning.', importance: '3-4 questions in Tier 1, 20+ in Tier 2!', examWeightage: 'Very High', questionTypes: ['Voice conversion', 'Narration shift'] },
                  concepts: ['Voice retains tense! Narration shifts tense to past.'],
                  formulas: ['Voice: Active S+V+O => Passive O+be+V3+by+S'],
                  shortcuts: ['Eliminate options by matching auxiliary verb tense.'],
                  examples: [{ question: 'Change to passive: "She cleans the room."', solution: 'Passive: "The room is cleaned by her."', tip: 'Simple present stays simple present.' }],
                  commonMistakes: ['Changing tense in Active/Passive voice.'],
                  examStrategy: 'Check tense first.',
                  revisionSummary: ['Voice: Same Tense, V3', 'Narration: Past Tense Shift']
                }
              }
            ]
          },
          {
            id: 't1-eng-vocab',
            title: 'Vocabulary & Comprehension',
            difficulty: 'Medium',
            subtopics: [
              {
                id: 'eng-vocab-main',
                title: 'Synonyms, Antonyms, OWS & Idioms',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'High-frequency SSC vocabulary, single-word substitutes, and idiomatic expressions.', importance: '8-10 questions in Tier 1.', examWeightage: 'Very High', questionTypes: ['Synonyms', 'Antonyms', 'One Word Substitution', 'Idioms & Phrases'] },
                  concepts: ['Use root words (Bene=Good, Mal=Bad) and elimination by tone.'],
                  formulas: ['Root + Prefix + Suffix'],
                  shortcuts: ['Check if option has positive (+) or negative (-) tone.'],
                  examples: [{ question: 'Meaning of idiom "Burn the midnight oil"?', solution: 'To work or study late into the night.', tip: 'Literal to figurative meaning.' }],
                  commonMistakes: ['Selecting synonym when question asks for antonym.'],
                  examStrategy: 'Read question instruction carefully.',
                  revisionSummary: ['Bene=Good, Mal=Bad', 'Positive vs Negative tone']
                }
              }
            ]
          }
        ]
      },
      {
        id: 't1-ga',
        title: 'D. General Awareness',
        icon: 'Globe',
        color: 'amber',
        description: '25 Questions | 50 Marks | -0.50 Negative Marking',
        topics: [
          {
            id: 't1-ga-static',
            title: 'Static GK & History, Polity, Geography',
            difficulty: 'Medium',
            subtopics: [
              {
                id: 'ga-polity-constitution',
                title: 'Indian Polity, Constitution & Fundamental Rights',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Constitutional articles, Fundamental Rights (Art 12-35), DPSP (Art 36-51), President, Parliament.', importance: '3-4 questions in Tier 1.', examWeightage: 'High', questionTypes: ['Article numbers', 'Writs under Art 32', 'Amendments'] },
                  concepts: ['Part III = Fundamental Rights. Art 17 = Untouchability. Art 32 = Constitutional Remedies (Writs).'],
                  formulas: ['Part III = Art 12-35', 'Part IV = Art 36-51'],
                  shortcuts: ['Art 32 is Heart & Soul of Constitution.'],
                  examples: [{ question: 'Which Article abolishes Untouchability?', solution: 'Article 17.', tip: 'Art 17 = Untouchability.' }],
                  commonMistakes: ['Confusing Art 32 (Supreme Court writs) with Art 226 (High Court writs).'],
                  examStrategy: 'Memorize key articles 14, 17, 19, 21, 32, 44, 51A, 368.',
                  revisionSummary: ['Art 17 = Untouchability', 'Art 32 = Writs (SC)', 'Art 226 = Writs (HC)']
                }
              },
              {
                id: 'ga-history-modern',
                title: 'Modern History & Indian National Movement (1857-1947)',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Revolt of 1857, INC formation (1885), Gandhian movements (1920-1942), Independence.', importance: '3 questions in Tier 1.', examWeightage: 'High', questionTypes: ['Chronology of events', 'INC sessions and Presidents', 'Governor Generals'] },
                  concepts: ['1885: INC formed (A.O. Hume, W.C. Bonnerjee). 1905: Partition of Bengal (Curzon). 1930: Dandi March.'],
                  formulas: ['1st INC Woman Pres = Annie Besant (1917), 1st Indian Woman = Sarojini Naidu (1925)'],
                  shortcuts: ['Chronology: Bengal Partition(1905) -> Rowlatt(1919) -> NCM(1920) -> Dandi(1930) -> Quit India(1942).'],
                  examples: [{ question: 'Viceroy during Partition of Bengal in 1905?', solution: 'Lord Curzon.', tip: 'Curzon = Bengal Partition.' }],
                  commonMistakes: ['Confusing Gandhi-Irwin Pact (1931) with Poona Pact (1932).'],
                  examStrategy: 'Maintain a 1885-1947 timeline sheet.',
                  revisionSummary: ['1885 INC', '1905 Curzon Partition', '1930 Dandi', '1942 Quit India']
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'tier-2-paper-1',
    title: 'Tier 2 (Mains) — Paper I',
    description: 'Compulsory for ALL Posts | Merit Determining | Session I & II',
    subjects: [
      {
        id: 't2-sec1-math',
        title: 'Section 1 - Module 1: Mathematical Abilities',
        icon: 'Calculator',
        color: 'indigo',
        description: '30 Questions | 90 Marks | -1.00 Negative Marking',
        topics: [
          {
            id: 't2-math-stat-prob',
            title: 'Statistics & Probability',
            difficulty: 'Medium',
            subtopics: [
              {
                id: 'stat-mean-median-mode-t2',
                title: 'Measures of Central Tendency & Standard Deviation & Probability',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Mean, Median, Mode empirical formula, Standard Deviation, Variance, and simple probabilities.', importance: '3 questions in Tier 2 Mains!', examWeightage: 'Very High in Mains', questionTypes: ['Mode = 3 Median - 2 Mean', 'Standard deviation', 'Dice/Card probability'] },
                  concepts: ['Mode = 3 Median - 2 Mean. Variance = (Std Dev)².'],
                  formulas: ['Mode = 3(Median) - 2(Mean)', 'P(E) = Favorable / Total'],
                  shortcuts: ['Mode - Mean = 3(Median - Mean).'],
                  examples: [{ question: 'If Mean = 20 and Median = 22, find Mode.', solution: 'Mode = 3(22) - 2(20) = 66 - 40 = 26.', tip: '3 Median minus 2 Mean formula.' }],
                  commonMistakes: ['Swapping coefficients 3 and 2.'],
                  examStrategy: 'Write Mode formula at top of calculation sheet.',
                  revisionSummary: ['Mode = 3 Median - 2 Mean', 'Variance = SD²']
                }
              }
            ]
          }
        ]
      },
      {
        id: 't2-sec1-reasoning',
        title: 'Section 1 - Module 2: Reasoning & General Intelligence',
        icon: 'Brain',
        color: 'purple',
        description: '30 Questions | 90 Marks | -1.00 Negative Marking',
        topics: [
          {
            id: 't2-reas-critical',
            title: 'Critical Reasoning & Symbolic Trends',
            difficulty: 'Hard',
            subtopics: [
              {
                id: 'reas-critical-thinking',
                title: 'Critical Thinking, Emotional & Social Intelligence',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Statement-Assumption, Statement-Argument, and situational judgment questions.', importance: '3-4 questions in Tier 2.', examWeightage: 'High', questionTypes: ['Strong vs Weak Arguments', 'Implicit Assumptions'] },
                  concepts: ['Assumptions must be directly presupposed by the speaker without extra wild speculation.'],
                  formulas: ['Implicit = Required for statement to make sense'],
                  shortcuts: ['Avoid extreme words like "Always", "Never", "Only".'],
                  examples: [{ question: 'Statement: "Passengers are advised to keep luggage safe." Assumption: I. Passengers can read.', solution: 'Assumption I is implicit (otherwise advice is meaningless).', tip: 'Check if assumption makes statement functional.' }],
                  commonMistakes: ['Selecting arguments based on personal bias rather than logical strength.'],
                  examStrategy: 'Test whether statement becomes absurd if assumption is denied.',
                  revisionSummary: ['Avoid extreme options (Always, Never)', 'Test assumption denial']
                }
              }
            ]
          }
        ]
      },
      {
        id: 't2-sec2-english',
        title: 'Section 2 - Module 1: English Language & Comprehension',
        icon: 'BookOpen',
        color: 'emerald',
        description: '45 Questions | 135 Marks | -1.00 Negative Marking',
        topics: [
          {
            id: 't2-eng-comprehension-complex',
            title: 'Complex Comprehension & Shuffling',
            difficulty: 'Hard',
            subtopics: [
              {
                id: 'eng-passages-complex',
                title: 'Comprehension Passages (Literary & Editorial) & Para Jumbles',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: '3+ multi-paragraph passages (story, editorial, current affairs) and sentence shuffling.', importance: 'Accounts for 15+ questions in Mains!', examWeightage: 'Extremely High', questionTypes: ['Editorial passages', 'Tone of author', 'Para jumble ordering'] },
                  concepts: ['Identify mandatory pairs (Noun -> Pronoun) and introductory sentence.'],
                  formulas: ['Mandatory Pair: Noun before Pronoun'],
                  shortcuts: ['Eliminate options that start with pronouns like "He", "It", "They".'],
                  examples: [{ question: 'Ordering: A. He went to market. B. Rahul was hungry.', solution: 'B precedes A because Rahul (Noun) comes before He (Pronoun). B -> A.', tip: 'Find Noun-Pronoun pair.' }],
                  commonMistakes: ['Reading entire passage without scanning questions first.'],
                  examStrategy: 'Read questions first to target answers quickly in long editorial passages.',
                  revisionSummary: ['Read questions first', 'Noun before Pronoun in Para Jumbles']
                }
              }
            ]
          }
        ]
      },
      {
        id: 't2-sec3-computer',
        title: 'Section 3 - Module 1: Computer Proficiency',
        icon: 'Monitor',
        color: 'cyan',
        description: '20 Questions | 60 Marks | Qualifying (Min 18 Marks for UR) | -1.00 Negative Marking',
        topics: [
          {
            id: 't2-comp-basics-module',
            title: 'Computer Basics, MS Office & Cyber Security',
            difficulty: 'Easy',
            subtopics: [
              {
                id: 'comp-hardware-software',
                title: 'CPU, Memory, MS Word/Excel Shortcuts & Cyber Security',
                completed: false,
                confidence: 4,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'RAM/ROM, CPU, MS Office Excel formulas, networking protocols, and malware threats.', importance: 'Qualifying module (must score 18/60 marks).', examWeightage: 'Qualifying Mandatory', questionTypes: ['RAM vs ROM', 'Excel F2 shortcut', 'SMTP protocol'] },
                  concepts: ['RAM is Volatile. ROM is Non-Volatile. SMTP = Send email, POP3/IMAP = Receive email.'],
                  formulas: ['1 Byte = 8 Bits', '1 KB = 1024 Bytes', '1 MB = 1024 KB'],
                  shortcuts: ['MS Excel: F2 = Edit Cell, F4 = Repeat / Absolute reference ($), Ctrl+Shift+L = Filter.'],
                  examples: [{ question: 'Which protocol is used to SEND emails?', solution: 'SMTP (Simple Mail Transfer Protocol).', tip: 'SMTP = Send Mail To Person.' }],
                  commonMistakes: ['Confusing RAM (volatile) with ROM (non-volatile).'],
                  examStrategy: 'Revise MS Excel shortcuts and cyber security malware types.',
                  revisionSummary: ['RAM = Volatile, ROM = Non-volatile', 'SMTP = Send email', 'Excel F2 = Edit cell']
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'tier-2-paper-2',
    title: 'Tier 2 (Mains) — Paper II (Statistics)',
    description: 'Only for Junior Statistical Officer (JSO) Post | 100 Questions | 200 Marks | 2 Hours',
    subjects: [
      {
        id: 'paper2-stat-full',
        title: 'Statistics (Complete Syllabus)',
        icon: 'LineChart',
        color: 'indigo',
        description: '100 Questions | 200 Marks | 2 Hours | -0.50 Negative Marking',
        topics: [
          {
            id: 'p2-stat-data',
            title: '1. Collection & Presentation of Data & Central Tendency',
            difficulty: 'Medium',
            subtopics: [
              {
                id: 'p2-stat-collection',
                title: 'Primary/Secondary Data, Tabulation, Mean/Median/Mode, Quartiles & Percentiles',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Methods of collecting primary and secondary data, frequency distributions, and partition values.', importance: 'Core topic for JSO Paper II.', examWeightage: '15-20 Questions', questionTypes: ['Primary vs Secondary data', 'Quartile deviation', 'Mode formula'] },
                  concepts: ['Quartiles divide data into 4 equal parts (Q1, Q2=Median, Q3). Percentiles divide into 100 parts.'],
                  formulas: ['Quartile Deviation = (Q3 - Q1) / 2', 'Coefficient of QD = (Q3 - Q1) / (Q3 + Q1)'],
                  shortcuts: ['Q2 is always equal to Median.'],
                  examples: [{ question: 'If Q1 = 20 and Q3 = 40, find Quartile Deviation.', solution: 'QD = (40 - 20) / 2 = 20 / 2 = 10.', tip: '(Q3 - Q1)/2.' }],
                  commonMistakes: ['Confusing QD with Mean Deviation.'],
                  examStrategy: 'Memorize partition value formulas.',
                  revisionSummary: ['QD = (Q3 - Q1)/2', 'Q2 = Median']
                }
              }
            ]
          },
          {
            id: 'p2-stat-prob-inference',
            title: '2. Probability, Sampling & Statistical Inference',
            difficulty: 'Hard',
            subtopics: [
              {
                id: 'p2-stat-bayes-testing',
                title: 'Bayes Theorem, Binomial/Poisson/Normal Distributions & Z/t/F Tests',
                completed: false,
                confidence: 2,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Probability distributions, sampling techniques, hypothesis testing (Z, t, Chi-square, F tests).', importance: 'Advanced JSO Paper II section.', examWeightage: '25-30 Questions', questionTypes: ['Binomial distribution mean = np', 'Poisson distribution mean = variance = λ', 'Hypothesis test errors'] },
                  concepts: ['Binomial: Mean = np, Var = npq (Var < Mean). Poisson: Mean = Var = λ.'],
                  formulas: ['Type I Error = Reject H0 when H0 is true (α)', 'Type II Error = Accept H0 when H0 is false (β)'],
                  shortcuts: ['In Poisson distribution, Mean is ALWAYS equal to Variance!'],
                  examples: [{ question: 'In Poisson distribution, if mean is 4, what is the variance?', solution: 'Variance = Mean = 4.', tip: 'Mean = Variance in Poisson.' }],
                  commonMistakes: ['Confusing Type I error (alpha) with Type II error (beta).'],
                  examStrategy: 'Focus on properties of Binomial, Poisson, and Normal distributions.',
                  revisionSummary: ['Poisson: Mean = Variance = λ', 'Binomial: Var = npq < Mean', 'Type I error = Reject True H0']
                }
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'tier-2-paper-3',
    title: 'Tier 2 (Mains) — Paper III (Finance & Economics)',
    description: 'Only for Assistant Audit Officer (AAO) Post | 100 Questions | 200 Marks | 2 Hours',
    subjects: [
      {
        id: 'paper3-fin-acc',
        title: 'PART A: Financial Accounting & Accounts',
        icon: 'Award',
        color: 'emerald',
        description: '40 Questions | 80 Marks | -0.50 Negative Marking',
        topics: [
          {
            id: 'p3-accounting-basics',
            title: 'Financial Accounting & GAAP & Books of Entry',
            difficulty: 'Medium',
            subtopics: [
              {
                id: 'p3-gaap-journal-ledger',
                title: 'GAAP, Double Entry, Trial Balance, Rectification & BRS',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Accounting concepts, double entry book-keeping, journal entries, ledgers, trial balance, and Bank Reconciliation Statement.', importance: 'Core section of AAO Part A.', examWeightage: '20 Questions', questionTypes: ['Identify Debit/Credit rule', 'BRS adjustment', 'Capital vs Revenue expenditure'] },
                  concepts: ['Golden Rules of Accounting: Real Account (Debit what comes in, Credit what goes out), Personal Account (Debit the receiver, Credit the giver), Nominal Account (Debit all expenses, Credit all incomes).'],
                  formulas: ['Assets = Liabilities + Capital'],
                  shortcuts: ['Nominal Account rule: Expenses = Debit, Income = Credit.'],
                  examples: [{ question: 'Salaries paid to staff is categorized under which account?', solution: 'Nominal Account (Expense). Debit all expenses.', tip: 'Expenses are Nominal accounts.' }],
                  commonMistakes: ['Confusing Capital Expenditure (long term asset) with Revenue Expenditure (routine operational expense).'],
                  examStrategy: 'Apply Golden Rules of Accounting.',
                  revisionSummary: ['Real: Debit in, Credit out', 'Personal: Debit receiver, Credit giver', 'Nominal: Debit expense, Credit income']
                }
              }
            ]
          }
        ]
      },
      {
        id: 'paper3-econ-gov',
        title: 'PART B: Economics & Governance',
        icon: 'Globe',
        color: 'amber',
        description: '60 Questions | 120 Marks | -0.50 Negative Marking',
        topics: [
          {
            id: 'p3-micro-macro-econ',
            title: 'CAG, Finance Commission, Demand/Supply & Indian Economy',
            difficulty: 'Medium',
            subtopics: [
              {
                id: 'p3-cag-demand-supply-rbi',
                title: 'CAG (Art 148), Law of Demand, Market Forms, Money & Banking (RBI)',
                completed: false,
                confidence: 3,
                notes: '',
                bookmarked: false,
                lastStudied: null,
                revisionDue: null,
                content: {
                  overview: { definition: 'Comptroller & Auditor General of India (Art 148), Demand elasticity, market structures (Monopoly, Oligopoly), and RBI monetary tools.', importance: 'Core section of AAO Part B (120 Marks).', examWeightage: '30 Questions', questionTypes: ['CAG Constitutional Article 148', 'Repo Rate & Reverse Repo', 'Price Elasticity of Demand'] },
                  concepts: ['CAG of India is appointed under Article 148 of Indian Constitution.', 'Repo Rate: Rate at which RBI lends money to commercial banks.'],
                  formulas: ['Elasticity of Demand Ep = (% Change in Q) / (% Change in P)'],
                  shortcuts: ['When RBI increases Repo Rate -> Money supply decreases -> Inflation controlled.'],
                  examples: [{ question: 'Which Article of Indian Constitution provides for CAG of India?', solution: 'Article 148.', tip: 'Art 148 = CAG of India.' }],
                  commonMistakes: ['Confusing Repo Rate with Bank Rate.'],
                  examStrategy: 'Revise Articles 148 (CAG) and 280 (Finance Commission).',
                  revisionSummary: ['Art 148 = CAG', 'Art 280 = Finance Commission', 'Repo Rate increase => Reduces Money Supply']
                }
              }
            ]
          }
        ]
      }
    ]
  }
];

export const DEFAULT_DAILY_GOALS = [
  {
    id: 'goal-1',
    subject: 'B. Quantitative Aptitude',
    topic: 'Arithmetic',
    subtopic: 'Percentage & Net Change',
    targetMinutes: 45,
    completed: false,
    subtopicId: 'quant-percentage-main'
  },
  {
    id: 'goal-2',
    subject: 'A. General Intelligence & Reasoning',
    topic: 'Verbal Reasoning',
    subtopic: 'Coding–Decoding',
    targetMinutes: 30,
    completed: false,
    subtopicId: 'reas-coding-decoding'
  },
  {
    id: 'goal-3',
    subject: 'C. English Language & Comprehension',
    topic: 'Grammar & Usage',
    subtopic: 'Spot the Error & Sentence Improvement',
    targetMinutes: 45,
    completed: false,
    subtopicId: 'eng-spot-error'
  },
  {
    id: 'goal-4',
    subject: 'D. General Awareness',
    topic: 'Static GK & History, Polity, Geography',
    subtopic: 'Indian Polity, Constitution & Fundamental Rights',
    targetMinutes: 60,
    completed: false,
    subtopicId: 'ga-polity-constitution'
  }
];

export const SEED_TEST_RESULTS = [
  {
    id: 'test-101',
    name: 'SSC CGL Tier 1 Mock Test 01',
    date: '2026-08-10',
    tier: 'Tier 1',
    type: 'Full Mock',
    totalQuestions: 100,
    correct: 62,
    wrong: 16,
    unattempted: 22,
    marksPerCorrect: 2,
    negativePerWrong: 0.5,
    totalMarks: 200,
    score: 116.0,
    accuracy: 79.4,
    attemptPct: 78.0,
    negativeLost: 8.0
  },
  {
    id: 'test-102',
    name: 'SSC CGL Tier 1 Mock Test 02',
    date: '2026-08-15',
    tier: 'Tier 1',
    type: 'Full Mock',
    totalQuestions: 100,
    correct: 67,
    wrong: 14,
    unattempted: 19,
    marksPerCorrect: 2,
    negativePerWrong: 0.5,
    totalMarks: 200,
    score: 127.0,
    accuracy: 82.7,
    attemptPct: 81.0,
    negativeLost: 7.0
  },
  {
    id: 'test-103',
    name: 'SSC CGL Tier 1 Mock Test 03',
    date: '2026-08-20',
    tier: 'Tier 1',
    type: 'Full Mock',
    totalQuestions: 100,
    correct: 72,
    wrong: 12,
    unattempted: 16,
    marksPerCorrect: 2,
    negativePerWrong: 0.5,
    totalMarks: 200,
    score: 138.0,
    accuracy: 85.7,
    attemptPct: 84.0,
    negativeLost: 6.0
  }
];
