import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/shared/logo";

export function SimpleAuthPage({ title, description, button }: { title: string; description: string; button: string }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md p-6">
        <div className="mb-6 flex justify-center"><Logo /></div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        <div className="mt-6 space-y-4">
          <Input placeholder="Email or token" />
          {title.includes("Reset") && <Input placeholder="New password" type="password" />}
          <Button className="w-full">{button}</Button>
        </div>
        <Link href="/login" className="mt-5 block text-center text-sm text-primary">Back to sign in</Link>
      </Card>
    </main>
  );
}
