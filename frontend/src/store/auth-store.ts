import { create } from "zustand";
import { persist } from "zustand/middleware";
import { viewer } from "@/lib/mock-data";
import type { User } from "@/types";

type AuthState = {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  loginWithMock: () => void;
  setSession: (payload: { user: User; accessToken: string; refreshToken?: string }) => void;
  setOAuthSession: (payload: { accessToken: string; refreshToken?: string | null }) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: viewer,
      accessToken: "mock-access-token",
      refreshToken: "mock-refresh-token",
      loginWithMock: () =>
        set({
          user: viewer,
          accessToken: "mock-access-token",
          refreshToken: "mock-refresh-token",
        }),
      setSession: ({ user, accessToken, refreshToken }) => set({ user, accessToken, refreshToken: refreshToken ?? null }),
      setOAuthSession: ({ accessToken, refreshToken }) =>
        set({
          user: viewer,
          accessToken,
          refreshToken: refreshToken ?? null,
        }),
      logout: () => set({ user: null, accessToken: null, refreshToken: null }),
    }),
    {
      name: "linkedin-clone-auth",
    },
  ),
);
