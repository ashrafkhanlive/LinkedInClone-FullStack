"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, MessageSquare, Search, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { testimonials } from "@/lib/mock-data";

const features = [
  { icon: Users, title: "Professional network", text: "Connections, profile suggestions, followers, and mutual context." },
  { icon: MessageSquare, title: "Realtime-ready messaging", text: "Conversation lists, typing states, image sharing, and chat-ready UI." },
  { icon: Search, title: "Global search", text: "Search people, posts, companies, jobs, and hashtags from one surface." },
  { icon: Building2, title: "Jobs and companies", text: "Saved jobs, applied jobs, job details, company pages, and employees." },
];

export function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <header className="border-b border-border bg-card/85 backdrop-blur">
        <div className="linkedin-container flex h-16 items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#features">Features</a>
            <a href="#testimonials">Testimonials</a>
            <Link href="/jobs">Jobs</Link>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Join now</Link>
            </Button>
          </div>
        </div>
      </header>

      <section className="linkedin-container grid min-h-[calc(100vh-4rem)] items-center gap-10 py-14 lg:grid-cols-[1fr_0.85fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Frontend ready for seamless Spring Boot REST API integration.
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
            Welcome to your professional community
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            A production-ready LinkedIn-inspired UI with responsive pages, reusable components, job listings, messaging, notifications, and backend-ready API support.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Open dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Sign in with API</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative"
        >
          <Card className="glass overflow-hidden">
            <div className="h-32 bg-[url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center" />
            <div className="space-y-5 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-card bg-primary text-xl font-bold text-primary-foreground">
                  AK
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Ashraf Khan</h2>
                  <p className="text-sm text-muted-foreground">Senior Frontend Engineer</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                {["1.2k Connections", "18k Followers", "312 Views"].map((item) => (
                  <div key={item} className="rounded-lg bg-muted p-3 text-sm font-medium">
                    {item}
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-border p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Production-ready architecture
                </div>
                <p className="text-sm text-muted-foreground">
                  Scalable components, API services, dark mode, reusable UI, and efficient state management.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </section>

      <section id="features" className="border-y border-border bg-card py-16">
        <div className="linkedin-container">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Everything a professional network needs</h2>
            <p className="mt-3 text-muted-foreground">Designed as reusable feature modules, ready to connect to your Spring Boot API.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="p-5 transition hover:-translate-y-1 hover:shadow-linkedin">
                <feature.icon className="mb-4 h-6 w-6 text-primary" />
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="linkedin-container py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((item) => (
            <Card key={item.name} className="p-6">
              <p className="text-lg leading-8">&quot;{item.quote}&quot;</p>
              <div className="mt-5 text-sm text-muted-foreground">
                <strong className="text-foreground">{item.name}</strong> - {item.title}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t border-border bg-card py-8">
        <div className="linkedin-container flex flex-col justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <Logo />
          <span>Copyright © 2025-2026 Coder Berojgar. All Rights Reserved.</span>
        </div>
      </footer>
    </div>
  );
}
