import type { StoredSession, StoredAnswer } from '../lib/storage';

// ── Demo data ────────────────────────────────────────────────────────────────
// Sample practice history so visitors can open "Dad's Dashboard" and see what it
// looks like after a kid has practiced for a couple of weeks. This is only used
// when there's no real session history in the browser — the moment someone
// completes an actual practice round, their real data takes over.

interface RawSession {
  daysAgo: number;
  answers: StoredAnswer[];
}

// Ordered oldest → newest so the trend reads left-to-right and improves over time.
const rawSessions: RawSession[] = [
  {
    daysAgo: 13,
    answers: [
      {
        questionId: 'intro-1',
        category: 'intro',
        variant: 'Tell me about yourself.',
        transcript: "Um, I'm Liam, I'm fifteen and I go to Lincoln High. I play soccer and I babysit my little brother sometimes.",
        score: 3,
        praise: 'Bringing up babysitting or real responsibility shows maturity. Good instinct.',
        improvement: 'That answer was pretty short. Aim for at least 3–4 sentences. More detail = more confidence = better impression.',
      },
      {
        questionId: 'motivation-1',
        category: 'motivation',
        variant: 'Why do you want to work at Five Guys?',
        transcript: 'I like the food and it seems like a fun place to work I guess.',
        score: 2,
        praise: "You answered the question directly. That's a solid foundation — now let's build on it.",
        improvement: 'Add at least one Five Guys-specific fact: fresh never frozen, founded in 1986, the Murrell family, or 15 free toppings. It shows you actually researched them.',
      },
      {
        questionId: 'availability-1',
        category: 'availability',
        variant: 'What is your availability?',
        transcript: "I can work after school and weekends, just not during soccer practice on Tuesdays and Thursdays.",
        score: 3,
        praise: "You answered the question directly. That's a solid foundation — now let's build on it.",
        improvement: "Try ending your answer with a confident closing line — like 'That's why I know I can handle this job.'",
      },
      {
        questionId: 'customer-service-1',
        category: 'customer-service',
        variant: 'How would you handle an upset customer?',
        transcript: "I'd say sorry and try to fix it, or get my manager if I couldn't.",
        score: 3,
        praise: "You answered the question directly. That's a solid foundation — now let's build on it.",
        improvement: "In customer service questions, always show you stay calm. Say something like 'I took a breath' or 'I focused on helping them.'",
      },
      {
        questionId: 'teamwork-1',
        category: 'teamwork',
        variant: 'Tell me about a time you worked on a team.',
        transcript: 'In soccer we all work together to win games.',
        score: 3,
        praise: "You mentioned teamwork — that's a big deal at Five Guys. Keep building on that.",
        improvement: 'Pull in a real example — your soccer years or babysitting your siblings. Specific stories always beat general statements.',
      },
    ],
  },
  {
    daysAgo: 10,
    answers: [
      {
        questionId: 'intro-1',
        category: 'intro',
        variant: 'Tell me about yourself.',
        transcript: "I'm Liam, I'm a sophomore at Lincoln High. I've played soccer for six years so I'm used to showing up on time and working with a team. I also babysit my younger brother, so people count on me to be responsible.",
        score: 4,
        praise: "Solid answer — you gave real details and came across confident.",
        improvement: "Try ending your answer with a confident closing line — like 'That's why I know I can handle this job.'",
      },
      {
        questionId: 'coachability-1',
        category: 'coachability',
        variant: 'How do you handle feedback?',
        transcript: "When my coach tells me to fix something I listen and I try to adjust it the next practice. I don't take it personally.",
        score: 4,
        praise: "Showing you're open to feedback is exactly what managers want to hear from a first-time employee.",
        improvement: "One specific detail or story will always be more convincing than a general statement.",
      },
      {
        questionId: 'company-knowledge-1',
        category: 'company-knowledge',
        variant: 'What do you know about Five Guys?',
        transcript: "They make burgers and fries and they give you free peanuts while you wait.",
        score: 3,
        praise: 'Good — you used actual Five Guys facts. That shows you did your homework.',
        improvement: 'Add at least one Five Guys-specific fact: fresh never frozen, founded in 1986, the Murrell family, or 15 free toppings. It shows you actually researched them.',
      },
      {
        questionId: 'strength-weakness-1',
        category: 'strength-weakness',
        variant: 'What is a weakness of yours?',
        transcript: "Sometimes I'm a little shy at first but once I get comfortable I'm fine.",
        score: 3,
        praise: "You answered the question directly. That's a solid foundation — now let's build on it.",
        improvement: 'Pull in a real example — your soccer years or babysitting your siblings. Specific stories always beat general statements.',
      },
    ],
  },
  {
    daysAgo: 7,
    answers: [
      {
        questionId: 'motivation-1',
        category: 'motivation',
        variant: 'Why do you want to work at Five Guys?',
        transcript: "I really like that Five Guys uses fresh, never frozen beef and hand-cut fries — you can tell they care about quality. I want my first job to be somewhere that takes pride in the work, and I'd be proud to wear that uniform.",
        score: 4,
        praise: "Nice work. You connected your experience to what they actually need.",
        improvement: "Use the STAR format: Situation, Task, Action, Result. It keeps answers tight and impressive.",
      },
      {
        questionId: 'customer-service-2',
        category: 'customer-service',
        variant: 'A customer says their order is wrong. What do you do?',
        transcript: "I'd stay calm, apologize, and take a breath. I'd focus on helping them — remake the order fast and make sure they leave happy. The customer comes first.",
        score: 4,
        praise: "Solid answer — you gave real details and came across confident.",
        improvement: "One specific detail or story will always be more convincing than a general statement.",
      },
      {
        questionId: 'teamwork-2',
        category: 'teamwork',
        variant: 'How do you work with a team?',
        transcript: "On my soccer team everyone has a role and we coordinate so nobody's left scrambling. I'd bring that same teammate mindset to the grill — jump in where we're together short-handed.",
        score: 4,
        praise: "That was a strong response. You didn't just talk — you gave evidence.",
        improvement: "Try ending your answer with a confident closing line — like 'That's why I know I can handle this job.'",
      },
      {
        questionId: 'availability-1',
        category: 'availability',
        variant: 'Can you work weekends?',
        transcript: "Yes, weekends are good for me and I can do weeknights after practice. I'm reliable and I'll show up on time.",
        score: 4,
        praise: "Good job keeping it focused and on point. That's exactly what they want.",
        improvement: "One specific detail or story will always be more convincing than a general statement.",
      },
      {
        questionId: 'no-experience-1',
        category: 'no-experience',
        variant: "You've never had a job — why should we hire you?",
        transcript: "I haven't had a paid job but I've babysat my brother for two years, which means people trust me to be responsible. And six years of soccer taught me discipline and showing up.",
        score: 3,
        praise: 'Bringing up babysitting or real responsibility shows maturity. Good instinct.',
        improvement: "Try ending your answer with a confident closing line — like 'That's why I know I can handle this job.'",
      },
    ],
  },
  {
    daysAgo: 4,
    answers: [
      {
        questionId: 'intro-1',
        category: 'intro',
        variant: 'Tell me about yourself.',
        transcript: "I'm Liam, a sophomore at Lincoln High and a six-year soccer player. Sports taught me to show up on time and work as a team, and babysitting my brother taught me responsibility. I'm looking for my first job somewhere I can grow, and that's why I'm excited about Five Guys.",
        score: 5,
        praise: 'Outstanding answer — you were specific, confident, and hit all the right notes. That would impress any hiring manager.',
        improvement: "Perfect is rare — try to add one more vivid detail or a specific moment that makes your answer memorable.",
      },
      {
        questionId: 'company-knowledge-1',
        category: 'company-knowledge',
        variant: 'What do you know about Five Guys?',
        transcript: "Five Guys was founded in 1986 by the Murrell family in Arlington, Virginia. They're known for fresh, never frozen beef, hand-cut fries, free peanuts, and 15 free toppings. No freezers in the store — everything's fresh.",
        score: 5,
        praise: 'Outstanding answer — you were specific, confident, and hit all the right notes. That would impress any hiring manager.',
        improvement: "Perfect is rare — try to add one more vivid detail or a specific moment that makes your answer memorable.",
      },
      {
        questionId: 'coachability-1',
        category: 'coachability',
        variant: 'A manager corrects you in front of others. How do you react?',
        transcript: "I'd listen, say thanks, and adjust right away. I learned from soccer that feedback is how you get better, so I don't get defensive — I just fix it.",
        score: 4,
        praise: "Showing you're open to feedback is exactly what managers want to hear from a first-time employee.",
        improvement: "One specific detail or story will always be more convincing than a general statement.",
      },
      {
        questionId: 'strength-weakness-1',
        category: 'strength-weakness',
        variant: 'What is your biggest strength?',
        transcript: "My biggest strength is being reliable. People can count on me — I show up, I follow through, and I don't make excuses. My coach made me a captain because of it.",
        score: 4,
        praise: "Solid answer — you gave real details and came across confident.",
        improvement: "One specific detail or story will always be more convincing than a general statement.",
      },
      {
        questionId: 'customer-service-1',
        category: 'customer-service',
        variant: 'How do you keep customers happy?',
        transcript: "I'd greet everyone with a smile, stay friendly even when it's busy, and make sure their order is right. A happy customer comes back.",
        score: 4,
        praise: "Good job keeping it focused and on point. That's exactly what they want.",
        improvement: "Try ending your answer with a confident closing line — like 'That's why I know I can handle this job.'",
      },
    ],
  },
  {
    daysAgo: 1,
    answers: [
      {
        questionId: 'motivation-1',
        category: 'motivation',
        variant: 'Why Five Guys and not somewhere else?',
        transcript: "Because Five Guys does it differently — fresh never frozen beef, hand-cut fries, no freezers in the building. That pride in quality is the kind of place I want my first job to be, and I'd give that same effort every shift.",
        score: 5,
        praise: 'Outstanding answer — you were specific, confident, and hit all the right notes. That would impress any hiring manager.',
        improvement: "Perfect is rare — try to add one more vivid detail or a specific moment that makes your answer memorable.",
      },
      {
        questionId: 'teamwork-1',
        category: 'teamwork',
        variant: 'Describe working under pressure with a team.',
        transcript: "In a tournament final we were down a goal at halftime. We stayed calm, talked it out, and everyone covered for each other. We came back and won. I'd bring that same composure to a rush at the grill — we win as a team.",
        score: 5,
        praise: 'Outstanding answer — you were specific, confident, and hit all the right notes. That would impress any hiring manager.',
        improvement: "Perfect is rare — try to add one more vivid detail or a specific moment that makes your answer memorable.",
      },
      {
        questionId: 'closing-1',
        category: 'closing',
        variant: 'Why should we give you the job?',
        transcript: "Because I'm reliable, I learn fast, and I work hard for my team. I'll show up on time, take feedback, and treat every customer right. Give me a shot and I'll prove it.",
        score: 5,
        praise: 'Outstanding answer — you were specific, confident, and hit all the right notes. That would impress any hiring manager.',
        improvement: "Perfect is rare — try to add one more vivid detail or a specific moment that makes your answer memorable.",
      },
      {
        questionId: 'customer-service-2',
        category: 'customer-service',
        variant: 'A customer is rude to you. What do you do?',
        transcript: "I'd stay calm and not take it personally. I'd take a breath, focus on fixing their problem, and stay friendly. Getting them what they need usually turns it around.",
        score: 4,
        praise: "That was a strong response. You didn't just talk — you gave evidence.",
        improvement: "One specific detail or story will always be more convincing than a general statement.",
      },
      {
        questionId: 'availability-1',
        category: 'availability',
        variant: 'How many hours a week can you work?',
        transcript: "I can do around fifteen to twenty hours — weeknights after practice and most of the weekend. I'm dependable and I'll always show up for my shifts.",
        score: 4,
        praise: "Good job keeping it focused and on point. That's exactly what they want.",
        improvement: "Try ending your answer with a confident closing line — like 'That's why I know I can handle this job.'",
      },
    ],
  },
];

export function getDemoSessions(): StoredSession[] {
  const now = Date.now();
  return rawSessions.map((s, i) => {
    const total = s.answers.reduce((sum, a) => sum + a.score, 0);
    const avgScore = parseFloat((total / s.answers.length).toFixed(2));
    return {
      id: `demo-${i}`,
      date: new Date(now - s.daysAgo * 86_400_000).toISOString(),
      avgScore,
      answers: s.answers,
    };
  });
}
