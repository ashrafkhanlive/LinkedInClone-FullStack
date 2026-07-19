import { AppFrame } from "@/components/layout/app-frame";
import { Card } from "@/components/ui/card";
import { PostCard } from "@/features/feed/post-card";
import { PostComposer } from "@/features/feed/post-composer";
import { jobs, posts, trendingNews, users, viewer } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function DashboardPage() {
  return (
    <AppFrame>
      <main className="linkedin-container grid gap-4 py-5 lg:grid-cols-[260px_1fr_320px]">
        <aside className="space-y-4">
          <Card className="overflow-hidden text-center">
            <div className="h-20 bg-cover bg-center" style={{ backgroundImage: `url(${viewer.cover})` }} />
            <Avatar className="mx-auto -mt-8 h-20 w-20 border-4 border-card">
              <AvatarImage src={viewer.avatar} alt={viewer.name} />
              <AvatarFallback>AK</AvatarFallback>
            </Avatar>
            <div className="p-4">
              <h2 className="font-semibold">{viewer.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{viewer.headline}</p>
            </div>
            <div className="border-t border-border p-4 text-left text-sm">
              <div className="flex justify-between"><span>Profile viewers</span><b>{viewer.profileViews}</b></div>
              <div className="mt-2 flex justify-between"><span>Connections</span><b>{viewer.connections}</b></div>
            </div>
          </Card>
          <Card className="p-4">
            <h3 className="font-semibold">Shortcuts</h3>
            {["Groups", "Events", "Saved items", "Premium insights"].map((item) => (
              <div key={item} className="mt-3 text-sm text-muted-foreground">{item}</div>
            ))}
          </Card>
        </aside>

        <section className="space-y-4">
          <PostComposer />
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </section>

        <aside className="space-y-4">
          <Card className="p-4">
            <h3 className="font-semibold">Trending News</h3>
            <div className="mt-3 space-y-3">
              {trendingNews.map((news) => (
                <div key={news}>
                  <p className="text-sm font-medium">{news}</p>
                  <span className="text-xs text-muted-foreground">Top story</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-4">
            <h3 className="font-semibold">People You May Know</h3>
            <div className="mt-3 space-y-3">
              {users.slice(1).map((user) => (
                <div key={user.id} className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{user.headline}</p>
                  </div>
                  <Button variant="outline" size="sm">Connect</Button>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-4">
            <h3 className="font-semibold">Latest Jobs</h3>
            <div className="mt-3 space-y-3">
              {jobs.slice(0, 2).map((job) => (
                <div key={job.id}>
                  <p className="text-sm font-semibold">{job.title}</p>
                  <p className="text-xs text-muted-foreground">{job.company} - {job.location}</p>
                  <Badge className="mt-2" variant="secondary">{job.type}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </aside>
      </main>
    </AppFrame>
  );
}
