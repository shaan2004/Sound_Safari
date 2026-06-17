import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles, getRelatedArticles } from '@/lib/blogData';
import { getBreadcrumbSchema, getBlogPostingSchema, getFAQPageSchema } from '@/lib/schema';

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return {};
  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: { canonical: `https://soundsafariacademy.com/blog/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.metaTitle,
      description: article.metaDescription,
      publishedTime: article.publishDate,
      authors: ['Sound Safari Academy'],
      images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    },
  };
}

// Article body content keyed by slug
const articleBodies: Record<string, React.ReactNode> = {
  'why-is-my-child-guessing-words-when-reading': (
    <div className="article-body">
      <h2>What Guessing Really Tells You</h2>
      <p>When a child guesses words, they are relying on context clues — pictures, sentence meaning, the first letter — rather than decoding the word itself. This is called <strong>logographic reading</strong>, and it is a stage most children naturally pass through. The problem arises when they get stuck there.</p>
      <h2>The Root Cause: Missing Phonics Foundation</h2>
      <p>Guessing is almost always a sign that a child has not yet learned how to blend letter sounds into words. They may recognise the shape of a few familiar words, but when they encounter a new word, they have no reliable decoding strategy. So they guess — and often guess wrong.</p>
      <h3>Signs your child is guessing instead of reading:</h3>
      <ul>
        <li>They read "horse" as "house" — wrong word, similar shape</li>
        <li>They look at pictures before reading the sentence</li>
        <li>They read a word correctly once, then get it wrong two lines later</li>
        <li>They hesitate on short words like "was," "the," or "said"</li>
      </ul>
      <h2>What You Can Do Right Now</h2>
      <p>The most effective fix is structured phonics — teaching children the sound each letter or letter combination makes, then practising blending those sounds together. This should be done in short, daily sessions (10–15 minutes) with consistent, positive reinforcement.</p>
      <p>Cover up pictures in the reading book and ask your child to focus only on the letters. Use your finger to point to each letter sound slowly, then blend them together. Over time, this builds the habit of decoding rather than guessing.</p>
      <h2>When to Seek Professional Help</h2>
      <p>If your child has been reading for 6+ months and is still consistently guessing rather than decoding, a structured small-group intervention is the most efficient path forward. A placement assessment will identify exactly which phonics skills are missing and create a personalised learning path.</p>
    </div>
  ),
  'how-to-teach-child-to-blend-sounds': (
    <div className="article-body">
      <h2>Why Blending Is the Core Skill</h2>
      <p>Reading is essentially the ability to hear individual sounds (phonemes) in a word and blend them together smoothly. A child who can blend can decode almost any word — even ones they have never seen before. That is why blending instruction is the single most important phonics skill to build.</p>
      <h2>Step 1: Start with Continuous Sounds</h2>
      <p>Begin with sounds that can be held and stretched — m, s, f, l, n, r. Say "mmm-aaa-t" slowly, then speed it up to "mat." These are easier to blend than stop consonants like b, d, t, which cannot be stretched.</p>
      <h2>Step 2: Use Elkonin (Sound) Boxes</h2>
      <p>Draw three boxes on paper. Place one counter in each box as you say each sound. Then push all counters together as you blend. This physical movement helps children feel the blending action in their body, not just their mind.</p>
      <h3>Fun activities that make blending stick:</h3>
      <ul>
        <li><strong>Robot talk:</strong> Speak in robot sounds — "I want some m-i-l-k" — and ask your child to blend what the robot said</li>
        <li><strong>Stretchy snake:</strong> Pretend sounds are a snake being stretched out slowly, then snapping back</li>
        <li><strong>Clap and blend:</strong> Clap once per sound, then clap hands together to blend</li>
      </ul>
      <h2>Step 3: Move from Oral Blending to Written Words</h2>
      <p>Once your child can orally blend sounds you say aloud, connect sounds to letters. Write "c-a-t" on a card, point to each letter and say its sound, then blend. Start with CVC words (consonant-vowel-consonant) before moving to blends like "bl," "cr," or "st."</p>
      <h2>How Long Does It Take?</h2>
      <p>With 10 minutes of daily practice, most children make meaningful blending progress within 4–6 weeks. Children who struggle beyond this point often benefit from a structured small-group phonics program where a coach can identify and address their specific difficulty in real time.</p>
    </div>
  ),
  'my-kid-struggles-to-read-simple-words': (
    <div className="article-body">
      <h2>What "Simple Words" Really Requires</h2>
      <p>Reading a word like "cat" requires a child to: (1) recognise each letter, (2) recall the sound each letter makes, (3) hold those sounds in memory, and (4) blend them together quickly enough that the word becomes recognisable. That is four cognitive steps happening simultaneously. When any one breaks down, the word does not come.</p>
      <h2>The Most Common Missing Piece</h2>
      <p>In our experience working with hundreds of early readers, the most common gap is <strong>letter-sound automaticity</strong> — the child knows what sound a letter makes if they think hard, but cannot retrieve it fast enough to blend fluently. Fluency requires that letter-sound knowledge be instant and effortless.</p>
      <h3>Quick diagnostic for parents:</h3>
      <ul>
        <li>Show your child individual letter cards. Can they give the sound within 2 seconds?</li>
        <li>Mix up the cards. Does their speed drop significantly on certain letters?</li>
        <li>Slow cards are the exact letters to practise first</li>
      </ul>
      <h2>What Actually Helps</h2>
      <p>Daily 5-minute letter-sound drills using flashcards build automaticity faster than reading practice alone. Pair each letter with a memorable picture or character — "s is for snake that hisses." Once automaticity is achieved, blending and reading simple words follows quickly.</p>
      <h2>School Is Not Enough</h2>
      <p>Most classrooms move at the pace of the majority. Children who need more repetition and consolidation time do not get it in a large group setting. Small-group coaching — even one session per week — provides the targeted, responsive practice that closes the gap efficiently.</p>
    </div>
  ),
  'why-does-my-child-mix-up-b-and-d': (
    <div className="article-body">
      <h2>Why B/D Reversal Happens</h2>
      <p>The letters b and d are mirror images of each other. Before children begin reading, their brain is trained to recognise objects regardless of orientation — a chair is a chair whether it faces left or right. This "mirror generalisation" is a feature of early visual development. When learning letters, the brain must unlearn this instinct specifically for b and d.</p>
      <h2>When Should You Be Concerned?</h2>
      <p>B/D reversal is completely normal up to age 7–8. If it persists beyond age 8 or is accompanied by other letter reversals (p/q, n/u) and significant reading difficulty, a screening for dyslexia is worthwhile. However, the vast majority of cases resolve with targeted practice.</p>
      <h3>5 activities that actually fix b/d reversal:</h3>
      <ul>
        <li><strong>The "bed" trick:</strong> Write the word "bed" — b looks like the headboard, d like the footboard. The word itself is a memory anchor</li>
        <li><strong>Thumbs up:</strong> Left thumb up = b. Right thumb up = d. Children can check their hands while writing</li>
        <li><strong>Tactile tracing:</strong> Trace b and d in sand or on textured paper to build muscle memory</li>
        <li><strong>Coloured letters:</strong> Write b in blue and d in a different colour for several weeks to create visual distinction</li>
        <li><strong>Verbal mnemonics:</strong> "b has its belly facing forward" — create a personal story for each letter</li>
      </ul>
      <h2>Consistency Is Everything</h2>
      <p>Pick one strategy and do it daily for 3–4 weeks. Switching strategies frequently prevents habit formation. Children need the same cue repeatedly until the correct letter formation becomes automatic.</p>
    </div>
  ),
  'fun-ways-to-teach-spelling-rules': (
    <div className="article-body">
      <h2>Why Standard Spelling Instruction Fails</h2>
      <p>The traditional approach — give a list on Monday, test on Friday — produces short-term memorisation, not long-term spelling ability. Children forget most of the list within two weeks because the words were never connected to any underlying pattern or rule.</p>
      <h2>8 Fun Activities That Teach Rules, Not Lists</h2>
      <h3>1. Rule Rap</h3>
      <p>Create a short rap or rhyme for each rule. "I before E except after C, or when sounding like A as in neighbour and weigh." Set it to a beat and children remember it for years.</p>
      <h3>2. Colour-Coded Pattern Hunt</h3>
      <p>Give children a page of text and ask them to highlight all words with a specific pattern — all words ending in "-tion," for example. The act of searching trains pattern recognition.</p>
      <h3>3. Word Sort Games</h3>
      <p>Write 20 words on cards and ask children to sort them into groups based on their spelling pattern. No rules given — they discover the rules themselves through sorting.</p>
      <h3>4. Silly Sentence Building</h3>
      <p>Use only words from a specific rule family to build the silliest sentence possible. "The knight knew the gnome had gnarly knuckles." Silent-letter rules become memorable through laughter.</p>
      <h3>5. Dictation With Discussion</h3>
      <p>Dictate sentences and after writing, discuss why each word is spelled the way it is — not just whether it is right or wrong. Understanding beats correction every time.</p>
      <h2>The Underlying Principle</h2>
      <p>Every activity above shares one trait: the child is active, not passive. Spelling is a motor and cognitive skill. Movement, pattern-finding, and creation all accelerate retention far beyond passive word-list study.</p>
    </div>
  ),
  'spelling-help-for-3rd-grader': (
    <div className="article-body">
      <h2>Why 3rd Grade Is a Critical Spelling Juncture</h2>
      <p>In third grade, spelling demands shift dramatically. Children move from simple CVC words to multi-syllable words, words with prefixes and suffixes, homophones, and irregular exception words. A child still relying on phonetic guessing ("biscit" for biscuit) at this stage is falling behind the curriculum, not just struggling with a single word list.</p>
      <h2>What Does Not Work at This Stage</h2>
      <ul>
        <li>Sending home longer word lists — memorisation cannot scale to match vocabulary demands</li>
        <li>Extra writing practice without targeted rule instruction — repetition of errors deepens them</li>
        <li>Assuming they will "catch up on their own" — 3rd grade is the last easy intervention point</li>
      </ul>
      <h2>What Actually Works</h2>
      <p>A structured spelling program at this stage should teach <strong>morphological spelling</strong> — the study of roots, prefixes, and suffixes. When a child understands that "pre-" means before, they can spell "preview," "predict," "prevent," and "prepare" without memorising each one individually.</p>
      <h3>Priority areas for 3rd grade intervention:</h3>
      <ul>
        <li>Doubling rule before adding -ed/-ing (running, stopped)</li>
        <li>Drop the silent e rule (making, having)</li>
        <li>Common homophones (their/there/they're, to/too/two)</li>
        <li>Pluralisation rules (-s, -es, -ies)</li>
        <li>High-frequency irregular words (because, friend, though)</li>
      </ul>
      <h2>The Fastest Path Forward</h2>
      <p>A placement assessment identifies exactly which rules a 3rd grader has not yet internalised. From there, targeted weekly coaching sessions — focused entirely on the missing rules — typically show measurable improvement within 6–8 weeks.</p>
    </div>
  ),
  'how-to-help-shy-child-speak-up-in-class': (
    <div className="article-body">
      <h2>Understanding the Shy Child</h2>
      <p>Shyness in class is rarely about not knowing the answer. More often, it is about a fear of judgment — what will happen if I say the wrong thing? What will my classmates think? This social-evaluative anxiety is extremely common and, importantly, is not fixed by simply telling a child to "speak up."</p>
      <h2>What NOT to Do</h2>
      <ul>
        <li>Do not force public speaking before the child is ready — it deepens the fear</li>
        <li>Do not praise silence as "being good" — this reinforces the avoidance</li>
        <li>Do not compare them to more talkative siblings or classmates</li>
      </ul>
      <h2>Strategies That Gently Build Verbal Confidence</h2>
      <h3>1. Start in low-stakes environments</h3>
      <p>Practice speaking at home, in a 1-on-1 setting, before moving to group settings. A child who is fluent and comfortable speaking 1-on-1 gradually transfers that confidence to larger settings.</p>
      <h3>2. Teach them "scripts" for common situations</h3>
      <p>Shy children often freeze because they do not know what to say. Rehearsing specific phrases — "I think the answer is..." or "May I ask a question?" — removes the cognitive load in the moment.</p>
      <h3>3. Use storytelling as a bridge</h3>
      <p>Stories are emotionally safe because the child speaks as a character, not as themselves. Ask them to narrate a favourite story, describe a dream, or make up an adventure. This builds fluency without the pressure of being "right."</p>
      <h2>The Role of Structured Coaching</h2>
      <p>Weekly small-group speaking sessions with a patient, trained coach provide a safe space to build confidence gradually. Most shy children show significant improvement within 8–12 weeks of structured, supportive speaking practice.</p>
    </div>
  ),
  'activities-to-build-confidence-in-speaking-for-kids': (
    <div className="article-body">
      <h2>Speaking Confidence Is a Trainable Skill</h2>
      <p>Research in child development consistently shows that speaking confidence correlates strongly with the number of positive speaking experiences a child has had — not with personality type. Every activity below is designed to create safe, positive speaking experiences that accumulate into real confidence.</p>
      <h3>Activity 1: The Daily Story Circle</h3>
      <p>Each evening, ask your child to tell you one thing that happened during the day in complete sentences. Add a "and then what happened?" prompt to build narrative structure naturally.</p>
      <h3>Activity 2: Show and Tell (at home first)</h3>
      <p>Ask your child to pick an object and explain it to you as if you have never seen it before. This builds descriptive vocabulary and the habit of organising thoughts before speaking.</p>
      <h3>Activity 3: The Debate Game</h3>
      <p>Take silly positions and debate them: "Breakfast should be dessert" vs "No, breakfast should be vegetables." Ask your child to defend either side. This teaches persuasive structure without any pressure to be correct.</p>
      <h3>Activity 4: Read Aloud With Expression</h3>
      <p>Reading picture books aloud with different voices for different characters builds vocal variety, expression, and comfort with public performance. Even 5 minutes per day makes a measurable difference over 4 weeks.</p>
      <h3>Activity 5: Voice Recording</h3>
      <p>Ask your child to record themselves telling a story, then listen back together. Most children are surprised by how good they sound — a powerful confidence booster.</p>
      <h2>The Key Principle</h2>
      <p>Frequency matters more than intensity. Short, daily speaking practice builds confidence faster than occasional long sessions. Ten minutes every day outperforms one hour once a week.</p>
    </div>
  ),
  'why-is-my-child-scared-to-speak-in-front-of-people': (
    <div className="article-body">
      <h2>The Neuroscience of Speaking Fear</h2>
      <p>Fear of speaking in public activates the same brain regions as fear of physical danger. The amygdala triggers a threat response — heart rate rises, palms sweat, the throat tightens — because the brain perceives social judgment as a genuine risk. For children, this response is often stronger because they have less experience regulating it.</p>
      <h2>Where the Fear Comes From</h2>
      <p>In most children, speaking fear develops from one of three sources: a past embarrassing experience (being laughed at or corrected harshly), a general anxious temperament, or simply a lack of positive speaking experiences. The third cause is the most common — and the most fixable.</p>
      <h3>Signs the fear is becoming a pattern:</h3>
      <ul>
        <li>Refuses to read aloud in class even when they know the passage</li>
        <li>Avoids school events, presentations, or assemblies</li>
        <li>Cries or develops physical symptoms (stomach ache) before speaking situations</li>
        <li>Speaks only in whispers outside the home</li>
      </ul>
      <h2>The Gradual Exposure Approach</h2>
      <p>The most evidence-based approach to speaking fear is gradual, supported exposure — starting with the least threatening speaking situation and working up slowly. This might begin with speaking to one trusted adult, then one peer, then a small group, then a class setting. Each successful step reduces the threat response at that level.</p>
      <h2>Why Forcing It Backfires</h2>
      <p>Being forced to speak before they are ready typically makes speaking fear worse, not better. A child who is put on the spot and freezes has now added another negative experience to their memory bank. Confidence is built through success, not through survival.</p>
      <h2>How Professional Coaching Helps</h2>
      <p>A skilled speaking coach creates a completely safe, judgment-free environment where the child can take small speaking risks and succeed repeatedly. Over 8–12 weeks of small-group sessions, most fearful children transform into children who actively volunteer to speak — because speaking has become associated with success, not fear.</p>
    </div>
  ),
};

const categoryConfig = {
  phonics: { label: 'Phonics & Reading', pill: 'category-pill category-pill-phonics', emoji: '📚' },
  spelling: { label: 'Spelling Help', pill: 'category-pill category-pill-spelling', emoji: '✏️' },
  speaking: { label: 'Speaking Confidence', pill: 'category-pill category-pill-speaking', emoji: '🎤' },
};

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.slug, article.category);
  const config = categoryConfig[article.category];

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Blog', item: '/blog' },
    { name: article.title, item: `/blog/${article.slug}` },
  ]);

  const blogPostingSchema = getBlogPostingSchema(article);

  const articleFAQs = [
    { question: `Is it normal for children to struggle with ${article.category === 'phonics' ? 'reading' : article.category === 'spelling' ? 'spelling' : 'speaking in public'}?`, answer: `Yes — many children face challenges in this area. The key is identifying the specific gap early and addressing it with targeted, structured support rather than generic practice.` },
    { question: 'How quickly can my child improve with structured coaching?', answer: 'Most children show measurable improvement within 6–8 weeks of consistent small-group coaching sessions. A personalised placement assessment helps identify exactly where to start for fastest progress.' },
    { question: 'What does a free placement session involve?', answer: 'A live, 15-minute 1-on-1 session over Google Meet where our coach assesses your child\'s current level through friendly, game-like activities — no tests, no pressure. You receive a personalised recommendation immediately after.' },
  ];

  const faqSchema = getFAQPageSchema(articleFAQs);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="flex gap-2 text-xs text-gray-500 font-inter font-semibold mb-8">
          <Link href="/" className="hover:text-brand-orange">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-brand-orange">Blog</Link>
          <span>/</span>
          <span className="text-brand-navy truncate max-w-[200px]">{article.title}</span>
        </nav>

        {/* Category + Read time */}
        <div className="flex items-center gap-3 mb-6">
          <span className={config.pill}>{config.emoji} {config.label}</span>
          <span className="font-inter text-xs text-gray-400">{article.readTime} min read</span>
          <span className="font-inter text-xs text-gray-400">· {new Date(article.publishDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>

        {/* H1 */}
        <h1 className="font-sniglet font-bold text-3xl sm:text-4xl text-brand-navy leading-tight mb-6">
          {article.h1}
        </h1>

        {/* Intro */}
        <p className="font-inter text-gray-600 text-lg leading-relaxed mb-8 border-l-4 border-brand-gold pl-5 bg-brand-gold/5 py-4 rounded-r-xl">
          {article.intro}
        </p>

        {/* Article Body */}
        {articleBodies[article.slug] ?? (
          <div className="article-body">
            <p>Article content coming soon.</p>
          </div>
        )}

        {/* CTA Banner */}
        <div className="article-cta-banner">
          <h3>🦁 Book a FREE Live Assessment for Your Child</h3>
          <p>Our expert coach will evaluate your child 1-on-1 via Google Meet and create a personalised learning path — at no cost to you.</p>
          <Link href={article.ctaLink} className="btn-primary">{article.ctaText}</Link>
        </div>

        {/* FAQ Section */}
        <section className="mt-16">
          <h2 className="font-sniglet font-bold text-2xl text-brand-navy mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {articleFAQs.map((faq, i) => (
              <div key={i} className="bg-brand-bg/50 border border-brand-navy/10 rounded-2xl p-5">
                <h3 className="font-inter font-semibold text-sm text-brand-navy mb-2">{faq.question}</h3>
                <p className="font-inter text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="bg-brand-bg py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-sniglet font-bold text-2xl text-brand-navy mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link key={rel.slug} href={`/blog/${rel.slug}`} className="block bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition group">
                  <span className={`${categoryConfig[rel.category].pill} mb-3 inline-block`}>{categoryConfig[rel.category].emoji} {categoryConfig[rel.category].label}</span>
                  <h3 className="font-sniglet font-bold text-base text-brand-navy group-hover:text-brand-orange transition-colors">{rel.title}</h3>
                  <p className="font-inter text-xs text-gray-400 mt-2">{rel.readTime} min read →</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
