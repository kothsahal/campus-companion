import type { IAIProvider } from './AIProviderAdapter'
import type { ChatMessage } from '../../types/chat'

/** Simulated delay range in ms */
const MIN_DELAY = 600
const MAX_DELAY = 1400

/** Pattern → response array. The service picks a random response from the matched array. */
const RESPONSES: Array<{ patterns: RegExp[]; replies: string[] }> = [
  {
    patterns: [/study tip|how to study|study better|study technique|focus/i],
    replies: [
      "Great study tip: use the **Pomodoro Technique** — 25 minutes of focused work, then a 5-minute break. After 4 rounds, take a longer 15-minute break. It keeps your brain fresh and prevents burnout.",
      "Try **active recall** instead of re-reading notes. Close your book and write down everything you remember. This forces your brain to retrieve information, which strengthens memory far more effectively.",
      "**Spaced repetition** is one of the most evidence-backed study methods. Review material at increasing intervals: after 1 day, 3 days, 1 week, then 2 weeks. Apps like Anki automate this for you.",
      "Create a distraction-free environment: silence your phone, use noise-cancelling headphones, and try the **two-minute rule** — if something will take less than 2 minutes, do it now so it doesn't interrupt later.",
    ],
  },
  {
    patterns: [/assignment|homework|deadline|due date|submit/i],
    replies: [
      "For managing assignments, the key is breaking large tasks into smaller, timed chunks. Add each chunk as a separate task in your tracker with its own mini-deadline. This prevents last-minute panic.",
      "Start with the assignment you dread the most — it's usually the one with the highest impact. Once it's done, everything else feels more manageable. Psychologists call this 'eating the frog'.",
      "A good rule of thumb: start any assignment at least **3 days before its due date**. Day 1 for drafting, Day 2 for revising, Day 3 for polishing and submitting early.",
    ],
  },
  {
    patterns: [/exam|test|quiz|revision|revise/i],
    replies: [
      "For exam preparation, **past papers** are your best friend. They reveal the examiner's preferred question styles and the topics they test most. Time yourself under realistic conditions.",
      "Build a **revision timetable** that covers all subjects proportionally — spend more time on topics you find difficult, not the ones you already know well. It's tempting to review comfortable material, but it won't improve your grade.",
      "On the night before an exam, review your summary notes only — don't start new material. Get 7–8 hours of sleep. Research shows sleep consolidates memory more effectively than any last-minute cramming.",
    ],
  },
  {
    patterns: [/time management|schedule|plan|organise|organize|productivity/i],
    replies: [
      "The **time-blocking** method is excellent for students: assign specific subjects to specific time slots each day rather than studying whatever you feel like. Your Timetable Planner is perfect for this.",
      "Start each day by writing down your **three most important tasks** (MITs). Finish those before anything else. Everything else is a bonus. This prevents the feeling of being busy without being productive.",
      "Review your week every Sunday evening: what did you accomplish, what slipped, and what needs to be prioritised next week? This 15-minute ritual dramatically improves weekly consistency.",
    ],
  },
  {
    patterns: [/mathematic|calculus|algebra|equation|math|maths/i],
    replies: [
      "For mathematics, **practice over theory** is the key. Reading a solution is not the same as doing it. Aim to solve at least 10 problems per topic after understanding the concept.",
      "When stuck on a maths problem, try working backwards from the answer, or look for a simpler version of the same problem you can solve first. This often reveals the technique needed.",
      "Build a **formula sheet** as you study each topic — write the formula, what each variable means, and an example. This is excellent active recall and gives you a revision resource later.",
    ],
  },
  {
    patterns: [/computer science|programming|code|coding|algorithm|data structure/i],
    replies: [
      "For computer science, the best way to understand algorithms is to **implement them from scratch** without looking at the code. Work through the logic on paper first, then code it.",
      "Debug systematically: form a hypothesis about where the bug is, add a print statement or breakpoint to test it, and narrow down the problem. Random changes waste far more time than structured debugging.",
      "Build small **side projects** alongside your coursework. Even simple projects reinforce concepts far better than exercises, and they give you something impressive to show in interviews.",
    ],
  },
  {
    patterns: [/physics|mechanics|thermodynamics|quantum|optics/i],
    replies: [
      "Physics problems almost always have the same structure: identify what you're given, what you need to find, and which law or equation connects them. Write those three things before doing any calculation.",
      "Draw a **free body diagram** for every mechanics problem before you start — even a rough sketch. It forces you to identify all forces and their directions, which prevents most sign errors.",
      "Understanding derives from connecting concepts: ask yourself *why* a formula works, not just *how* to use it. This makes it possible to derive equations you've forgotten rather than being stuck.",
    ],
  },
  {
    patterns: [/essay|writing|thesis|argument|literature|english/i],
    replies: [
      "A strong essay starts with a one-sentence **thesis** that makes a specific, arguable claim. Every paragraph should directly support that claim. If a paragraph can't be linked back, cut it.",
      "Use the **PEEL structure** for body paragraphs: **P**oint (the argument), **E**vidence (quote or data), **E**xplain (why the evidence supports your point), **L**ink (connect back to the thesis).",
      "Write a rough first draft without editing — getting ideas on paper is more important than getting them perfect. Edit in a separate pass. Writers who edit as they go often produce less and weaker work.",
    ],
  },
  {
    patterns: [/stress|anxious|anxiety|overwhelmed|mental health|burnout|tired/i],
    replies: [
      "Academic stress is real and valid. The most effective short-term relief is **physical movement** — even a 10-minute walk lowers cortisol levels noticeably. Don't underestimate it.",
      "When you feel overwhelmed, do a **brain dump**: write every task, worry, and thought on paper. This empties your working memory and lets you see your situation clearly. Then prioritise just one thing.",
      "Talk to your university's student support services if stress is affecting your ability to function. Extensions, counselling, and accommodations exist for a reason — using them is smart, not weak.",
    ],
  },
  {
    patterns: [/campus|university|college|student life|clubs|social/i],
    replies: [
      "Getting involved in at least one campus club or society early on dramatically improves the university experience. It's how most students make lasting friendships outside their immediate course.",
      "Make use of your campus library beyond just finding books — most university libraries offer free access to research databases, citation tools, and academic writing guides that are genuinely useful.",
      "Office hours are one of the most underused resources in university. Lecturers are there specifically to help you during those slots. Coming with specific questions makes a noticeably positive impression.",
    ],
  },
  {
    patterns: [/note|note.taking|lecture|summarise|summarize/i],
    replies: [
      "The **Cornell Note-Taking System** is highly effective: divide your page into a narrow left column (keywords/questions) and a wide right column (notes). After the lecture, write a summary at the bottom. Review the left column to test yourself.",
      "In lectures, focus on **understanding and capturing key ideas** rather than transcribing everything. Your notes are a trigger for memory, not a transcript. Write in your own words where possible.",
      "Review your lecture notes within **24 hours** of taking them. This is when forgetting is fastest. A 10-minute review at this stage is worth more than an hour of review a week later.",
    ],
  },
  {
    patterns: [/hello|hi|hey|good morning|good afternoon|good evening|how are you/i],
    replies: [
      "Hello! I'm your Campus Companion AI assistant. I can help you with study techniques, assignment strategies, subject-specific tips, time management, and anything else about student life. What's on your mind?",
      "Hi there! Ready to help you tackle your studies. Whether you need advice on revision, programming help, essay tips, or just want to talk through your workload — ask away!",
      "Hey! Good to hear from you. I'm here to make your academic journey a little easier. What can I help you with today?",
    ],
  },
  {
    patterns: [/thank|thanks|thank you|helpful/i],
    replies: [
      "You're very welcome! Good luck with your studies — feel free to come back any time you need help.",
      "Happy to help! You've got this. If you ever need more advice or tips, I'm here.",
      "Glad that was useful! Keep up the great work — consistent effort always pays off.",
    ],
  },
]

const FALLBACK_REPLIES = [
  "That's a great question. As a student, the best approach is to break it down into smaller, manageable parts and tackle them one at a time. Would you like more specific advice on a particular subject or challenge you're facing?",
  "I'd recommend checking your course materials and your university's student support resources for the most accurate answer to that. In the meantime, is there anything about study strategies or academic skills I can help with?",
  "Interesting topic! While I may not have all the specifics, I'd suggest discussing this with your lecturer or tutor during office hours — they'll give you the most precise guidance. What else can I help you with?",
  "For the most up-to-date campus information, I'd recommend checking your university's official website or student portal. That said, I'm here to help with study strategies, time management, and academic tips — what would you like to know?",
]

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export class MockAIService implements IAIProvider {
  async sendMessage(userText: string, _history: ChatMessage[]): Promise<string> {
    const ms = randomBetween(MIN_DELAY, MAX_DELAY)
    await delay(ms)

    for (const { patterns, replies } of RESPONSES) {
      if (patterns.some(p => p.test(userText))) {
        return pickRandom(replies)
      }
    }

    return pickRandom(FALLBACK_REPLIES)
  }
}
