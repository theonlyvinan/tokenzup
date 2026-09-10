import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Coins, MessageSquareText, Shapes, ShieldCheck } from "lucide-react";
import { TRACKS, TRACK_LETTER } from "@/lib/content";
import { AVATARS } from "@/lib/progress";
import { useProfile } from "@/hooks/use-profile";
import logoAsset from "@/assets/tokenup-mascot-dollar.png";

const TRACK_ICONS = {
  token_basics: Coins,
  prompt_engineering: MessageSquareText,
  model_selection: Shapes,
  ai_literacy_safety: ShieldCheck,
} as const;

function BrandMark() {
  return (
    <div className="flex items-center gap-2">
      <img
        src={logoAsset}
        alt="TokenzUp coin mascot"
        width={36}
        height={36}
        className="size-9 rounded-full object-cover"
      />
      <span className="font-display text-lg font-semibold">TokenzUp</span>
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TokenzUp — Learn how AI actually works" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        name: "description",
        content:
          "A fast, funny game that teaches teens token literacy: what tokens are, how to write better prompts, and which AI tool fits the job.",
      },
      { property: "og:title", content: "TokenzUp — Learn how AI actually works" },
      {
        property: "og:description",
        content:
          "Scenario, answer, roast or hype, then the tea. Token literacy for ages 12–16.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { profile, ready, chooseAvatar } = useProfile();
  if (!ready) return <div className="min-h-screen bg-background" />;
  if (!profile.avatar) return <Onboarding onPick={chooseAvatar} />;
  return <TrackMap />;
}

function Glow() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute -left-16 -top-24 size-72 rounded-full bg-cyan/20 blur-3xl" />
      <div className="absolute -right-20 top-1/3 size-80 rounded-full bg-magenta/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 size-72 rounded-full bg-primary/10 blur-3xl" />
    </div>
  );
}

function Onboarding({ onPick }: { onPick: (a: string) => void }) {
  const [step, setStep] = useState(0);
  const [avatar, setAvatar] = useState("");

  return (
    <div className="relative min-h-screen">
      <Glow />
      <div className="relative mx-auto flex min-h-screen w-full max-w-[440px] flex-col px-4 py-8">
        <BrandMark />

        {step === 0 ? (
          <div className="mt-10 flex flex-1 flex-col">
            <h1 className="font-display text-3xl font-semibold leading-tight">
              Pick your face.
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              This is you getting roasted later. Choose wisely.
            </p>
            <div className="mt-6 grid grid-cols-4 gap-3">
              {AVATARS.map((a) => (
                <button
                  key={a}
                  onClick={() => setAvatar(a)}
                  className={`grid aspect-square place-items-center rounded-2xl text-3xl ring-1 transition-all active:scale-95 ${
                    avatar === a
                      ? "bg-primary/20 ring-2 ring-primary depth-button"
                      : "glass ring-border hover:shadow-md"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
            <button
              disabled={!avatar}
              onClick={() => setStep(1)}
              className="mt-auto mb-12 w-full rounded-2xl bg-primary py-4 font-display text-base font-semibold text-primary-foreground depth-button transition-all active:scale-[0.98] active:depth-button-active disabled:opacity-40 disabled:shadow-none"
            >
              That's me
            </button>
          </div>
        ) : (
          <div className="mt-8 flex flex-1 flex-col">
            <TokenExplainer onDone={() => onPick(avatar)} />
          </div>
        )}
      </div>
    </div>
  );
}

const TOKEN_DEMOS = [
  {
    sentence: "That prompt was mid, no cap.",
    tokens: ["That", " prompt", " was", " mid", ",", " no", " cap", "."],
  },
  {
    sentence: "According to my calculations, that was catastrophically incorrect. Bazinga.",
    tokens: [
      "According",
      " to",
      " my",
      " calculations",
      ",",
      " that",
      " was",
      " catastrophic",
      "ally",
      " incorrect",
      ".",
      " Bazinga",
      ".",
    ],
  },
];

const DEFS = [
  {
    term: "Prompt",
    tag: "what you type",
    def: "The message you send the AI to tell it what you want.",
  },
  {
    term: "Token",
    tag: "what the AI reads",
    def: "A small chunk of your prompt — sometimes a word, sometimes just part of one.",
  },
];

function TokenExplainer({ onDone }: { onDone: () => void }) {
  const [page, setPage] = useState(0);
  const [demo, setDemo] = useState(0);

  useEffect(() => {
    if (page !== 0) return;
    const timer = window.setInterval(
      () => setDemo((current) => (current + 1) % TOKEN_DEMOS.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, [page]);

  const current = TOKEN_DEMOS[demo] ?? TOKEN_DEMOS[0];

  return (
    <section className="flex flex-1 flex-col">
      {page === 0 ? (
        <div key="defs" className="animate-sheet flex flex-1 flex-col">
          <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary ring-1 ring-primary/20">
            15-second explainer · 1 of 2
          </span>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {DEFS.map((d) => (
              <div
                key={d.term}
                className="depth-card rounded-2xl p-4"
              >
                <p className="font-display text-lg font-semibold">
                  {d.term}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {d.tag}
                </p>
                <p className="mt-1.5 text-sm leading-snug text-muted-foreground">
                  {d.def}
                </p>
              </div>
            ))}
          </div>

          {/* The token-breaking animation lives entirely inside this card. */}
          <div className="depth-elevated mt-5 overflow-hidden rounded-2xl">
            <div className="border-b border-border bg-muted/60 px-4 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Your prompt
              </p>
              <p
                key={`sentence-${demo}`}
                className="mt-1 animate-token-sentence font-display text-base font-semibold"
              >
                “{current?.sentence}”
              </p>
            </div>

            <div className="relative px-4 py-5">
              <div
                className="mx-auto flex w-fit flex-col items-center text-primary"
                aria-hidden="true"
              >
                <span className="animate-token-cut text-lg">✂</span>
                <span className="h-3 w-px bg-primary/30" />
              </div>
              <div
                key={`tokens-${demo}`}
                className="flex min-h-11 flex-wrap justify-center gap-1.5"
              >
                {current?.tokens.map((token, index) => (
                  <span
                    key={`${token}-${index}`}
                    className={`token-piece token-piece-${index + 1} rounded-lg border border-primary/25 bg-primary/10 px-2.5 py-1.5 font-mono text-xs font-bold text-primary shadow-sm`}
                  >
                    {token.replace(/^ /, "·")}
                  </span>
                ))}
              </div>
              <div
                key={`count-${demo}`}
                className="mt-4 flex items-center justify-center gap-2 animate-token-count"
              >
                <span className="grid size-6 place-items-center rounded-full bg-primary font-display text-xs font-bold text-primary-foreground shadow-sm">
                  {current?.tokens.length}
                </span>
                <span className="text-xs font-semibold">tokens</span>
              </div>
            </div>

            <div
              className="flex justify-center gap-1.5 border-t border-border py-2.5"
              aria-hidden="true"
            >
              {TOKEN_DEMOS.map((item, index) => (
                <span
                  key={item.sentence}
                  className={`h-1.5 rounded-full transition-all duration-300 ${index === demo ? "w-6 bg-primary" : "w-1.5 bg-foreground/15"}`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={() => setPage(1)}
            className="mt-auto mb-12 w-full rounded-2xl bg-primary py-4 font-display text-base font-semibold text-primary-foreground depth-button transition-all active:scale-[0.98] active:depth-button-active"
          >
            Why tokens matter →
          </button>
        </div>
      ) : (
        <div key="cost" className="animate-sheet flex flex-1 flex-col">
          <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary ring-1 ring-primary/20">
            15-second explainer · 2 of 2
          </span>
          <h1
            id="token-explainer-title"
            className="mt-3 font-display text-2xl font-semibold leading-tight"
          >
            Why tokens matter
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            AI apps charge by the token — every token you send and every token
            you get back.
          </p>

          <div className="depth-elevated mt-6 rounded-2xl p-5">
            <p className="font-display text-lg font-semibold">
              Tokens = money 💸
            </p>

            <div className="mt-5 space-y-6">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">Long messy prompt</span>
                  <span className="text-muted-foreground">~500 tokens</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-foreground/10 shadow-inner">
                  <div className="animate-token-meter h-full w-full rounded-full bg-primary" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  💰💰💰💰💰 gone. And the answer probably still mid.
                </p>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">Short clear prompt</span>
                  <span className="text-muted-foreground">~50 tokens</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-foreground/10 shadow-inner">
                  <div className="animate-token-meter h-full w-[10%] rounded-full bg-lime" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  💰 gone. Same answer, way cheaper.
                </p>
              </div>
            </div>

            <p className="mt-6 rounded-xl bg-foreground/5 px-3 py-2.5 text-center text-sm font-semibold ring-1 ring-border">
              Fewer, clearer tokens = better answers that cost less.
            </p>
          </div>

           <div className="mt-auto mb-12 flex gap-2">
            <button
              onClick={() => setPage(0)}
              className="depth-card rounded-2xl px-5 py-4 font-display text-base font-semibold transition-all active:scale-[0.98] active:depth-button-active"
            >
              ←
            </button>
            <button
              onClick={onDone}
              className="flex-1 rounded-2xl bg-primary py-4 font-display text-base font-semibold text-primary-foreground depth-button transition-all active:scale-[0.98] active:depth-button-active"
            >
              Let's go
            </button>
          </div>
        </div>
      )}
    </section>
  );
}


function TrackMap() {
  const { profile } = useProfile();

  return (
    <div className="relative min-h-screen">
      <Glow />
      <div className="relative mx-auto w-full max-w-[440px] px-4 py-5">
        <header className="flex items-center justify-between">
          <BrandMark />
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full glass px-3 py-1.5">
              <span className="text-base leading-none">🔥</span>
              <span className="text-sm font-semibold text-primary">
                {profile.streak}
              </span>
            </div>
            <div className="grid size-9 place-items-center rounded-full bg-cyan/20 text-lg ring-1 ring-cyan/30 shadow-sm">
              {profile.avatar}
            </div>
          </div>
        </header>

        <h1 className="mt-6 font-display text-2xl font-semibold">
          What are we learning today?
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {profile.completed.length} of{" "}
          {TRACKS.reduce((n, t) => n + t.scenarios.length, 0)} scenarios cleared.
        </p>

        <div className="mt-5 space-y-4 pb-10">
          {TRACKS.map((track) => {
             const TrackIcon = TRACK_ICONS[track.track_id as keyof typeof TRACK_ICONS] ?? Coins;
            const done = track.scenarios.filter((s) =>
              profile.completed.includes(s.id),
            ).length;
            const pct = Math.round((done / track.scenarios.length) * 100);
            return (
              <div key={track.track_id}>
              <Link
                to="/lesson/$trackId"
                params={{ trackId: track.track_id }}
                className="block rounded-3xl glass p-4 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className="grid size-12 shrink-0 place-items-center self-center rounded-2xl bg-muted text-primary ring-1 ring-border shadow-sm">
                    <TrackIcon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-foreground/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground ring-1 ring-border">
                        Track {TRACK_LETTER[track.track_id]}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {done}/{track.scenarios.length}
                      </span>
                    </div>
                    <h2 className="mt-1 font-display text-lg font-semibold">
                      {track.track_name}
                    </h2>
                    <p className="text-sm leading-snug text-muted-foreground">
                      {track.description}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-center gap-2">
                  {track.scenarios.map((s) => {
                    const cleared = profile.completed.includes(s.id);
                    return (
                      <div
                        key={s.id}
                        className={`size-2 rounded-full ${
                          cleared ? "bg-primary/40" : "bg-muted-foreground/25"
                        }`}
                      />
                    );
                  })}
                </div>
                <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                  {pct === 100 ? "Cleared · replay" : pct === 0 ? "Start" : "Continue"}
                </p>
              </Link>
              {track.track_id === "token_basics" && (
                <Link
                  to="/calculator"
                  className="depth-card mt-3 flex items-center justify-between rounded-2xl border-dashed border-primary/40 bg-primary/5 px-4 py-3 transition-all active:scale-[0.98]"
                >
                  <div>
                    <p className="font-display text-sm font-semibold">
                      🧮 Token cost calculator
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Type a prompt, pick a model, see the cost.
                    </p>
                  </div>
                  <span className="text-primary">→</span>
                </Link>
              )}
              </div>
            );
          })}

          <Link
            to="/tokenwhiz"
            className="depth-card block rounded-2xl px-4 py-3 text-center transition-all active:scale-[0.98]"
          >
            <p className="font-display text-sm font-semibold">
              🪙 Made by <span className="text-primary">TokenWhiz</span>
            </p>
            <p className="text-xs text-muted-foreground">
              Meet the two creators behind TokenzUp →
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
