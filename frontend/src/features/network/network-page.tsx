import { Check, X } from "lucide-react";
import { AppFrame } from "@/components/layout/app-frame";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { users } from "@/lib/mock-data";

export function NetworkPage() {
  return (
    <AppFrame>
      <main className="linkedin-container grid gap-4 py-5 lg:grid-cols-[300px_1fr]">
        <Card className="h-fit p-4">
          <h1 className="text-xl font-semibold">Manage my network</h1>
          {["Connections", "Following & followers", "Groups", "Events", "Pages"].map((item) => (
            <div key={item} className="mt-4 text-sm text-muted-foreground">{item}</div>
          ))}
        </Card>
        <section className="space-y-4">
          <Card className="p-4">
            <h2 className="font-semibold">Connection requests</h2>
            {users.slice(1).map((user) => (
              <div key={user.id} className="mt-4 flex items-center gap-3">
                <Avatar><AvatarImage src={user.avatar} alt={user.name} /><AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback></Avatar>
                <div className="flex-1"><p className="font-semibold">{user.name}</p><p className="text-sm text-muted-foreground">12 mutual connections</p></div>
                <Button variant="outline" size="icon"><X className="h-4 w-4" /></Button>
                <Button size="icon"><Check className="h-4 w-4" /></Button>
              </div>
            ))}
          </Card>
          <Card className="p-4">
            <h2 className="font-semibold">Profile suggestions</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {users.map((user) => (
                <Card key={user.id} className="p-4 text-center">
                  <Avatar className="mx-auto h-16 w-16"><AvatarImage src={user.avatar} alt={user.name} /><AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback></Avatar>
                  <h3 className="mt-3 font-semibold">{user.name}</h3>
                  <p className="line-clamp-2 text-sm text-muted-foreground">{user.headline}</p>
                  <Button className="mt-4 w-full" variant="outline">Connect</Button>
                </Card>
              ))}
            </div>
          </Card>
        </section>
      </main>
    </AppFrame>
  );
}
