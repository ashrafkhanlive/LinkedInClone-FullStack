"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { AppFrame } from "@/components/layout/app-frame";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { notifications as seed } from "@/lib/mock-data";

export function NotificationsPage() {
  const [items, setItems] = useState(seed);
  return (
    <AppFrame>
      <main className="linkedin-container max-w-3xl py-5">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-border p-4">
            <h1 className="text-xl font-semibold">Notifications</h1>
            <Button variant="outline" onClick={() => setItems((current) => current.map((item) => ({ ...item, read: true })))}>
              Mark all read
            </Button>
          </div>
          {items.map((item) => (
            <div key={item.id} className={item.read ? "flex gap-3 border-b border-border p-4" : "flex gap-3 border-b border-border bg-accent/50 p-4"}>
              <Avatar>
                <AvatarImage src={item.actor.avatar} alt={item.actor.name} />
                <AvatarFallback>{item.actor.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p><b>{item.actor.name}</b> {item.message}</p>
                <p className="text-sm text-muted-foreground">{item.createdAt}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setItems((current) => current.filter((next) => next.id !== item.id))}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </Card>
      </main>
    </AppFrame>
  );
}
