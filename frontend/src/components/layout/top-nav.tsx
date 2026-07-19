"use client";

import Link from "next/link";
import { Bell, Briefcase, ChevronDown, Home, LogOut, MessageSquare, Search, Settings, UserCircle, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAuthStore } from "@/store/auth-store";

const nav = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/network", label: "My Network", icon: Users },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/messaging", label: "Messaging", icon: MessageSquare },
  { href: "/notifications", label: "Notifications", icon: Bell },
];

export function TopNav() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const initials = user?.name?.slice(0, 2).toUpperCase() ?? "ME";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-card/85 shadow-sm backdrop-blur-xl">
        <div className="linkedin-container flex h-16 items-center gap-3">
          <Logo />
          <form className="relative hidden w-full max-w-sm md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="h-10 border-transparent bg-muted pl-9 transition focus-visible:bg-card" placeholder="Search people, jobs, posts" />
          </form>
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Search">
            <Search className="h-5 w-5" />
          </Button>
          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="nav-icon">
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-11 gap-2 px-2" aria-label="Profile menu">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={user?.avatar} alt={user?.name ?? "Profile"} />
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <span className="hidden text-xs font-semibold lg:inline">Me</span>
                <ChevronDown className="hidden h-4 w-4 text-muted-foreground lg:block" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72">
              <DropdownMenuLabel className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={user?.avatar} alt={user?.name ?? "Profile"} />
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{user?.name ?? "Guest member"}</span>
                  <span className="line-clamp-2 text-xs font-normal text-muted-foreground">{user?.headline ?? "Professional network member"}</span>
                </span>
              </DropdownMenuLabel>
              <div className="px-2 pb-2">
                <Button variant="outline" size="sm" className="w-full rounded-full" asChild>
                  <Link href="/profile">View profile</Link>
                </Button>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile">
                  <UserCircle className="h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings">
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onSelect={() => {
                  logout();
                  window.location.href = "/login";
                }}
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 px-2 py-2 shadow-[0_-10px_24px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="mobile-nav-icon">
              <item.icon className="h-5 w-5" />
              <span className="truncate">{item.label === "My Network" ? "Network" : item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
