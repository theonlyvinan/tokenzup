const KEY = "token-broke-profile-v1";

export type Profile = {
  avatar: string;
  completed: string[];
  streak: number;
  lastActive: string | null;
};

export const AVATARS = ["🤖", "👾", "🐸", "🦖", "🐙", "🔥", "🍵", "💀"];

const empty: Profile = {
  avatar: "",
  completed: [],
  streak: 0,
  lastActive: null,
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function loadProfile(): Profile {
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty;
    return { ...empty, ...(JSON.parse(raw) as Partial<Profile>) };
  } catch {
    return empty;
  }
}

export function saveProfile(p: Profile): Profile {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, JSON.stringify(p));
  }
  return p;
}

export function touchStreak(p: Profile): Profile {
  const t = today();
  if (p.lastActive === t) return p;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const streak = p.lastActive === yesterday ? p.streak + 1 : 1;
  return saveProfile({ ...p, streak, lastActive: t });
}

export function completeScenario(p: Profile, id: string): Profile {
  if (p.completed.includes(id)) return p;
  return saveProfile({ ...p, completed: [...p.completed, id] });
}
