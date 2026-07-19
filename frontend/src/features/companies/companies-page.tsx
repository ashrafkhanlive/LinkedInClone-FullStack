import { AppFrame } from "@/components/layout/app-frame";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { companies, posts, users } from "@/lib/mock-data";

export function CompaniesPage() {
  return (
    <AppFrame>
      <main className="linkedin-container py-5">
        <div className="grid gap-4 lg:grid-cols-2">
          {companies.map((company) => (
            <Card key={company.id} className="overflow-hidden">
              <div className="h-24 bg-gradient-to-r from-sky-700 to-cyan-500" />
              <div className="p-5">
                <Avatar className="-mt-14 h-20 w-20 border-4 border-card"><AvatarFallback>{company.logo}</AvatarFallback></Avatar>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div><h1 className="text-2xl font-semibold">{company.name}</h1><p className="text-muted-foreground">{company.tagline}</p></div>
                  <Button>{company.followed ? "Following" : "Follow"}</Button>
                </div>
                <div className="mt-4 flex gap-2"><Badge>{company.followers.toLocaleString()} followers</Badge><Badge variant="secondary">{company.employees.toLocaleString()} employees</Badge></div>
                <h2 className="mt-6 font-semibold">Company feed</h2>
                <p className="mt-2 text-sm text-muted-foreground">{posts[0].content}</p>
                <h2 className="mt-6 font-semibold">Employees</h2>
                <div className="mt-3 flex -space-x-2">{users.map((user) => <Avatar key={user.id} className="border-2 border-card"><AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback></Avatar>)}</div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </AppFrame>
  );
}
