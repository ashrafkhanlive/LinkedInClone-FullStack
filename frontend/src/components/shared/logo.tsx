import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 font-bold tracking-tight", className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-lg text-primary-foreground">
        in
      </span>
      <span className="hidden text-lg sm:inline">LinkedIn Clone</span>
    </Link>
  );
}
