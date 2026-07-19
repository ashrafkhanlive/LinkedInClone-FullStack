"use client";

import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { useAuthStore } from "@/store/auth-store";

export default function OAuthRedirectPage() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const accessToken = params.get("accessToken");
    const refreshToken = params.get("refreshToken");

    if (!accessToken) {
      window.location.replace("/login?error=oauth");
      return;
    }

    useAuthStore.getState().setOAuthSession({ accessToken, refreshToken });
    localStorage.setItem("linkedin-clone-access-token", accessToken);

    if (refreshToken) {
      localStorage.setItem("linkedin-clone-refresh-token", refreshToken);
    }

    window.location.replace("/dashboard");
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="p-6 text-center">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="text-sm text-muted-foreground">Completing Google sign in...</p>
      </Card>
    </main>
  );
}
