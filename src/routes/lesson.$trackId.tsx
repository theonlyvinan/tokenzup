import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  CHALLENGE_LABEL,
  TRACK_LETTER,
  getTrack,
  pickLine,
  type Scenario,
} from "@/lib/content";
import { estimateTokens, scorePrompt, type RubricResult } from "@/lib/score-prompt";
import { useProfile } from "@/hooks/use-profile";
import { BrokeMeter } from "@/components/BrokeMeter";
import { Confetti } from "@/components/Confetti";

export const Route = createFileRoute("/lesson/$trackId")({
  head: () => ({
    meta: [
      { title: "Lesson — TokenzUp" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        name: "description",
        content:
          "Answer the scenario, take the roast or the hype, then get the plain-English explanation.",
      },
      { property: "og:title", content: "Lesson — TokenzUp" },
      {
        property: "og:description",
        content: "Scenario, answer, roast or hype, then the tea.",
      },
    ],
  }),
  component: Lesson,
});

type Result = {
  correct: boolean;
  line: string;
  rubric?: RubricResult[] | undefined;
};

function Lesson() {
  const { trackId } = Route.useParams();
  const navigate = useNavigate();
  const track = getTrack(trackId);
  const { profile, ready, markComplete } = useProfile();

  const [index, setIndex] = useState<number | null>(null);
  const [choice, setChoice] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [mood, setMood] = useState(50);

  const startIndex = useMemo(() => {
    if (!track) return 0;
    const i = track.scenarios.findIndex((s) => !profile.completed.includes(s.id));
    return i === -1 ? 0 : i;
  }, [track, profile.completed]);

  if (!track) {
    return (
      <div className="grid min-h-screen place-items-center px-6 text-center">
        <div>
          <h1 className="font-display text-2xl font-semibold">Track not found</h1>
          <Link to="/" className="mt-4 inline-block text-cyan underline">
            Back to tracks
          </Link>
        </div>
      </div>
    );
  }

  if (!ready) return <div className="min-h-screen bg-background" />;

  const i = index ?? startIndex;
  const scenario = track.scenarios[i]!;
  const isDuel = scenario.challenge_type === "prompt_duel";

  function submit() {
    if (result) return;
    if (index === null) setIndex(startIndex);
    let correct = false;
    let rubric: RubricResult[] | undefined;

    if (isDuel) {
      const scored = scorePrompt(draft, scenario.rubric ?? []);
      correct = scored.passed;
      rubric = scored.results;
    } else {
      correct = choice === scenario.correct_answer;
    }

    const lines = correct ? scenario.hype_lines : scenario.roast_lines;
    setResult({ correct, line: pickLine(lines, scenario.id), rubric });
    setMood((m) => Math.max(0, Math.min(100, m + (correct ? 14 : -16))));
    // Progress tracks scenarios the player has worked through, right or wrong.
    markComplete(scenario.id);
  }

  function next() {
    setResult(null);
    setChoice(null);
    setDraft("");
    if (i + 1 >= track!.scenarios.length) {
      navigate({ to: "/" });
      return;
    }
    setIndex(i + 1);
  }

  const canSubmit = isDuel ? draft.trim().length > 0 : choice !== null;

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-16 -top-24 size-72 rounded-full bg-cyan/20 blur-3xl" />
        <div className="absolute -right-20 top-1/3 size-80 rounded-full bg-magenta/20 blur-3xl" />
      </div>

      {result?.correct && <Confetti />}
      {result && <ReactionBurst good={result.correct} />}

      <div className="relative mx-auto flex min-h-screen w-full max-w-[440px] flex-col px-4 pb-40 pt-5">
        <header className="flex items-center justify-between">
          <Link
            to="/"
            className="grid size-9 shrink-0 place-items-center rounded-full glass text-lg transition-all active:scale-95 active:depth-button-active"
            aria-label="Back to tracks"
          >
            ←
          </Link>
          <div className="mx-2 flex min-w-0 flex-1 flex-wrap items-center justify-center gap-1.5">
            {track.scenarios.map((s, idx) => {
              const state = idx < i ? "done" : idx === i ? "current" : "todo";
              return (
                <div
                  key={s.id}
                  className={`size-2 rounded-full ${
                    state === "done"
                      ? "bg-lime"
                      : state === "current"
                        ? "bg-primary"
                        : "bg-foreground/15"
                  }`}
                />
              );
            })}
          </div>
          <BrokeMeter value={mood} compact />
        </header>

        <div className="mt-5 flex items-center gap-2">
          <span className="rounded-full bg-magenta/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-magenta ring-1 ring-magenta/30">
            {CHALLENGE_LABEL[scenario.challenge_type]}
          </span>
          <span className="text-sm text-muted-foreground">
            Track {TRACK_LETTER[track.track_id]} · {i + 1}/{track.scenarios.length}
          </span>
        </div>

        <div className="depth-elevated mt-4 rounded-3xl p-4">
          <p className="font-display text-[17px] font-semibold leading-snug">
            {scenario.prompt_text}
          </p>
        </div>

        {isDuel ? (
          <DuelInput
            scenario={scenario}
            draft={draft}
            setDraft={setDraft}
            locked={!!result}
          />
        ) : (
          <div className="mt-3 flex flex-col gap-2.5">
            {scenario.options?.map((o, n) => {
              const picked = choice === o.id;
              const reveal = !!result;
              const isRight = o.id === scenario.correct_answer;
              return (
                <button
                  key={o.id}
                  disabled={reveal}
                  onClick={() => setChoice(o.id)}
                  className={`animate-pop flex items-start gap-3 rounded-2xl p-3.5 text-left ring-1 transition-all active:scale-[0.99] ${
                    reveal && isRight
                      ? "bg-lime/15 ring-lime depth-card"
                      : reveal && picked
                        ? "bg-magenta/15 ring-magenta depth-card"
                        : picked
                          ? "bg-card ring-2 ring-primary depth-card shadow-sm"
                          : "glass ring-border hover:-translate-y-0.5"
                  }`}
                  style={{ animationDelay: `${n * 45}ms` }}
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-lg font-display text-sm font-semibold shadow-sm transition-colors ${
                      reveal && isRight
                        ? "bg-lime text-primary-foreground"
                        : reveal && picked
                          ? "bg-magenta text-primary-foreground"
                          : picked
                            ? "bg-primary text-primary-foreground"
                            : "bg-foreground/5 text-muted-foreground"
                    }`}
                  >
                    {reveal && isRight ? "✓" : reveal && picked ? "✕" : picked ? "✓" : o.id.toUpperCase()}
                  </span>
                  <span className="text-sm leading-snug text-foreground/85">{o.text}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {!result && (
        <div className="fixed inset-x-0 bottom-10 z-10">
          <div className="mx-auto w-full max-w-[440px] p-4">
            <button
              onClick={submit}
              disabled={!canSubmit}
              className="w-full rounded-2xl bg-primary py-4 font-display text-base font-semibold text-primary-foreground depth-button transition-all active:scale-[0.98] active:depth-button-active disabled:opacity-40 disabled:shadow-none"
            >
              Lock it in
            </button>
          </div>
        </div>
      )}

      {result && (
        <FeedbackSheet
          result={result}
          scenario={scenario}
          onNext={next}
          last={i + 1 >= track.scenarios.length}
        />
      )}
    </div>
  );
}

function DuelInput({
  scenario,
  draft,
  setDraft,
  locked,
}: {
  scenario: Scenario;
  draft: string;
  setDraft: (v: string) => void;
  locked: boolean;
}) {
  return (
    <div className="mt-3">
      <div className="mb-1.5 flex items-center justify-between pl-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Write your prompt
        </p>
        <span className="text-[11px] text-muted-foreground">
          ~{estimateTokens(draft)} tokens
        </span>
      </div>
      <textarea
        value={draft}
        disabled={locked}
        onChange={(e) => setDraft(e.target.value)}
        rows={5}
        placeholder="Type the prompt you'd actually send…"
        className="w-full resize-none rounded-2xl bg-ink2/60 p-4 text-sm leading-relaxed text-foreground/85 ring-1 ring-border outline-none placeholder:text-muted-foreground/70 focus:ring-primary shadow-inner"
      />
      {scenario.rubric && (
        <p className="mt-2 pl-1 text-[11px] text-muted-foreground">
          Aim for: {scenario.rubric.join(" · ")}
        </p>
      )}
    </div>
  );
}

function FeedbackSheet({
  result,
  scenario,
  onNext,
  last,
}: {
  result: Result;
  scenario: Scenario;
  onNext: () => void;
  last: boolean;
}) {
  const good = result.correct;
  return (
    <div className="fixed inset-x-0 bottom-10 z-20">
      <div className="mx-auto w-full max-w-[440px]">
        <div
          className={`glass-strong rounded-t-[28px] p-5 pb-7 ${good ? "animate-sheet" : "animate-shake"}`}
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-foreground/20" />
          <div className="flex items-start gap-4">
            <div
              className={`grid size-16 shrink-0 place-items-center rounded-2xl text-4xl ring-1 shadow-sm ${
                good ? "bg-lime/15 ring-lime/30" : "bg-magenta/15 ring-magenta/30"
              }`}
            >
              {good ? "🤩" : "💀"}
            </div>
            <div className="min-w-0 flex-1">
              <p
                className={`text-[11px] font-semibold uppercase tracking-wider ${good ? "text-lime" : "text-magenta"}`}
              >
                {good ? "Hype" : "Roast"}
              </p>
              <p className="mt-1 font-display text-lg font-semibold leading-tight">
                {result.line}
              </p>
            </div>
          </div>

          {result.rubric && (
            <ul className="mt-4 space-y-1.5">
              {result.rubric.map((r) => (
                <li key={r.criterion} className="flex items-center gap-2 text-sm">
                  <span className={r.hit ? "text-lime" : "text-magenta"}>
                    {r.hit ? "✓" : "✕"}
                  </span>
                  <span className="text-foreground/75">{r.criterion}</span>
                </li>
              ))}
            </ul>
          )}

          {scenario.example_good_answer && (
            <p className="mt-3 rounded-2xl bg-foreground/5 p-3 text-sm leading-relaxed text-foreground/70 ring-1 ring-border shadow-sm">
              <span className="font-semibold text-foreground/90">Try this: </span>
              {scenario.example_good_answer}
            </p>
          )}

          <div className="depth-card mt-4 rounded-2xl bg-cyan/10 p-3.5 ring-1 ring-cyan/25">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan">
              🍵 Here's the tea
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
              {scenario.explanation_text}
            </p>
          </div>

          <button
            onClick={onNext}
            className="mt-4 w-full rounded-2xl bg-primary py-3.5 font-display text-base font-semibold text-primary-foreground depth-button transition-all active:scale-[0.98] active:depth-button-active"
          >
            {last ? "Finish track" : "Next scenario"}
          </button>
        </div>
      </div>
    </div>
  );
}

const ROASTS = [
  "That was a choice 💀",
  "Certified bruh moment",
  "The AI felt that one",
  "Tokens were harmed in this answer",
  "NPC energy, not gonna lie",
  "Bro rage-baited the model",
  "Delulu is not the solulu",
  "Absolute clown behavior 🤡",
];

function ReactionBurst({ good }: { good: boolean }) {
  const roast = useMemo(
    () => ROASTS[Math.floor(Math.random() * ROASTS.length)],
    []
  );
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-[14vh] z-40 mx-auto grid w-fit place-items-center ${
        good ? "animate-reaction-good" : "animate-reaction-oops"
      }`}
    >
      <span className="text-7xl drop-shadow-lg">{good ? "🥳" : "🫠"}</span>
      <span
        className={`mt-1 rounded-full px-4 py-1.5 font-display text-sm font-bold uppercase ${
          good
            ? "bg-lime text-background"
            : "bg-primary text-primary-foreground"
        }`}
      >
        {good ? "Absolutely cooked" : roast}
      </span>
    </div>
  );
}
