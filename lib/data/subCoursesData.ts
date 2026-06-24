export interface SubCourseDetail {
  title: string;
  icon: string;
  level: string;
  parentPath: string;
  parentSlug: string;
  whatWeLearn: string[];
  howItHelps: string;
  improvements: string[];
  metadata: {
    title: string;
    description: string;
  };
}

export const subCoursesData: Record<string, Record<string, SubCourseDetail>> = {
  'phonics-reading': {
    'letter-sounds': {
      title: 'Letter Sounds & Blending',
      icon: '🔤',
      level: 'Level 1 – Phonics Foundation',
      parentPath: '/courses/phonics-reading',
      parentSlug: 'phonics-reading',
      whatWeLearn: [
        'All 44 basic phonemes (individual letter sounds) of the English language.',
        'Auditory segmenting: breaking words down into individual sounds (e.g., "dog" has /d/, /o/, /g/).',
        'Blending techniques: sliding sounds together smoothly to read complete words without hesitating.',
        'Correct lowercase and uppercase letter formation paired with sound association.'
      ],
      howItHelps: 'It removes the need to guess or memorize words visually. Instead of relying on short-term sight memory, children gain a systematic key to decode, sound out, and pronounce any new word they see.',
      improvements: [
        'Phonemic awareness and letter recognition speed.',
        'Articulation of initial, middle, and final consonant sounds.',
        'Confidence to sound out unknown words independently.'
      ],
      metadata: {
        title: 'Letter Sounds & Blending Details | Sound Safari Academy',
        description: 'Explore the details of Level 1 Phonics: what we learn, how it helps your child, and what reading skills it improves.'
      }
    },
    'words-sentences': {
      title: 'Word & Sentence Reading',
      icon: '📚',
      level: 'Level 1 – Phonics Foundation',
      parentPath: '/courses/phonics-reading',
      parentSlug: 'phonics-reading',
      whatWeLearn: [
        'Blending Consonant-Vowel-Consonant (CVC) words (e.g., bat, pin, mug).',
        'Consonant blends (e.g., st-, fl-, br-) and digraphs (e.g., ch, sh, th).',
        'High-frequency sight words (e.g., the, was, they) that do not follow standard phonics rules.',
        'Tracking words left-to-right, understanding word spacing, and recognizing basic punctuation (periods and question marks).'
      ],
      howItHelps: 'It transitions children from calling out isolated sounds to reading continuous text. This bridges the gap between sound recognition and reading comprehension, enabling children to read simple books on their own.',
      improvements: [
        'Word decoding speed and accuracy.',
        'Basic sentence comprehension and context-clue usage.',
        'Vocabulary expansion and simple sentence construction.'
      ],
      metadata: {
        title: 'Word & Sentence Reading Details | Sound Safari Academy',
        description: 'Explore the details of Word & Sentence Reading in Phonics: what we learn, how it helps your child, and the reading skills it improves.'
      }
    },
    'pronunciation-fluency': {
      title: 'Improve Pronunciation & Fluency',
      icon: '🎙️',
      level: 'Level 1 – Phonics Foundation',
      parentPath: '/courses/phonics-reading',
      parentSlug: 'phonics-reading',
      whatWeLearn: [
        'Soft vs. hard letter sounds (e.g., soft c in city vs. hard c in cat).',
        'Correct mouth, lip, and tongue positioning for articulation of difficult sound blends.',
        'Reading with expression: modulating voice pitch to match character feelings and pausing at punctuation.',
        'Continuous paragraph reading without stammering or skipping words.'
      ],
      howItHelps: 'It ensures children read clearly and at a natural, engaging rhythm. Rather than flat, robotic reading, kids learn to speak with natural voice modulations and expression.',
      improvements: [
        'Accent correction and clear verbal articulation.',
        'Expressive reading and speech delivery.',
        'Public reading comfort and elimination of hesitation.'
      ],
      metadata: {
        title: 'Pronunciation & Fluency Details | Sound Safari Academy',
        description: 'Explore the details of Pronunciation & Fluency in Phonics: what we learn, how it helps your child, and what skills it improves.'
      }
    }
  },
  'spelling-rules': {
    'rules-mastery': {
      title: 'Master 20 Spelling Rules',
      icon: '✍️',
      level: 'Level 2 – Spelling Rules',
      parentPath: '/courses/spelling-rules',
      parentSlug: 'spelling-rules',
      whatWeLearn: [
        'The Doubling Rule (1-1-1 rule): when to double consonants before adding suffixes.',
        'Silent E rules: dropping the silent e (e.g., hope into hoping) or keeping it (e.g., safety).',
        'Changing Y to I rules for plurals and suffix endings (e.g., carry into carried).',
        'Systematic syllable division strategies to break down long words.'
      ],
      howItHelps: 'Instead of memorizing endless, confusing lists, kids learn the rules and formulas of English spelling, giving them a structural logical framework to write correctly.',
      improvements: [
        'Structured spelling accuracy in essays and daily writing.',
        'Logical reasoning skills applied to spelling patterns.',
        'Memory recall efficiency and independence in writing.'
      ],
      metadata: {
        title: 'Spelling Rules Mastery Details | Sound Safari Academy',
        description: 'Explore the details of Level 2 Spelling: what we learn, how it helps your child, and what spelling skills it improves.'
      }
    },
    'spelling-accuracy': {
      title: 'Improve Spelling Accuracy',
      icon: '🎯',
      level: 'Level 2 – Spelling Rules',
      parentPath: '/courses/spelling-rules',
      parentSlug: 'spelling-rules',
      whatWeLearn: [
        'Fixing letter reversal issues (b/d, p/q confusions) using tactile and visual exercises.',
        'Vowel sound differentiation: short vowels vs. long vowels and how they trigger spelling changes.',
        'Silent letter combinations (e.g., -mb in climb, wr- in write, kn- in knee).',
        'Homophones and near-homophones (there/their/they’re, its/it’s, wear/where) and when to use which.'
      ],
      howItHelps: 'It eliminates repetitive writing errors that lower marks in school tests and exams. Kids build strong self-editing habits and catch their own spelling mistakes.',
      improvements: [
        'Classwork and exam spelling marks.',
        'Correction of common spelling confusions and visual letter mix-ups.',
        'Self-editing speed and mindfulness in school dictations.'
      ],
      metadata: {
        title: 'Spelling Accuracy Details | Sound Safari Academy',
        description: 'Explore the details of Spelling Accuracy in Spelling Rules: what we learn, how it helps your child, and what spelling skills it improves.'
      }
    },
    'word-formation': {
      title: 'Build Reading & Word Formation Confidence',
      icon: '🧠',
      level: 'Level 2 – Spelling Rules',
      parentPath: '/courses/spelling-rules',
      parentSlug: 'spelling-rules',
      whatWeLearn: [
        'Root words of Latin/Greek origins and how they form English stems.',
        'Prefix and suffix additions, understanding how they change word meaning and spelling.',
        'Decodable multi-syllable vocabulary words (e.g., break-down, in-de-pen-dent).',
        'Word-building games and phoneme synthesis to create complex sentences.'
      ],
      howItHelps: 'It helps children read and spell long academic words with ease. They gain a deeper understanding of vocabulary, which significantly improves reading comprehension and writing expression.',
      improvements: [
        'Academic vocabulary size and usage range.',
        'Reading comprehension speed of multisyllable academic words.',
        'Creative writing vocabulary and complex word construction.'
      ],
      metadata: {
        title: 'Word Formation Details | Sound Safari Academy',
        description: 'Explore the details of Word Formation & Reading in Spelling Rules: what we learn, how it helps your child, and what spelling skills it improves.'
      }
    }
  },
  'public-speaking': {
    'speaking-confidence': {
      title: 'Develop Confident Speaking Skills',
      icon: '🎤',
      level: 'Level 3 – Public Speaking',
      parentPath: '/courses/public-speaking',
      parentSlug: 'public-speaking',
      whatWeLearn: [
        'Vocal projection: how to speak loud and clear without straining the vocal cords.',
        'Overcoming stage anxiety: deep breathing, mindset drills, and monkey-themed public speaking games.',
        'Eye contact: practicing focusing on an audience systematically to capture attention.',
        'Body language: correct posture, comfortable standing stances, and expressive hand gestures.'
      ],
      howItHelps: 'It eliminates the fear of standing in front of groups. Children learn to manage their body language and project their voice naturally, stopping stage freeze before it starts.',
      improvements: [
        'Stage presence and self-confidence.',
        'Vocal volume range and projection clarity.',
        'Conquering speech anxiety and trembling.'
      ],
      metadata: {
        title: 'Speaking Confidence Details | Sound Safari Academy',
        description: 'Explore the details of Speaking Confidence in Public Speaking: what we learn, how it helps your child, and what communication skills it improves.'
      }
    },
    'grammar-communication': {
      title: 'Improve Grammar & Communication',
      icon: '🗣️',
      level: 'Level 3 – Public Speaking',
      parentPath: '/courses/public-speaking',
      parentSlug: 'public-speaking',
      whatWeLearn: [
        'The "Hook-Body-Conclusion" speech framework: organizing spoken thoughts systematically.',
        'Active verbal grammar: correcting tense mistakes, subject-verb agreement, and building clear sentences.',
        'Speech script outline: writing and structuring main talking points.',
        'Narrative storytelling: practicing tone changes, pauses, and expression to keep the audience hooked.'
      ],
      howItHelps: 'It teaches kids to organize their thoughts logically before speaking. Instead of stammering or losing their train of thought, they communicate ideas cleanly and with focus.',
      improvements: [
        'Verbal grammar correctness in speech.',
        'Logical message structuring and presentation flow.',
        'Audience engagement and message clarity.'
      ],
      metadata: {
        title: 'Grammar & Communication Details | Sound Safari Academy',
        description: 'Explore the details of Grammar & Communication in Public Speaking: what we learn, how it helps your child, and what communication skills it improves.'
      }
    },
    'reading-comprehension': {
      title: 'Enhance Advanced Reading & Comprehension',
      icon: '📖',
      level: 'Level 3 – Public Speaking',
      parentPath: '/courses/public-speaking',
      parentSlug: 'public-speaking',
      whatWeLearn: [
        'Impromptu speaking (extempore) methods: speaking for 1-2 minutes on an unannounced topic.',
        'Oral reading of complex scripts, stories, and news passages with appropriate emotional pauses.',
        'Analyzing key themes from text and responding to quick-fire questions on the fly.',
        'Creating slide presentations and narrating them to a group.'
      ],
      howItHelps: 'It trains children to think on their feet, think critically under pressure, and digest complex texts. This provides an excellent foundation for class presentations, debates, and future leadership roles.',
      improvements: [
        'Impromptu (extempore) thinking speed.',
        'Advanced textual reading and comprehension.',
        'Poise and confidence when answering unexpected questions.'
      ],
      metadata: {
        title: 'Advanced Reading Details | Sound Safari Academy',
        description: 'Explore the details of Advanced Reading & Comprehension in Public Speaking: what we learn, how it helps your child, and what communication skills it improves.'
      }
    }
  }
};
