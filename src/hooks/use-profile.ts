import { useCallback, useEffect, useState } from "react";
import {
  completeScenario,
  loadProfile,
  saveProfile,
  touchStreak,
  type Profile,
} from "@/lib/progress";

export function useProfile() {
  const [profile, setProfile] = useState<Profile>({
    avatar: "",
    completed: [],
    streak: 0,
    lastActive: null,
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProfile(loadProfile());
    setReady(true);
  }, []);

  const chooseAvatar = useCallback((avatar: string) => {
    setProfile((p) => touchStreak(saveProfile({ ...p, avatar })));
  }, []);

  const markComplete = useCallback((id: string) => {
    setProfile((p) => touchStreak(completeScenario(p, id)));
  }, []);

  const reset = useCallback(() => {
    setProfile(
      saveProfile({ avatar: "", completed: [], streak: 0, lastActive: null }),
    );
  }, []);

  return { profile, ready, chooseAvatar, markComplete, reset };
}
