import { Hash, Search } from "lucide-react";
import { AppFrame } from "@/components/layout/app-frame";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { companies, jobs, posts, users } from "@/lib/mock-data";

export function SearchPage() {
  return (
    <AppFrame>
      <main className="linkedin-container py-5">
        <Card className="mb-4 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search people, companies, jobs, posts, hashtags" />
          </div>
        </Card>
        <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
          <Card className="h-fit p-4">
            <h2 className="font-semibold">Filters</h2>
            {["People", "Companies", "Jobs", "Posts", "Hashtags"].map((filter) => (
              <Button key={filter} className="mt-2 w-full justify-start" variant="ghost">{filter}</Button>
            ))}
          </Card>
          <section className="space-y-4">
            <ResultSection title="People">
              {users.map((user) => (
                <div key={user.id} className="flex items-center gap-3 border-b border-border py-3 last:border-0">
                  <Avatar><AvatarImage src={user.avatar} alt={user.name} /><AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback></Avatar>
                  <div className="flex-1"><p className="font-semibold">{user.name}</p><p className="text-sm text-muted-foreground">{user.headline}</p></div>
                  <Button variant="outline">Connect</Button>
                </div>
              ))}
            </ResultSection>
            <ResultSection title="Companies">
              {companies.map((company) => <p key={company.id} className="border-b border-border py-3 last:border-0"><b>{company.name}</b> - {company.tagline}</p>)}
            </ResultSection>
            <ResultSection title="Jobs">
              {jobs.map((job) => <p key={job.id} className="border-b border-border py-3 last:border-0"><b>{job.title}</b> at {job.company}</p>)}
            </ResultSection>
            <ResultSection title="Posts">
              {posts.map((post) => <p key={post.id} className="line-clamp-2 border-b border-border py-3 last:border-0">{post.content}</p>)}
            </ResultSection>
            <ResultSection title="Hashtags">
              <div className="flex flex-wrap gap-2">{["#frontend", "#hiring", "#designsystems", "#nextjs"].map((tag) => <Badge key={tag} variant="secondary"><Hash className="mr-1 h-3 w-3" />{tag}</Badge>)}</div>
            </ResultSection>
          </section>
        </div>
      </main>
    </AppFrame>
  );
}

function ResultSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <Card className="p-4"><h2 className="mb-2 text-lg font-semibold">{title}</h2>{children}</Card>;
}
