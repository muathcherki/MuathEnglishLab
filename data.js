/* Muath's English Lab — learning content
   Add a lesson to LESSONS or an exam to EXAMS and the UI updates automatically. */

const LESSONS = [
  {
    id: 'grammar-present-perfect',
    category: 'Grammar',
    level: 'B1',
    title: 'Present perfect',
    rule: 'have/has + past participle: a past action linked to now.',
    example: 'I have finished my homework.',
    question: 'She ___ here since 2020.',
    options: ['lives', 'has lived', 'is living'],
    answer: 1,
    explanation: '"Since 2020" points from the past to now, so we use the present perfect: has lived.'
  },
  {
    id: 'grammar-past-perfect',
    category: 'Grammar',
    level: 'B1',
    title: 'Past perfect',
    rule: 'had + past participle: the earlier of two past actions.',
    example: 'The bus had left when I arrived.',
    question: 'After he ___, he slept.',
    options: ['had eaten', 'eats', 'has eaten'],
    answer: 0,
    explanation: 'Eating happened before sleeping, so the earlier past action takes "had eaten".'
  },
  {
    id: 'grammar-first-conditional',
    category: 'Grammar',
    level: 'A2',
    title: 'First conditional',
    rule: 'If + present, will + verb: a likely future.',
    example: 'If it rains, we will stay in.',
    question: 'If you study, you ___ pass.',
    options: ['would', 'will', 'did'],
    answer: 1,
    explanation: 'A real, likely future result uses "will" in the main clause.'
  },
  {
    id: 'grammar-second-conditional',
    category: 'Grammar',
    level: 'B1',
    title: 'Second conditional',
    rule: 'If + past, would + verb: an imagined situation.',
    example: 'If I had time, I would travel.',
    question: 'If I ___ rich, I would help.',
    options: ['am', 'were', 'will be'],
    answer: 1,
    explanation: 'Unreal or imaginary conditions use "were" for all subjects: "If I were rich...".'
  },
  {
    id: 'grammar-passive-voice',
    category: 'Grammar',
    level: 'B1',
    title: 'Passive voice',
    rule: 'be + past participle: the action matters more than who did it.',
    example: 'The school was built in 1990.',
    question: 'English ___ all over the world.',
    options: ['speaks', 'is spoken', 'speaking'],
    answer: 1,
    explanation: 'English is the receiver of the action, so we need the passive: "is spoken".'
  },
  {
    id: 'grammar-reported-speech',
    category: 'Grammar',
    level: 'B1',
    title: 'Reported speech',
    rule: 'Move the tense one step back after a past reporting verb.',
    example: 'She said she was tired.',
    question: 'He said he ___ busy.',
    options: ['is', 'was', 'will be'],
    answer: 1,
    explanation: 'After "said", the present "is" backshifts to the past "was".'
  },
  {
    id: 'grammar-relative-clauses',
    category: 'Grammar',
    level: 'B1',
    title: 'Relative clauses',
    rule: 'who for people, which for things, where for places.',
    example: 'The man who called is my uncle.',
    question: 'The city ___ I was born is small.',
    options: ['who', 'which', 'where'],
    answer: 2,
    explanation: '"City" is a place, so the relative adverb is "where".'
  },
  {
    id: 'grammar-modals',
    category: 'Grammar',
    level: 'A2',
    title: 'Modals',
    rule: 'must for obligation, should for advice, might for possibility.',
    example: 'You should rest.',
    question: 'It is cloudy. It ___ rain.',
    options: ['might', 'must to', 'should to'],
    answer: 0,
    explanation: '"Might" expresses a possibility. Modals are never followed by "to".'
  },
  {
    id: 'grammar-third-conditional',
    category: 'Grammar',
    level: 'B2',
    title: 'Third conditional',
    rule: 'If + had + past participle, would have + past participle: an unreal past.',
    example: 'If I had known, I would have helped.',
    question: 'If we ___ earlier, we would have caught the train.',
    options: ['left', 'had left', 'would leave'],
    answer: 1,
    explanation: 'For a past situation that did not happen, use "if + had left" with "would have caught".'
  },
  {
    id: 'grammar-used-to',
    category: 'Grammar',
    level: 'A2',
    title: 'Used to',
    rule: 'used to + verb: past habits or states that are no longer true.',
    example: 'I used to walk to school.',
    question: 'There ___ a cinema on this street.',
    options: ['used to be', 'use to be', 'was used to be'],
    answer: 0,
    explanation: '"Used to be" describes a state in the past that has changed.'
  },
  {
    id: 'vocab-education',
    category: 'Vocabulary',
    level: 'B1',
    title: 'Education',
    rule: 'literacy, dropout, tuition, curriculum, scholarship.',
    example: 'She won a scholarship.',
    question: 'Money paid for lessons is...',
    options: ['literacy', 'tuition', 'dropout'],
    answer: 1,
    explanation: '"Tuition" is the fee paid for teaching or lessons.'
  },
  {
    id: 'vocab-technology',
    category: 'Vocabulary',
    level: 'A2',
    title: 'Technology',
    rule: 'device, software, innovation, gadget, network.',
    example: 'The phone is a useful device.',
    question: 'A new idea or method is an...',
    options: ['innovation', 'network', 'device'],
    answer: 0,
    explanation: 'An "innovation" is a newly introduced idea, method, or invention.'
  },
  {
    id: 'vocab-environment',
    category: 'Vocabulary',
    level: 'B1',
    title: 'Environment',
    rule: 'pollution, recycle, drought, renewable, waste.',
    example: 'Solar power is renewable.',
    question: 'A long time without rain is a...',
    options: ['waste', 'drought', 'flood'],
    answer: 1,
    explanation: 'A "drought" is a long period with little or no rain.'
  },
  {
    id: 'vocab-phrasal-verbs',
    category: 'Vocabulary',
    level: 'B1',
    title: 'Phrasal verbs',
    rule: 'give up (stop), look after (care for), carry out (do).',
    example: 'Never give up.',
    question: 'Nurses ___ patients.',
    options: ['look after', 'give up', 'look up'],
    answer: 0,
    explanation: '"Look after" means to take care of someone.'
  },
  {
    id: 'vocab-health',
    category: 'Vocabulary',
    level: 'A2',
    title: 'Health & fitness',
    rule: 'balanced diet, exercise, insomnia, recover, dehydrate.',
    example: 'Drink water so you do not dehydrate.',
    question: 'Difficulty falling asleep is called...',
    options: ['insomnia', 'dehydration', 'recovery'],
    answer: 0,
    explanation: '"Insomnia" is the inability to sleep comfortably.'
  },
  {
    id: 'vocab-work',
    category: 'Vocabulary',
    level: 'B1',
    title: 'Work & careers',
    rule: 'applicant, CV, promotion, deadline, colleague.',
    example: 'The deadline is Friday.',
    question: 'A person applying for a job is an...',
    options: ['colleague', 'applicant', 'employer'],
    answer: 1,
    explanation: 'An "applicant" is someone who applies for a position.'
  },
  {
    id: 'writing-linking-words',
    category: 'Writing',
    level: 'B1',
    title: 'Linking words',
    rule: 'however (contrast), moreover (addition), therefore (result).',
    example: 'It was late; therefore, we left.',
    question: 'It is cheap. ___, it is good.',
    options: ['However', 'Moreover', 'Unless'],
    answer: 1,
    explanation: '"Moreover" adds a second positive point in the same direction.'
  },
  {
    id: 'writing-formal-email',
    category: 'Writing',
    level: 'A2',
    title: 'Formal email',
    rule: 'Greeting, reason for writing, details, polite closing.',
    example: 'I am writing to ask about the course.',
    question: 'Best formal closing:',
    options: ['See ya', 'Yours sincerely', 'Bye bye'],
    answer: 1,
    explanation: '"Yours sincerely" is the standard formal closing when you know the recipient\'s name.'
  },
  {
    id: 'writing-opinion-essay',
    category: 'Writing',
    level: 'B2',
    title: 'Opinion essay',
    rule: 'Introduction, two arguments, the other view, conclusion.',
    example: 'In my opinion, reading matters.',
    question: 'Which introduces an opinion?',
    options: ['In my view', 'For example', 'Finally'],
    answer: 0,
    explanation: '"In my view" clearly signals your personal position.'
  },
  {
    id: 'writing-discursive',
    category: 'Writing',
    level: 'B2',
    title: 'Discussing both sides',
    rule: 'present both views fairly, then give a balanced conclusion.',
    example: 'While some people argue that..., others believe that...',
    question: 'Which phrase introduces a contrasting view?',
    options: ['On the other hand', 'In addition', 'For instance'],
    answer: 0,
    explanation: '"On the other hand" introduces the opposing side of an argument.'
  },
  {
    id: 'speaking-giving-advice',
    category: 'Speaking',
    level: 'A2',
    title: 'Giving advice',
    rule: "Why don't you...? You'd better... If I were you...",
    example: "If I were you, I would apologise.",
    question: "If I ___ you, I'd wait.",
    options: ['am', 'were', 'be'],
    answer: 1,
    explanation: 'Advice with "If I were you" uses the unreal past "were".'
  },
  {
    id: 'speaking-apologising',
    category: 'Speaking',
    level: 'B1',
    title: 'Apologising',
    rule: "I'm sorry for + -ing. I apologise for...",
    example: "I'm sorry for being late.",
    question: 'Sorry for ___ you.',
    options: ['interrupt', 'interrupting', 'to interrupt'],
    answer: 1,
    explanation: 'After "sorry for", use the -ing form: "interrupting".'
  },
  {
    id: 'speaking-agreeing',
    category: 'Speaking',
    level: 'B1',
    title: 'Agreeing',
    rule: "I couldn't agree more. I see your point, but...",
    example: 'I see your point, but I disagree.',
    question: 'Which shows strong agreement?',
    options: ["I couldn't agree more", 'I doubt it', 'Not really'],
    answer: 0,
    explanation: '"I couldn\'t agree more" is a strong, natural way to agree completely.'
  },
  {
    id: 'speaking-clarifying',
    category: 'Speaking',
    level: 'B2',
    title: 'Clarifying',
    rule: 'Could you clarify...? What I mean is... Do you mean that...?',
    example: 'Could you explain what you mean by "renewable"?',
    question: 'You did not understand a point. You say:',
    options: ['Sorry, could you clarify that?', 'I totally disagree with that.', 'Let me change the subject.'],
    answer: 0,
    explanation: '"Could you clarify that?" politely asks someone to explain their point again.'
  },
  /* --- Additional lessons inspired by the Learn Library topics --- */
  {
    id: 'grammar-reported-questions',
    category: 'Grammar',
    level: 'B1',
    title: 'Reported questions',
    rule: 'Use statement word order (subject + verb) and remove do/does/did.',
    example: '"Where do you live?" → He asked me where I lived.',
    question: 'She asked me where ___.',
    options: ['do I live', 'I lived', 'I live'],
    answer: 1,
    explanation: 'Reported questions use statement order and backshift the tense: "where I lived".'
  },
  {
    id: 'grammar-zero-conditional',
    category: 'Grammar',
    level: 'A2',
    title: 'Zero conditional',
    rule: 'If + present, present: facts and general truths.',
    example: 'If you heat ice, it melts.',
    question: 'If you mix blue and yellow, you ___ green.',
    options: ['got', 'get', 'will get'],
    answer: 1,
    explanation: 'General truths take the present simple in both clauses: "you get".'
  },
  {
    id: 'grammar-wishes',
    category: 'Grammar',
    level: 'B2',
    title: 'Wishes',
    rule: 'wish + past simple for a present regret; wish + would for a desired change.',
    example: 'I wish I had more free time.',
    question: 'I wish I ___ closer to school.',
    options: ['am', 'were', 'will be'],
    answer: 1,
    explanation: 'Present wishes use the past simple, with "were" for all subjects.'
  },
  {
    id: 'grammar-gerund-infinitive',
    category: 'Grammar',
    level: 'B1',
    title: 'Gerund vs infinitive',
    rule: 'enjoy, avoid, mind + -ing; want, decide, hope + to + verb.',
    example: 'She enjoys reading novels.',
    question: 'He avoided ___ the question.',
    options: ['to answer', 'answering', 'answer'],
    answer: 1,
    explanation: '"Avoid" is followed by the -ing form: "answering".'
  },
  {
    id: 'grammar-articles',
    category: 'Grammar',
    level: 'A2',
    title: 'Articles: a, an, the',
    rule: 'an before a vowel sound, a before a consonant sound, the for a specific noun.',
    example: 'She is an honest person.',
    question: 'We need ___ hour to finish.',
    options: ['a', 'an', 'the'],
    answer: 1,
    explanation: '"Hour" begins with a vowel sound (silent h), so we use "an".'
  },
  {
    id: 'grammar-reflexive',
    category: 'Grammar',
    level: 'A2',
    title: 'Reflexive pronouns',
    rule: 'myself, yourself, himself, ourselves… when subject and object are the same person.',
    example: 'He taught himself French.',
    question: 'The children enjoyed ___ at the party.',
    options: ['them', 'themselves', 'their'],
    answer: 1,
    explanation: 'The object refers back to "the children", so use "themselves".'
  },
  {
    id: 'grammar-stative-verbs',
    category: 'Grammar',
    level: 'B1',
    title: 'Stative verbs',
    rule: 'own, know, believe, like describe states and are not normally used in continuous tenses.',
    example: 'I have known her for years.',
    question: 'She ___ that car since 2019.',
    options: ['is owning', 'owns', 'has owned'],
    answer: 2,
    explanation: '"Own" is stative; with "since" we use the present perfect: "has owned".'
  },
  {
    id: 'grammar-time-expressions',
    category: 'Grammar',
    level: 'A2',
    title: 'Time expressions',
    rule: 'for + duration (three days); since + starting point (2015); ago + finished past.',
    example: 'I have lived here for five years.',
    question: 'They have been friends ___ 2015.',
    options: ['for', 'since', 'ago'],
    answer: 1,
    explanation: '"2015" is a starting point, so the correct preposition is "since".'
  },
  {
    id: 'grammar-deduction',
    category: 'Grammar',
    level: 'B2',
    title: 'Modals of deduction',
    rule: "must be for a strong logical conclusion; can't be for a logical impossibility.",
    example: 'The ground is wet. It must have rained.',
    question: 'The lights are off and nobody answers. They ___ at home.',
    options: ["mustn't be", "can't be", 'might be'],
    answer: 1,
    explanation: 'A strong negative deduction uses "can\'t be". "Mustn\'t" expresses prohibition, not deduction.'
  },
  {
    id: 'grammar-future-passive',
    category: 'Grammar',
    level: 'B1',
    title: 'Future passive',
    rule: 'will be + past participle when the action happens in the future.',
    example: 'The new library will be opened next month.',
    question: 'A new bridge ___ next year.',
    options: ['will build', 'will be built', 'is building'],
    answer: 1,
    explanation: 'The bridge receives the action in the future: "will be built".'
  },
  {
    id: 'vocab-prefixes',
    category: 'Vocabulary',
    level: 'B1',
    title: 'Prefixes',
    rule: 'un-, in-, im-, dis-, re- change meaning or repeat an action.',
    example: 'happy → unhappy; possible → impossible.',
    question: 'Which prefix makes "possible" negative?',
    options: ['un-', 'im-', 'dis-'],
    answer: 1,
    explanation: 'Before "p", the negative prefix is "im-": "impossible".'
  },
  {
    id: 'vocab-suffixes',
    category: 'Vocabulary',
    level: 'B1',
    title: 'Suffixes',
    rule: '-ness, -tion, -ment form nouns; -ly forms adverbs; -ful / -less form adjectives.',
    example: 'kind → kindness; hope → hopeless.',
    question: 'The noun form of "kind" is...',
    options: ['kindness', 'kindly', 'unkind'],
    answer: 0,
    explanation: 'The suffix "-ness" turns the adjective "kind" into a noun.'
  },
  {
    id: 'vocab-collocations',
    category: 'Vocabulary',
    level: 'B2',
    title: 'Collocations',
    rule: 'Collocations are words that naturally go together: make a decision, take a risk.',
    example: 'She made a decision to study abroad.',
    question: 'Choose the natural collocation:',
    options: ['make a decision', 'do a decision', 'say a decision'],
    answer: 0,
    explanation: '"Make a decision" is the standard combination in English.'
  },
  {
    id: 'writing-formal-salutation',
    category: 'Writing',
    level: 'B1',
    title: 'Formal letter openings',
    rule: 'Use Dear Mr/Ms + surname when you know the name, or Dear Sir/Madam when you do not.',
    example: 'Dear Mr Smith, I am writing to…',
    question: 'Which salutation starts a formal letter to a known principal?',
    options: ['Dear Mr Smith,', 'Hi there,', 'Hey!'],
    answer: 0,
    explanation: '"Dear Mr Smith," is polite and formal; "Hi" and "Hey" are informal.'
  },
  {
    id: 'writing-punctuation',
    category: 'Writing',
    level: 'A2',
    title: 'Punctuation rules',
    rule: 'Use a semicolon or full stop before however, and a comma after it.',
    example: 'It was late; however, we continued.',
    question: 'Choose the correctly punctuated sentence.',
    options: ['However, it rained; we stayed in.', 'However it rained, we stayed in', 'However; it rained we stayed in.'],
    answer: 0,
    explanation: '"However" takes a comma after it and is separated from the previous clause by a semicolon or full stop.'
  },
  {
    id: 'writing-expository',
    category: 'Writing',
    level: 'B2',
    title: 'Expository essays',
    rule: 'An expository essay explains a topic with facts, examples and clear organization.',
    example: 'This essay explains how recycling works.',
    question: 'What is the main purpose of an expository essay?',
    options: ['To explain a topic with facts', 'To tell a personal story', 'To argue for one side only'],
    answer: 0,
    explanation: 'Expository writing informs and explains using evidence, not narrative or persuasion.'
  },
  {
    id: 'writing-cause-effect',
    category: 'Writing',
    level: 'B1',
    title: 'Cause and effect links',
    rule: 'because / since introduce a cause; therefore / as a result introduce an effect.',
    example: 'It rained heavily; as a result, the match was cancelled.',
    question: 'Which phrase introduces a result?',
    options: ['As a result', 'In contrast', 'For example'],
    answer: 0,
    explanation: '"As a result" signals the consequence of something mentioned before.'
  },
  {
    id: 'speaking-opinions',
    category: 'Speaking',
    level: 'A2',
    title: 'Asking for opinions',
    rule: "What do you think…? How do you feel about…? Do you think…?",
    example: 'What do you think about online learning?',
    question: 'Which question asks for someone\'s opinion?',
    options: ['What do you think about it?', 'Where do you live?', 'Did you finish it?'],
    answer: 0,
    explanation: '"What do you think about it?" invites the other person to share their opinion.'
  },
  {
    id: 'speaking-polite-disagreement',
    category: 'Speaking',
    level: 'B1',
    title: 'Polite disagreement',
    rule: 'I see your point, but… / I\'m not sure I agree because… soften a disagreement.',
    example: 'I see your point, but I disagree.',
    question: 'Which is a polite way to disagree?',
    options: ['I see your point, but I disagree.', 'You are completely wrong.', 'That is silly.'],
    answer: 0,
    explanation: 'Acknowledging the other view first makes disagreement respectful.'
  },
  {
    id: 'speaking-cause-effect',
    category: 'Speaking',
    level: 'B1',
    title: 'Giving reasons',
    rule: 'because of / due to + noun; because + clause; so + result.',
    example: 'Because of the traffic, we were late.',
    question: '___ the rain, the match was cancelled.',
    options: ['Because of', 'Although', 'In addition to'],
    answer: 0,
    explanation: '"Because of" is followed by a noun phrase ("the rain") to give the cause.'
  }
];

const EXAMS = [
  {
    id: 'bac-community',
    title: 'Bac practice: Community literacy',
    level: 'B1',
    subtitle: 'Reading comprehension, grammar in context, and a short writing task.',
    timeLimit: 20 * 60,
    reading: {
      title: 'Never too late to learn',
      text: 'Salma lives in a small village. Last year, she noticed that many women there could not read. With two friends, she started free evening classes in an empty room of the local school. At first, only five women came. Six months later, there were more than thirty. Some of them can now read medicine labels and help their children with homework. Salma says the hardest part was not teaching, but convincing families that it is never too late to learn.',
      questions: [
        {
          id: 'q1', section: 'Reading',
          prompt: '1. The classes take place in',
          options: ['a library', 'a school', "Salma's house"],
          answer: 'a school',
          explanation: 'The text says the classes are held "in an empty room of the local school".'
        },
        {
          id: 'q2', section: 'Reading',
          prompt: '2. At first there were',
          options: ['five women', 'thirty women', 'two women'],
          answer: 'five women',
          explanation: '"At first, only five women came." The thirty came six months later.'
        },
        {
          id: 'q3', section: 'Reading',
          prompt: '3. The hardest part was',
          options: ['teaching', 'finding books', 'persuading families'],
          answer: 'persuading families',
          explanation: 'Salma says the hardest part was "convincing families" — "persuading" is a synonym.'
        },
        {
          id: 'q4', section: 'Language',
          prompt: '4. If more people volunteered, illiteracy ___ decrease.',
          options: ['will', 'would', 'did'],
          answer: 'would',
          explanation: 'Second conditional: "If + past (volunteered), would + verb (decrease)".'
        },
        {
          id: 'q5', section: 'Language',
          prompt: '5. The classes ___ by Salma.',
          options: ['were started', 'started by', 'have starting'],
          answer: 'were started',
          explanation: 'Passive voice in the past: "were + past participle (started)".'
        },
        {
          id: 'q6', section: 'Language',
          prompt: '6. She was tired; ___, she continued.',
          options: ['because', 'however', 'so that'],
          answer: 'however',
          explanation: '"However" shows contrast between being tired and continuing.'
        }
      ]
    },
    writing: {
      kind: 'essay',
      prompt: 'Write about 100 words: how can young people help their community?',
      minWords: 90,
      tips: ['Give 2–3 concrete ideas', 'Use linking words (however, moreover, therefore)', 'End with a short conclusion']
    }
  },
  {
    id: 'bac-green-school',
    title: 'Bac practice: A greener school',
    level: 'B2',
    subtitle: 'A second timed exam with new reading, grammar, and writing tasks.',
    timeLimit: 20 * 60,
    reading: {
      title: 'The recycling classroom',
      text: 'When Youssef noticed that his school threw away almost a hundred plastic bottles every day, he decided to act. He asked the head teacher for permission to place recycling bins in every corridor and convinced the science club to weigh the collected plastic each week. Within two months, the school had recycled more than 4,000 bottles. The money from the recycling programme was used to buy new books for the library. Youssef believes that small habits, repeated by many people, can change a whole community.',
      questions: [
        {
          id: 'q1', section: 'Reading',
          prompt: '1. Youssef first became concerned about',
          options: ['the number of plastic bottles', 'the price of library books', 'the size of the science club'],
          answer: 'the number of plastic bottles',
          explanation: 'He noticed the school "threw away almost a hundred plastic bottles every day".'
        },
        {
          id: 'q2', section: 'Reading',
          prompt: '2. Who helped weigh the plastic?',
          options: ['The head teacher', 'The science club', 'The library staff'],
          answer: 'The science club',
          explanation: '"He convinced the science club to weigh the collected plastic each week."'
        },
        {
          id: 'q3', section: 'Reading',
          prompt: '3. The recycling money was spent on',
          options: ['new bins', 'new books', 'a new playground'],
          answer: 'new books',
          explanation: '"The money ... was used to buy new books for the library."'
        },
        {
          id: 'q4', section: 'Language',
          prompt: '4. By the time the project ended, they ___ over 4,000 bottles.',
          options: ['recycled', 'had recycled', 'have recycled'],
          answer: 'had recycled',
          explanation: 'Past perfect describes an action completed before another past moment.'
        },
        {
          id: 'q5', section: 'Language',
          prompt: '5. The bins ___ in every corridor last month.',
          options: ['placed', 'were placed', 'are placing'],
          answer: 'were placed',
          explanation: 'Past passive: the bins did not place themselves — "were placed".'
        },
        {
          id: 'q6', section: 'Language',
          prompt: '6. Recycling is cheap; ___, it protects the environment.',
          options: ['moreover', 'although', 'unless'],
          answer: 'moreover',
          explanation: '"Moreover" adds a further advantage in the same direction.'
        }
      ]
    },
    writing: {
      kind: 'email',
      prompt: 'Write about 100 words: an email to your school principal suggesting one change to make the school greener.',
      minWords: 90,
      tips: ['Start with a formal greeting (Dear Mr/Ms ...)', 'State your reason for writing clearly', 'End with "Yours sincerely"']
    }
  }
];
