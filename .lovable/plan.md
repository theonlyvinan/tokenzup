# Visual token explainer

## What will change
- Replace the three text-heavy boxes with a short animated sequence showing a sentence splitting into token-sized chunks.
- Visually connect token count to cost, speed, and memory using simple icons and changing meters.
- Keep one concise takeaway and the existing “Let’s go” action.
- Make motion loop gently, pause-friendly, and disabled for people who prefer reduced motion.

## Technical details
- Update the onboarding explainer in `src/routes/index.tsx` using local React state and timed CSS animation stages.
- Add token-specific keyframes and utilities in `src/styles.css`, preserving the current white, red, and dark-grey visual system.
- Verify the full onboarding flow at desktop size and check that all explainer text remains readable.
