import bank from "@/data/content-bank.json";

export type ChallengeType =
  | "prompt_duel"
  | "model_match"
  | "token_guess"
  | "spot_flaw";

export type Option = { id: string; text: string };

export type Scenario = {
  id: string;
  track: string;
  trackName: string;
  difficulty: number;
  challenge_type: ChallengeType;
  prompt_text: string;
  options?: Option[];
  correct_answer?: string;
  rubric?: string[];
  example_good_answer?: string;
  roast_lines: string[];
  hype_lines: string[];
  explanation_text: string;
};

export type Track = {
  track_id: string;
  track_name: string;
  description: string;
  scenarios: Scenario[];
};

type RawTrack = {
  track_id: string;
  track_name: string;
  description: string;
  scenarios: Omit<Scenario, "track" | "trackName">[];
};

export const TRACKS: Track[] = (bank as { tracks: RawTrack[] }).tracks.map(
  (t) => ({
    track_id: t.track_id,
    track_name: t.track_name,
    description: t.description,
    scenarios: t.scenarios.map((s) => ({
      ...s,
      challenge_type: s.challenge_type as ChallengeType,
      track: t.track_id,
      trackName: t.track_name,
    })),
  }),
);

export const TRACK_EMOJI: Record<string, string> = {
  token_basics: "🧩",
  prompt_engineering: "✍️",
  model_selection: "🧰",
  ai_literacy_safety: "🛡️",
};

export const TRACK_LETTER: Record<string, string> = {
  token_basics: "A",
  prompt_engineering: "B",
  model_selection: "C",
  ai_literacy_safety: "D",
};

export const CHALLENGE_LABEL: Record<ChallengeType, string> = {
  prompt_duel: "Prompt Duel",
  model_match: "Model Match",
  token_guess: "Token Guess",
  spot_flaw: "Spot the Flaw",
};

export function getTrack(id: string): Track | undefined {
  return TRACKS.find((t) => t.track_id === id);
}

export function pickLine(lines: string[], seed: string): string {
  if (lines.length === 0) return "";
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return lines[Math.abs(h + Date.now()) % lines.length] ?? lines[0]!;
}
