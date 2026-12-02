# TokenzUp

TokenzUp is a playful learning app that helps teens understand tokens, write better prompts, choose the right AI model for a task, and use AI safely. Short scenarios pair instant feedback with simple explanations, lighthearted celebrations, and teen-safe roasts of the answer—not the person.

**Live app:** https://tokenzup.lovable.app

## What is included

- Four learning tracks: Token Basics, Prompt Engineering 101, Model Selection, and AI Literacy & Safety
- Prompt Duel, Model Match, Token Guess, and Spot the Flaw challenges
- A visual token explainer and interactive token-cost calculator with clearly labeled practice prices
- Local avatar and lesson-progress persistence
- Responsive white, red, and black interface with reduced-motion support
- A TokenWhiz creator page

## Tech stack

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Tailwind CSS 4
- Vite
- Lovable Cloud configuration
- JSON lesson content

## Run locally

Install [Bun](https://bun.sh/), then run:

```sh
git clone <your-repository-url>
cd <repository-name>
bun install
cp .env.example .env
```

Fill `.env` with your project's **public** Lovable Cloud URL and publishable key. Never place private service-role keys, passwords, or access tokens in `.env` or any frontend variable. Store private credentials in Lovable Cloud's secret manager instead.

Start the development server:

```sh
bun run dev
```

Create a production build:

```sh
bun run build
```

## Lesson content

The launch content lives in `src/data/content-bank.json`. Model-selection lessons use capability tiers and illustrative relative costs rather than claiming current vendor prices. The token calculator uses made-up practice rates to teach the billing formula, not real prices.

## Privacy and safety

TokenzUp currently requires no account and asks for no personal information. Avatar choices, answers, and progress stay in the learner's browser; Prompt Duel scoring runs on the device. The safety track encourages fact-checking, protects private information, and directs teens facing mental-health challenges or danger to trusted adults and qualified professionals.

## Creators

TokenzUp is made by **TokenWhiz**: Srinivas K Vinchimoor and Vinan Adhikesavan.

## License

This project is open source under the [MIT License](LICENSE).
