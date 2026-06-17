export type ArticleCategory = 'phonics' | 'spelling' | 'speaking';

export type Article = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: ArticleCategory;
  searchIntent: 'informational' | 'transactional' | 'navigational';
  publishDate: string;
  readTime: number;
  h1: string;
  intro: string;
  ctaText: string;
  ctaLink: string;
};

export const articles: Article[] = [
  // ── PHONICS / INFORMATIONAL ──────────────────────────────────────────────
  {
    slug: 'why-is-my-child-guessing-words-when-reading',
    title: 'Why Is My Child Guessing Words When Reading?',
    metaTitle: 'Why Is My Child Guessing Words When Reading? | Sound Safari Academy',
    metaDescription:
      'If your 6 or 7 year old is guessing words instead of reading them, they likely need phonics support. Discover the causes and what to do next.',
    category: 'phonics',
    searchIntent: 'informational',
    publishDate: '2025-06-01',
    readTime: 4,
    h1: 'Why Is My Child Guessing Words When Reading? (And What To Do)',
    intro:
      'You sit down with your child and their reading book. They take one look at the word "frog" and confidently say "fish." Sound familiar? This guessing behavior is one of the most common concerns parents bring to us — and the good news is it has a clear cause and a clear solution.',
    ctaText: 'Book a Free Phonics Assessment for Your Child →',
    ctaLink: '/contact',
  },
  {
    slug: 'how-to-teach-child-to-blend-sounds',
    title: 'How to Teach Your Child to Blend Sounds',
    metaTitle: 'How to Teach a Child to Blend Sounds | Sound Safari Academy',
    metaDescription:
      'Blending sounds is the key to unlocking reading. Here are simple, fun activities to help your child blend letters into words at home.',
    category: 'phonics',
    searchIntent: 'informational',
    publishDate: '2025-06-05',
    readTime: 5,
    h1: 'How to Teach Your Child to Blend Sounds (Step-by-Step Guide for Parents)',
    intro:
      'Blending is the superpower of reading — the ability to push individual sounds together to form a word. For many children, this clicks instantly; for others, it needs careful scaffolding. Here is a parent-friendly breakdown of how to make blending feel like a game, not a chore.',
    ctaText: 'Book a Free Live Phonics Assessment →',
    ctaLink: '/contact',
  },
  {
    slug: 'my-kid-struggles-to-read-simple-words',
    title: 'My Kid Struggles to Read Simple Words — What Can I Do?',
    metaTitle: 'My Child Struggles to Read Simple Words | Causes & Solutions',
    metaDescription:
      'If your child cannot read simple words like "cat" or "sit," discover the common reasons and how a structured phonics program can help quickly.',
    category: 'phonics',
    searchIntent: 'informational',
    publishDate: '2025-06-08',
    readTime: 4,
    h1: 'My Kid Struggles to Read Simple Words — Here Is Exactly What Helps',
    intro:
      'Reading simple three-letter words should feel effortless after a few months of school. When it does not, parents often wonder if something is wrong. The truth is most children who struggle at this stage are missing one key foundational step — and it is fixable.',
    ctaText: 'Get Your Child a Personalised Phonics Plan →',
    ctaLink: '/contact',
  },

  // ── SPELLING / INFORMATIONAL ─────────────────────────────────────────────
  {
    slug: 'why-does-my-child-mix-up-b-and-d',
    title: 'Why Does My Child Mix Up B and D When Writing?',
    metaTitle: 'Why Does My Child Mix Up B and D? | Sound Safari Academy',
    metaDescription:
      'B/D reversal is extremely common in early writers. Learn why it happens, when to be concerned, and the best activities to fix it permanently.',
    category: 'spelling',
    searchIntent: 'informational',
    publishDate: '2025-06-10',
    readTime: 4,
    h1: 'Why Does My Child Mix Up B and D? (And 5 Activities That Actually Fix It)',
    intro:
      'Your child writes the word "bed" but it comes out looking like "ded" or "beb." You correct them, they understand — and then do it again on the next line. This is one of the most searched concerns among parents of early writers, and it is far more normal than most people think.',
    ctaText: 'Book a Free Spelling Assessment for Your Child →',
    ctaLink: '/contact',
  },
  {
    slug: 'fun-ways-to-teach-spelling-rules',
    title: 'Fun Ways to Teach Spelling Rules to Kids',
    metaTitle: 'Fun Ways to Teach Spelling Rules to Kids | Sound Safari Academy',
    metaDescription:
      'Make spelling rules memorable and fun with these proven activities for kids. Covers silent letters, vowel teams, syllables, and more.',
    category: 'spelling',
    searchIntent: 'informational',
    publishDate: '2025-06-12',
    readTime: 5,
    h1: '8 Fun Ways to Teach Spelling Rules That Kids Actually Remember',
    intro:
      'The words "spelling rules" can make children glaze over instantly. But when spelling rules are taught through movement, colour, stories, and games — children absorb them naturally without realising they are learning.',
    ctaText: 'Explore Our Structured Spelling Program →',
    ctaLink: '/courses/spelling-rules',
  },
  {
    slug: 'spelling-help-for-3rd-grader',
    title: 'Spelling Help for 3rd Graders — What Works in 2025',
    metaTitle: 'Spelling Help for 3rd Grader | Online Spelling Classes for Kids',
    metaDescription:
      'Is your 3rd grader still spelling phonetically and making basic errors? Find out what intervention works at this stage and how to get structured help fast.',
    category: 'spelling',
    searchIntent: 'informational',
    publishDate: '2025-06-14',
    readTime: 4,
    h1: 'Spelling Help for 3rd Graders: Why Generic Tips Do Not Work and What Does',
    intro:
      'By third grade, children are expected to handle multi-syllable words, silent letters, and common exception words. When a child is still spelling as they sound words out — writing "biscit" for biscuit — they need more than a word list to memorise.',
    ctaText: 'Book a Free Spelling Assessment for Your Child →',
    ctaLink: '/contact',
  },

  // ── SPEAKING / INFORMATIONAL ─────────────────────────────────────────────
  {
    slug: 'how-to-help-shy-child-speak-up-in-class',
    title: 'How to Help a Shy Child Speak Up in Class',
    metaTitle: 'How to Help a Shy Child Speak Up in Class | Sound Safari Academy',
    metaDescription:
      'If your child goes quiet in class or avoids answering teachers, this guide walks you through practical, gentle strategies that build verbal confidence.',
    category: 'speaking',
    searchIntent: 'informational',
    publishDate: '2025-06-15',
    readTime: 5,
    h1: "How to Help a Shy Child Speak Up in Class — A Parent's Practical Guide",
    intro:
      'A bright, articulate child at home who becomes completely silent at school — this is one of the most frustrating and worrying patterns parents describe. The child is not unintelligent. They are not struggling academically. They simply freeze when asked to speak in front of others.',
    ctaText: 'Book a Free Confidence Assessment for Your Child →',
    ctaLink: '/contact',
  },
  {
    slug: 'activities-to-build-confidence-in-speaking-for-kids',
    title: 'Activities to Build Speaking Confidence in Kids',
    metaTitle: 'Activities to Build Speaking Confidence in Kids | Sound Safari Academy',
    metaDescription:
      'Practical, enjoyable activities to help children find their voice — from storytelling to simple debates. Designed for parents and teachers.',
    category: 'speaking',
    searchIntent: 'informational',
    publishDate: '2025-06-17',
    readTime: 5,
    h1: '7 Activities That Build Real Speaking Confidence in Kids (No Stage Needed)',
    intro:
      'Speaking confidence is not a personality trait your child either has or does not have. It is a skill — and like reading or writing, it can be practised, built, and strengthened. Here are activities that work, even for the most reserved children.',
    ctaText: 'Explore Our Public Speaking Program →',
    ctaLink: '/courses/public-speaking',
  },
  {
    slug: 'why-is-my-child-scared-to-speak-in-front-of-people',
    title: 'Why Is My Child Scared to Speak in Front of People?',
    metaTitle: 'Why Is My Child Scared to Speak in Front of Others? | Sound Safari Academy',
    metaDescription:
      "Understand the psychology behind a child's fear of speaking publicly and discover the gentle, structured approach that transforms fearful speakers into confident ones.",
    category: 'speaking',
    searchIntent: 'informational',
    publishDate: '2025-06-18',
    readTime: 4,
    h1: 'Why Is My Child Scared to Speak in Front of People? (The Real Reason)',
    intro:
      'Fear of speaking publicly is the most common fear among children — and adults. For children, it often shows up as refusing to read aloud, going silent during class presentations, or crying before a school event. Understanding where this fear comes from is the first step to dismantling it.',
    ctaText: 'Book a Free Speaking Confidence Assessment →',
    ctaLink: '/contact',
  },
];

// Helper: get articles by category
export function getArticlesByCategory(category: ArticleCategory): Article[] {
  return articles.filter((a) => a.category === category);
}

// Helper: get related articles (same category, exclude current)
export function getRelatedArticles(slug: string, category: ArticleCategory, count = 3): Article[] {
  return articles.filter((a) => a.category === category && a.slug !== slug).slice(0, count);
}
