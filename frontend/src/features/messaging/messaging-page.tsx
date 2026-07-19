import { Smile, ImageIcon, Send } from "lucide-react";
import { AppFrame } from "@/components/layout/app-frame";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { conversations, viewer } from "@/lib/mock-data";

export function MessagingPage() {
  const active = conversations[0];
  return (
    <AppFrame>
      <main className="linkedin-container grid min-h-[calc(100vh-4rem)] gap-4 py-5 lg:grid-cols-[340px_1fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-border p-4 text-xl font-semibold">Messaging</div>
          {conversations.map((conversation) => (
            <div key={conversation.id} className="flex gap-3 border-b border-border p-4">
              <div className="relative">
                <Avatar>
                  <AvatarImage src={conversation.participant.avatar} alt={conversation.participant.name} />
                  <AvatarFallback>{conversation.participant.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                {conversation.online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-emerald-500" />}
              </div>
              <div>
                <p className="font-semibold">{conversation.participant.name}</p>
                <p className="text-sm text-muted-foreground">{conversation.typing ? "Typing..." : conversation.messages.at(-1)?.body}</p>
              </div>
            </div>
          ))}
        </Card>
        <Card className="flex overflow-hidden">
          <div className="flex min-h-[620px] flex-1 flex-col">
            <div className="flex items-center gap-3 border-b border-border p-4">
              <Avatar>
                <AvatarImage src={active.participant.avatar} alt={active.participant.name} />
                <AvatarFallback>{active.participant.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{active.participant.name}</p>
                <p className="text-xs text-muted-foreground">{active.online ? "Online" : "Offline"}</p>
              </div>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto bg-muted/30 p-4">
              {active.messages.map((message) => (
                <div key={message.id} className={message.senderId === viewer.id ? "ml-auto max-w-md rounded-lg bg-primary p-3 text-primary-foreground" : "max-w-md rounded-lg bg-card p-3"}>
                  {message.body}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-border p-4">
              <Button variant="ghost" size="icon"><Smile className="h-5 w-5" /></Button>
              <Button variant="ghost" size="icon"><ImageIcon className="h-5 w-5" /></Button>
              <Input placeholder="Write a message" />
              <Button size="icon"><Send className="h-5 w-5" /></Button>
            </div>
          </div>
        </Card>
      </main>
    </AppFrame>
  );
}
