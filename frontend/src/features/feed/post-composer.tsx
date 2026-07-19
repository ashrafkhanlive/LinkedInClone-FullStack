"use client";

import { useState } from "react";
import { ImageIcon, Newspaper, Smile, Video } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuthStore } from "@/store/auth-store";

export function PostComposer() {
  const user = useAuthStore((state) => state.user);
  const [value, setValue] = useState("");

  return (
    <Card className="p-4">
      <div className="flex gap-3">
        <Avatar>
          <AvatarImage src={user?.avatar} alt={user?.name} />
          <AvatarFallback>{user?.name?.slice(0, 2) ?? "ME"}</AvatarFallback>
        </Avatar>
        <Textarea
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Start a post"
          className="min-h-20 resize-none rounded-xl bg-muted/60 transition focus-visible:bg-card"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {[
            [ImageIcon, "Image"],
            [Video, "Video"],
            [Smile, "Poll"],
            [Newspaper, "Article"],
          ].map(([Icon, label]) => (
            <Button key={label as string} variant="ghost" size="sm" type="button" className="rounded-full">
              <Icon className="h-4 w-4" />
              {label as string}
            </Button>
          ))}
        </div>
        <Button
          disabled={!value.trim()}
          className="rounded-full px-6"
          onClick={() => {
            toast.success("Post published with optimistic UI");
            setValue("");
          }}
        >
          Post
        </Button>
      </div>
    </Card>
  );
}
