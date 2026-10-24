# TokenUp

Build an app and below is the prompt Also attachd is the releavnt content you can use from file 'token-broke-content-bank.json. Please add more if you have the knowledge about the subject
# TOKEN BROKE — Lovable Build Prompt

---

## 1. THE PITCH

Build an app called **"Token Broke"** — a Duolingo-style, gamified learning app that teaches young teens (ages 12–16) **"token literacy"**: how AI models actually work under the hood, why some prompts are trash and some are great, and how to pick the right AI model for the right task (Claude vs. OpenAI vs. others).

The core loop: the app shows a **scenario**, the user either **writes a prompt** or **picks a model**, the app scores it, and then either **celebrates them** (if right) or **roasts them, affectionately** (if wrong) — always followed by a short, simple explanation of *why*. Think: a slightly savage but ultimately kind older sibling who's really good at AI.

**Tone target:** funny, punchy, meme-literate, gamified, never boring, never mean-spirited. Roasts should sting for half a second and then make the user laugh and want to retry — like a friend clowning on you, not a bully.

---

## 2. CORE GAMEPLAY LOOP

Each round follows this pattern:

1. **Scenario card** appears (a short real-world situation, e.g. "You need to summarize a 40-page PDF of your history notes before tomorrow's quiz.")

2. **Challenge type** (randomized or by lesson):

   - **Prompt Duel** — user writes their own prompt attempt in a text box, app scores it against a rubric (clarity, specificity, context, constraints).

   - **Model Match** — user picks which AI model/tool fits the task from 3–4 options (e.g. "fast chatbot for quick facts" vs. "model good at long documents" vs. "model good at images").

   - **Token Guess** — user estimates how many tokens a snippet of text is, or picks which of two prompts will cost/use more tokens.

   - **Spot the Flaw** — multiple choice: "What's wrong with this prompt?" (vague, missing context, contradictory instructions, too long, etc.)

3. **Instant feedback** — this is the heart of the app, so it should be the most polished part:

   - ✅ Correct → a short, genuinely funny/hype **congrats line** (think: proud older sibling, not a generic "Correct!"). Quick, satisfying animation, then move on.

   - ❌ Wrong → a **roast line** (short, punchy, teen-safe, funny) immediately followed by **"Here's the tea"** — a 1–2 sentence plain-English explanation of the actual concept. The roast is the hook; the explanation is the payoff.

4. The user then taps **Next** to move to the next scenario. That's it — no score screen, no meta-layer, just keep the laughs and lessons coming.

---

## 3. GAMIFICATION — KEEP IT LIGHT

The game is not about grinding XP or climbing leaderboards. **No leaderboards, no badge collections, no XP/level systems.** The fun comes from the writing — the roast when you're wrong, the hype when you're right — not from a meta-progression layer on top of it.

Keep only:

- **A simple "Broke Meter" (optional, lightweight):** a small visual (like a mood bar or a little character) that reacts in real time — cringes/deflates a bit when you're wrong, lights up/celebrates when you're right. It resets or gently persists per session; it's a *reaction*, not a score to optimize.

- **Streak counter (optional, minimal):** just a simple "days in a row you've played" counter if you want a reason to come back — no freezes, no power-ups, no shop.

- **A loose sense of progress through content** (which scenarios/tracks you've completed) so the app remembers where you left off — but framed as "here's what you've learned," not "here's your rank."

Skip: XP points, levels, achievement badges, leaderboards, streak freezes, daily-challenge shareable score cards. If it starts to feel like a meta-game layered on top of the learning, cut it.

---

## 4. CONTENT PILLARS (what it actually teaches)

**A complete, ready-to-use content bank of 40 scenarios (10 per track) — with full roast lines, hype lines, and explanations for every single one — is provided in the companion file `token-broke-content-bank.json`. Load that file's contents directly into your Supabase `scenarios` table (or equivalent) as your starting content. Don't regenerate scenarios from scratch — use that file as the source of truth for launch content.**

The four tracks in that file:

### Track A: Token Basics

- What a token actually is (not quite a word, not quite a letter)

- Why longer prompts/conversations cost more and can hit limits

- Why token count affects speed and cost

- Simple estimation skills ("this sentence is roughly how many tokens?")

### Track B: Prompt Engineering 101

- Being specific vs. vague ("write about dogs" vs. "write a 100-word funny bio for my dog's Instagram, he's a golden retriever who's scared of cucumbers")

- Giving context (audience, format, length, tone)

- Breaking big asks into steps

- Giving examples ("few-shot" — explained simply as "showing it what you want first")

- Common failure modes: contradictory instructions, missing constraints, assuming the AI "just knows" what you mean

### Track C: Model Selection

- Simple, non-branded framing first: "fast + cheap vs. slow + powerful," "good at writing vs. good at math vs. good at images vs. good at code"

- Then map that to real families at a very high level (e.g. Claude models, GPT models, image generators, etc.) — keep this factually light and evergreen; don't hardcode specific version numbers that will go stale. Use placeholder categories like "a fast everyday assistant," "a deep-reasoning model," "an image generator" rather than pinning exact current model names, since those change often.

- Cost/speed/quality trade-offs, explained like choosing a tool from a toolbox, not a brand war

- Task-to-tool matching challenges (schoolwork, art project, coding help, quick fact check, long essay editing)

### Track D: AI Literacy & Safety Basics (light touch, still fun)

- AI can be confidently wrong — always fact-check important stuff

- Don't paste private info (passwords, addresses, other people's personal info) into prompts

- AI is a tool, not a homework-writing machine — framed around "use it to think better, not to skip thinking"

---

## 5. SCREEN / FLOW STRUCTURE

Design these core screens:

1. **Onboarding** — pick an avatar, quick 15-second explainer on what tokens are, maybe a couple of warm-up scenarios to set the tone (funny, not scary).

2. **Home / Map Screen** — Duolingo-style path/map with lesson nodes per track, locked/unlocked progression as you complete content, small streak counter if you want it.

3. **Lesson/Scenario Screen** — the core loop described in Section 2. Big scenario card, input area (text box or multiple choice cards), submit button, animated feedback overlay.

4. **Roast/Result Screen** — full-screen reaction (roast or hype), the "Here's the tea" explainer, a "Next" button.

5. **Simple Profile Screen** (optional) — just streak count and which tracks/scenarios you've completed. No stats dashboard needed.

---

## 6. VOICE & TONE GUARDRAILS (important — build this into the copy/AI feedback generation)

- Roasts are about the **prompt/answer**, never about the user's intelligence, appearance, identity, or worth. Roast the *mistake*, not the *person*.

- No profanity, no put-downs that punch at real insecurities (looks, weight, family, money, intelligence as a fixed trait). Keep it silly/meme-y: "That prompt had no context. It's giving 'guess what I'm thinking' energy." NOT "you're so dumb."

- Always pair every roast with the actual lesson — the roast is the hook, the explanation is the point.

- Celebrations should feel genuinely hype, not sarcastic-only.

- Reading level: simple, punchy sentences. No jargon without an instant plain-English translation.

- Keep everything age-appropriate for 12–16 year olds — no innuendo, no dark humor, no bullying dynamics.

**Example round (for reference/content-generation style):**

> **Scenario:** "You're asking an AI to help pick out a birthday gift for your best friend who loves skateboarding and horror movies."

> **User prompt attempt:** "help me find a gift"

> **Feedback (wrong):** "Bro asked the AI to read minds 💀 'help me find a gift' could mean literally anything from a toothbrush to a yacht."

> **Here's the tea:** "The AI doesn't know your friend, their age, your budget, or what they like — you have to tell it. Try: 'Suggest 3 birthday gift ideas under $30 for a 14-year-old who loves skateboarding and horror movies.'"

---

## 7. TECHNICAL BUILD NOTES FOR LOVABLE

- **Frontend:** React + Tailwind (Lovable default). Playful, high-contrast, mobile-first UI — bold colors, rounded cards, big tap targets, confetti/particle animations on correct answers, a "shake" animation on wrong answers.

- **Backend/data:** Use Supabase (Lovable's default integration) for:

  - User accounts (simple auth, or anonymous local profiles for a first version)

  - Progress tracking (XP, level, streak, badges, completed lessons)

  - Content bank (scenarios, correct answers, rubric criteria, roast lines, explanation text) stored as structured records so content can be added without redeploying

- **Scoring logic for "Prompt Duel" free-text challenges:** Use a lightweight rubric-based scorer (checks for: specificity, presence of context/audience, length/format constraint, no contradictions) rather than a full AI call for every submission, to keep it fast and cheap — but leave a hook to optionally call an AI API (Claude) for richer, dynamic feedback generation on user-written prompts if the user wants that upgrade later.

- **Content data model (matches `token-broke-content-bank.json` — see companion file):**

  ```

  scenario {

    id, track, difficulty,

    challenge_type (prompt_duel | model_match | token_guess | spot_flaw),

    prompt_text (scenario description shown to user),

    options[] (for multiple-choice types) OR rubric[] + example_good_answer (for prompt_duel),

    correct_answer,

    roast_lines[] (2 per scenario, pick randomly so it's not repetitive),

    hype_lines[] (2 per scenario, pick randomly),

    explanation_text ("Here's the tea" — shown after every answer, right or wrong)

  }

  ```

  For `prompt_duel` challenges specifically, score the user's free-text input against the `rubric` array (does it hit each listed criterion?) rather than requiring an exact match — see scoring logic note below.

- **State to track (per user):** streak_count, last_active_date, completed_scenarios[] — that's it. No xp, no levels, no badges table needed.

- **Keep model-selection content non-brand-locked in code:** store "task type → good tool category" mappings rather than hardcoded specific model names/versions, so the content doesn't go stale as AI models update. Use generic role labels ("quick everyday assistant," "deep reasoning/long document model," "image generator," "code helper") with real product names only as flavor text/examples, easily editable from the content table.

---

## 8. FIRST BUILD SCOPE (MVP)

The full content bank (`token-broke-content-bank.json`) already has all 4 tracks (40 scenarios) written and ready — so there's no content bottleneck. For the first Lovable build, focus the *engineering* scope on:

1. Onboarding + avatar pick

2. Home map showing all 4 tracks (even if you only load Track A + B content to start, structure supports all 4 from day one)

3. Full core loop (scenario → answer → roast or hype line (random pick from the array) → "Here's the tea" explanation → Next)

4. Optional: streak counter, optional: simple Broke Meter reaction visual

That's the whole app. Once the loop works end-to-end, importing the rest of the content bank is just a data task, not a rebuild.

---

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://tokenzup.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5415f917-58b2-4f87-9886-0a2560f6b63b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
