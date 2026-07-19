"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/shared/logo";
import { useAuthStore } from "@/store/auth-store";

const googleOAuthUrl = process.env.NEXT_PUBLIC_GOOGLE_OAUTH_URL ?? "http://localhost:8080/oauth2/authorization/google";

const schema = z.object({
  name: z.string().optional(),
  location: z.string().optional(),
  email: z.string().email(),
  password: z.string().min(8, "Use at least 8 characters"),
});

type AuthValues = z.infer<typeof schema>;

export function AuthCard({ mode }: { mode: "login" | "register" }) {
  const loginWithMock = useAuthStore((state) => state.loginWithMock);
  const form = useForm<AuthValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", name: "", location: "" },
  });

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md border-border/70 bg-card/95 p-6 shadow-xl">
        <div className="mb-6 flex justify-center">
          <Logo className="text-primary" />
        </div>
        <h1 className="text-2xl font-semibold">{mode === "login" ? "Sign in" : "Join LinkedIn Clone"}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {mode === "login" ? "Stay updated on your professional world." : "Make the most of your professional life."}
        </p>
        <form
          className="mt-6 space-y-4"
          onSubmit={form.handleSubmit(() => {
            loginWithMock();
            window.location.href = "/dashboard";
          })}
        >
          {mode === "register" && (
            <>
              <label className="space-y-1 text-sm font-medium">
                Name
                <Input {...form.register("name")} placeholder="Ashraf Khan" />
              </label>
              <label className="space-y-1 text-sm font-medium">
                Location
                <Input {...form.register("location")} placeholder="Bengaluru, India" />
              </label>
            </>
          )}
          <label className="space-y-1 text-sm font-medium">
            Email
            <Input {...form.register("email")} placeholder="you@example.com" />
            {form.formState.errors.email && <span className="text-xs text-destructive">{form.formState.errors.email.message}</span>}
          </label>
          <label className="space-y-1 text-sm font-medium">
            Password
            <Input type="password" {...form.register("password")} placeholder="Password" />
            {form.formState.errors.password && <span className="text-xs text-destructive">{form.formState.errors.password.message}</span>}
          </label>
          <Button className="w-full" type="submit">
            {mode === "login" ? "Sign in" : "Agree and join"}
          </Button>
        </form>
        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or
          <span className="h-px flex-1 bg-border" />
        </div>
        <Button variant="outline" className="w-full rounded-full bg-card" asChild>
          <a href={googleOAuthUrl}>
            <FcGoogle className="h-5 w-5" /> Continue with Google
          </a>
        </Button>
        <div className="mt-5 text-center text-sm text-muted-foreground">
          {mode === "login" ? (
            <>
              New here? <Link className="font-semibold text-primary" href="/register">Join now</Link>
            </>
          ) : (
            <>
              Already on LinkedIn Clone? <Link className="font-semibold text-primary" href="/login">Sign in</Link>
            </>
          )}
        </div>
        <div className="mt-3 text-center text-sm">
          <Link className="text-primary" href="/forgot-password">Forgot password?</Link>
        </div>
      </Card>
    </main>
  );
}
