"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Bookmark, MessageCircle, Repeat2, Send, ThumbsUp, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Post } from "@/types";

export function PostCard({ post }: { post: Post }) {
  return (
    <motion.article initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="overflow-hidden">
        <div className="p-4">
          <div className="flex gap-3">
            <Avatar>
              <AvatarImage src={post.author.avatar} alt={post.author.name} />
              <AvatarFallback>{post.author.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">{post.author.name}</h3>
              <p className="line-clamp-2 text-xs text-muted-foreground">{post.author.headline}</p>
              <p className="text-xs text-muted-foreground">{post.createdAt}</p>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full" aria-label="Bookmark">
              <Bookmark className={post.bookmarked ? "h-5 w-5 fill-primary text-primary" : "h-5 w-5"} />
            </Button>
          </div>
          <p className="mt-4 whitespace-pre-line text-sm leading-6">{post.content}</p>
        </div>
        {post.image && (
          <div className="relative aspect-[16/9] w-full">
            <Image src={post.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 640px" />
          </div>
        )}
        <div className="flex items-center justify-between border-t border-border px-4 py-2 text-sm text-muted-foreground">
          <span>{post.likes.toLocaleString()} likes</span>
          <span>{post.comments.length} comments</span>
        </div>
        <div className="grid grid-cols-5 border-t border-border p-1">
          {[
            [ThumbsUp, "Like"],
            [MessageCircle, "Comment"],
            [Repeat2, "Repost"],
            [Send, "Share"],
            [Trash2, "Delete"],
          ].map(([Icon, label]) => (
            <Button key={label as string} variant="ghost" size="sm" className="rounded-md text-muted-foreground">
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{label as string}</span>
            </Button>
          ))}
        </div>
        {post.comments.length > 0 && (
          <div className="space-y-3 border-t border-border bg-muted/30 p-4">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
                  <AvatarFallback>{comment.author.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 rounded-lg bg-card p-3 text-sm">
                  <div className="font-semibold">{comment.author.name}</div>
                  <p className="text-muted-foreground">{comment.content}</p>
                  {comment.replies?.map((reply) => (
                    <div key={reply.id} className="mt-3 border-l-2 border-border pl-3">
                      <span className="font-semibold">{reply.author.name}</span>
                      <p className="text-muted-foreground">{reply.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </motion.article>
  );
}
