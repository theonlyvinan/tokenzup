import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { TRACKS, TRACK_EMOJI, TRACK_LETTER } from "@/lib/content";
import { AVATARS } from "@/lib/progress";
import { useProfile } from "@/hooks/use-profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Token Broke — Learn how AI actually works" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        name: "description",
        content:
          "A fast, funny game that teaches teens token literacy: what tokens are, how to write better prompts, and which AI tool fits the job.",
      },
      { property: "og:title", content: "Token Broke — Learn how AI actually works" },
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
        <div className="flex items-center gap-2">
          <div className="grid size-9 place-items-center rounded-xl bg-primary font-display text-lg font-bold text-primary-foreground">
            TB
          </div>
          <span className="font-display text-lg font-semibold">Token Broke</span>
        </div>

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
                  className={`grid aspect-square place-items-center rounded-2xl text-3xl ring-1 transition-transform active:scale-95 ${
                    avatar === a
                      ? "bg-primary/20 ring-2 ring-primary"
                      : "glass ring-border"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
            <button
              disabled={!avatar}
              onClick={() => setStep(1)}
              className="mt-auto w-full rounded-2xl bg-primary py-4 font-display text-base font-semibold text-primary-foreground disabled:opacity-40"
            >
              That's me
            </button>
          </div>
        ) : (
          <div className="mt-10 flex flex-1 flex-col">
            <span className="w-fit rounded-full bg-cyan/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan ring-1 ring-cyan/30">
              15-second explainer
            </span>
            <h1 className="mt-4 font-display text-3xl font-semibold leading-tight">
              AI doesn't read words. It reads tokens.
            </h1>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-foreground/80">
              <p className="glass rounded-2xl p-4">
                A <strong>token</strong> is a chunk of text — about 4 characters,
                or ¾ of a word. "cat" is one token. "antidisestablishmentarianism"
                is a bunch of them.
              </p>
              <p className="glass rounded-2xl p-4">
                Every word you send and every word it replies with costs tokens.
                More tokens = slower, pricier, and the AI can start forgetting the
                start of a long chat.
              </p>
              <p className="glass rounded-2xl p-4">
                That's the whole game: say more with less, and pick the right tool
                for the job.
              </p>
            </div>
            <button
              onClick={() => onPick(avatar)}
              className="mt-auto w-full rounded-2xl bg-primary py-4 font-display text-base font-semibold text-primary-foreground"
            >
              Let's go
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function TrackMap() {
  const { profile } = useProfile();

  return (
    <div className="relative min-h-screen">
      <Glow />
      <div className="relative mx-auto w-full max-w-[440px] px-4 py-5">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid size-9 place-items-center rounded-xl bg-primary font-display text-lg font-bold text-primary-foreground">
              TB
            </div>
            <span className="font-display text-lg font-semibold">Token Broke</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-full glass px-3 py-1.5">
              <span className="text-base leading-none">🔥</span>
              <span className="text-sm font-semibold text-primary">
                {profile.streak}
              </span>
            </div>
            <div className="grid size-9 place-items-center rounded-full bg-cyan/20 text-lg ring-1 ring-cyan/30">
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
            const done = track.scenarios.filter((s) =>
              profile.completed.includes(s.id),
            ).length;
            const pct = Math.round((done / track.scenarios.length) * 100);
            return (
              <Link
                key={track.track_id}
                to="/lesson/$trackId"
                params={{ trackId: track.track_id }}
                className="block rounded-3xl glass p-4 transition-transform active:scale-[0.98]"
              >
                <div className="flex items-start gap-3">
                  <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-foreground/5 text-2xl ring-1 ring-border">
                    {TRACK_EMOJI[track.track_id]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-foreground/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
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

                <div className="mt-3 flex items-center gap-1.5">
                  {track.scenarios.map((s) => {
                    const cleared = profile.completed.includes(s.id);
                    return (
                      <div
                        key={s.id}
                        className={`h-2 flex-1 rounded-full ${
                          cleared ? "bg-lime" : "bg-foreground/10"
                        }`}
                      />
                    );
                  })}
                </div>
                <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                  {pct === 100 ? "Cleared · replay" : pct === 0 ? "Start" : "Continue"}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
