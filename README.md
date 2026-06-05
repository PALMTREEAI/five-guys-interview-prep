# Five Guys Interview Prep 🍔

My son Liam landed his first-ever job interview — crew member at Five Guys. I've spent my career in talent, so I know exactly what a strong candidate looks like across the table — and I wasn't about to let his first one be a cold open. So instead of just running flashcards at the kitchen table, I built him this.

It's a practice app that asks him real interview questions out loud, listens to his answers, and coaches him the way I'd coach any candidate I wanted to see succeed. The goal isn't to calm nerves — it's reps until he walks in and crushes it.

> Built by a dad in talent, to give his kid an edge on his first interview. Runs right in the browser — no accounts, no sign-ups, nothing to leave the house.

## What it does

- **🎤 Practice out loud** — It reads a question and listens to Liam's spoken answer, just like the real thing. Saying it beats reading it — that's where the polish comes from.
- **🎯 Honest, simple scoring** — Each answer gets a 1–5 based on whether he hit what interviewers actually weight: teamwork, reliability, taking care of customers, knowing something about Five Guys. It flags answers that land flat or come off negative.
- **💬 Specific, usable feedback** — Every answer comes back with one thing he nailed and one thing to tighten. The same coaching I'd give anyone I wanted to see get the offer.
- **📚 Study Up tab** — Flip cards with Five Guys history, what makes the place special, and talking points — so "Why do you want to work here?" doesn't catch him cold.
- **🔀 Never the same twice** — Each round pulls ~10 questions across the categories, and asks them different ways, so he's ready for however the manager phrases it.
- **📊 End-of-round recap** — A quick summary with his average score and how each answer went.
- **🔒 A quiet dashboard for me** — A password-protected panel where I can see how his practice is trending and where he might need a nudge — without hovering over his shoulder.
- **💾 Stays on the device** — Everything saves locally in the browser. Nothing gets uploaded anywhere. It's his to practice with, privately.

## What he gets asked

Tell me about yourself · Why Five Guys · What you bring · Availability · Teamwork · Being coachable · Customer service · Company knowledge · Strengths & growth · Closing

There are 58 questions in the bank, each phrased a few different ways — because no two managers ask it the same.

## Running it at home

You'll need [Node.js](https://nodejs.org/) 18 or newer, and Chrome or Edge (their microphone support is the most reliable).

```bash
npm install
npm run dev
```

Then open the link it prints (usually <http://localhost:5173>) and hand the laptop or phone to your kid. Grant the microphone when it asks.

A couple of honest notes:
- The voice feature needs Chrome or Edge to work smoothly.
- Practice history lives in that one browser on that one device — so pick a regular spot to practice and stick with it.

## The grown-up dashboard

There's an admin panel for the parent. The password is set in [`src/components/AdminPanel.tsx`](src/components/AdminPanel.tsx) — change it to whatever you like before you hand the device over.

## For the curious (or the other tinkering parents)

Under the hood it's **React + TypeScript**, bundled with **Vite**, styled with **Tailwind**, and it uses the browser's built-in **Web Speech API** for the voice part. No backend, no database — practice history is just saved in `localStorage`.

```
src/
├── App.tsx                  # Ties the screens together
├── data/questions.ts        # The question bank + how a round is built
├── lib/
│   ├── scoring.ts           # How answers get scored and feedback written
│   └── storage.ts           # Saving practice history in the browser
└── components/
    ├── WelcomeScreen.tsx
    ├── QuestionScreen.tsx    # The mic + recording screen
    ├── FeedbackScreen.tsx    # Score and tips for each answer
    ├── SummaryScreen.tsx     # End-of-round recap
    ├── StudyUpTab.tsx        # The study-guide flip cards
    └── AdminPanel.tsx        # The parent dashboard
```

To make a production build: `npm run build`, then `npm run preview` to try it.

---

If you're another parent prepping a kid for their first interview — borrow it, swap in your own questions, make it yours. Give them the edge. 🍟
