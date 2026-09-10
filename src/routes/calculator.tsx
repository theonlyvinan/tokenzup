import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { estimateTokens } from "@/lib/score-prompt";

export const Route = createFileRoute("/calculator")({
  head: () => ({
    meta: [
      { title: "Token Cost Calculator — TokenzUp" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        name: "description",
        content:
          "Type a prompt, pick a model tier, and see what it costs in token-credits — input tokens plus output tokens.",
      },
      { property: "og:title", content: "Token Cost Calculator — TokenzUp" },
      {
        property: "og:description",
        content:
          "Estimate AI cost by model, input tokens, and output tokens.",
      },
    ],
  }),
  component: Calculator,
});

// Illustrative prices in "token-credits" per 1K tokens (not real vendor prices).
const MODELS = [
  {
    id: "mini",
    name: "Mini tier",
    example: "like Haiku / GPT mini",
    inputPer1k: 1,
    outputPer1k: 3,
    vibe: "Fast + cheap. Great for simple tasks.",
  },
  {
    id: "flagship",
    name: "Flagship tier",
    example: "like Sonnet / GPT flagship",
    inputPer1k: 5,
    outputPer1k: 15,
    vibe: "Balanced. Writing, coding, homework help.",
  },
  {
    id: "advanced",
    name: "Advanced tier",
    example: "like Opus / o-series reasoning",
    inputPer1k: 20,
    outputPer1k: 60,
    vibe: "Big brain. Hard reasoning, worth it only when needed.",
  },
] as const;

function Calculator() {
  const [prompt, setPrompt] = useState(
    "Explain photosynthesis like I'm 12, in 3 bullet points, with one funny example.",
  );
  const [outputTokens, setOutputTokens] = useState(150);
  const [modelId, setModelId] = useState<(typeof MODELS)[number]["id"]>("flagship");

  const inputTokens = estimateTokens(prompt);
  const model = useMemo(
    () => MODELS.find((m) => m.id === modelId) ?? MODELS[1],
    [modelId],
  );

  const cost =
    (inputTokens / 1000) * model.inputPer1k +
    (outputTokens / 1000) * model.outputPer1k;

  return (
    <div className="relative min-h-screen">
      <div className="relative mx-auto w-full max-w-[440px] px-4 py-5 pb-16">
        <header className="flex items-center gap-3">
          <Link
            to="/"
            className="grid size-9 place-items-center rounded-full glass text-lg transition-all active:scale-95 active:depth-button-active"
            aria-label="Back to tracks"
          >
            ←
          </Link>
          <div>
            <h1 className="font-display text-xl font-semibold">
              Token cost calculator
            </h1>
            <p className="text-xs text-muted-foreground">
              Input tokens + output tokens × model price
            </p>
          </div>
        </header>

        <div className="depth-elevated mt-5 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Your prompt (input)
            </p>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary ring-1 ring-primary/20 shadow-sm">
              ~{inputTokens} tokens
            </span>
          </div>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
            className="mt-2 w-full resize-none rounded-xl bg-muted/60 p-3 text-sm leading-relaxed ring-1 ring-border outline-none focus:ring-primary shadow-inner"
          />
          <p className="mt-1.5 text-[11px] text-muted-foreground">
            Roughly 1 token ≈ 4 characters. Longer prompt = more input tokens.
          </p>
        </div>

        <div className="depth-elevated mt-4 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Answer length (output)
            </p>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary ring-1 ring-primary/20 shadow-sm">
              ~{outputTokens} tokens
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={1000}
            step={10}
            value={outputTokens}
            onChange={(e) => setOutputTokens(Number(e.target.value))}
            className="mt-3 w-full accent-primary"
            aria-label="Output tokens"
          />
          <div className="flex justify-between text-[11px] text-muted-foreground">
            <span>One-liner</span>
            <span>Short answer</span>
            <span>Full essay</span>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          <p className="pl-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Pick a model tier
          </p>
          {MODELS.map((m) => {
            const active = m.id === modelId;
            return (
              <button
                key={m.id}
                onClick={() => setModelId(m.id)}
                aria-pressed={active}
                className={`w-full rounded-2xl p-3.5 text-left transition-all active:scale-[0.99] ${
                  active
                    ? "border border-primary bg-primary/10 ring-2 ring-primary depth-card"
                    : "depth-card hover:-translate-y-0.5"
                }`}
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 ${
                      active
                        ? "border-primary bg-primary text-[11px] font-bold text-primary-foreground"
                        : "border-muted-foreground/40"
                    }`}
                    aria-hidden="true"
                  >
                    {active ? "✓" : ""}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-display text-sm font-semibold">
                        {m.name}
                      </span>
                      {active && (
                        <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                          Selected
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      {m.inputPer1k} in / {m.outputPer1k} out credits per 1K tokens
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {m.example} · {m.vibe}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-primary/25 bg-primary/5 p-5 text-center shadow-[var(--inner-highlight),var(--shadow-elevated)]">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Estimated cost
          </p>
          <p className="mt-1 font-display text-4xl font-bold text-primary">
            {cost < 10 ? cost.toFixed(2) : Math.round(cost)} credits
          </p>
          <p className="mt-1 text-xs font-semibold">{model.name}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            ({inputTokens} ÷ 1000) × {model.inputPer1k} + ({outputTokens} ÷ 1000)
            × {model.outputPer1k}
          </p>
          <p className="mt-3 rounded-xl bg-background/70 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground ring-1 ring-border">
            These are made-up practice prices, not real prices from any AI
            company. The math is real — cost = (input tokens × input rate) +
            (output tokens × output rate) — so the comparison between tiers
            behaves like the real thing.
          </p>
        </div>

        <div className="depth-card mt-4 rounded-2xl bg-foreground/5 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            🍵 The tea
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-snug text-foreground/80">
            <li>• Same prompt, different model = very different cost.</li>
            <li>• Long answers cost more — ask for "3 bullets" not "an essay".</li>
            <li>• Simple task on an advanced model = burning token-credits.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
