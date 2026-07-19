import Image from "next/image";
import { AppFrame } from "@/components/layout/app-frame";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { education, experiences, posts, viewer } from "@/lib/mock-data";

export function ProfilePage() {
  return (
    <AppFrame>
      <main className="linkedin-container grid gap-4 py-5 lg:grid-cols-[1fr_320px]">
        <section className="space-y-4">
          <Card className="overflow-hidden">
            <div className="relative h-56">
              <Image src={viewer.cover} alt="" fill className="object-cover" />
            </div>
            <div className="p-6">
              <Avatar className="-mt-20 h-36 w-36 border-4 border-card">
                <AvatarImage src={viewer.avatar} alt={viewer.name} />
                <AvatarFallback>AK</AvatarFallback>
              </Avatar>
              <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row">
                <div>
                  <h1 className="text-3xl font-semibold">{viewer.name}</h1>
                  <p className="mt-1 text-muted-foreground">{viewer.headline}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{viewer.location}</p>
                  <p className="mt-2 text-sm text-primary">{viewer.connections.toLocaleString()} connections</p>
                </div>
                <div className="flex gap-2">
                  <Button>Edit profile</Button>
                  <Button variant="outline">Settings</Button>
                </div>
              </div>
            </div>
          </Card>
          <ProfileSection title="About">
            <p className="leading-7 text-muted-foreground">
              Frontend engineer focused on accessible, high-performance product surfaces,
              design systems, and practical engineering leadership.
            </p>
          </ProfileSection>
          <ProfileSection title="Experience">
            {experiences.map((item) => (
              <div key={item.id} className="border-b border-border py-4 last:border-0">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm">{item.company}</p>
                <p className="text-sm text-muted-foreground">{item.period} - {item.location}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </ProfileSection>
          <ProfileSection title="Education">
            {education.map((item) => (
              <div key={item.id}>
                <h3 className="font-semibold">{item.school}</h3>
                <p className="text-sm text-muted-foreground">{item.degree} - {item.period}</p>
              </div>
            ))}
          </ProfileSection>
          <ProfileSection title="Skills">
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "TypeScript", "Accessibility", "Design Systems", "Performance"].map((skill) => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
              ))}
            </div>
          </ProfileSection>
        </section>
        <aside className="space-y-4">
          <Card className="p-4">
            <h2 className="font-semibold">Analytics</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <Stat label="Followers" value={viewer.followers.toLocaleString()} />
              <Stat label="Following" value={viewer.following.toLocaleString()} />
              <Stat label="Views" value={viewer.profileViews.toString()} />
              <Stat label="Posts" value={posts.length.toString()} />
            </div>
          </Card>
          <ProfileSection title="Languages">
            <div className="space-y-2 text-sm text-muted-foreground">{viewer.languages.map((language) => <p key={language}>{language}</p>)}</div>
          </ProfileSection>
          <ProfileSection title="Certificates">
            <p className="text-sm text-muted-foreground">Advanced Frontend Architecture</p>
            <p className="text-sm text-muted-foreground">Web Accessibility Specialist</p>
          </ProfileSection>
          <ProfileSection title="Projects">
            <p className="text-sm text-muted-foreground">Professional network dashboard, UI kit, and search system.</p>
          </ProfileSection>
          <ProfileSection title="Recommendations">
            <p className="text-sm text-muted-foreground">Maya recommended Aarav for product-minded engineering work.</p>
          </ProfileSection>
        </aside>
      </main>
    </AppFrame>
  );
}

function ProfileSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="p-5">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      {children}
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted p-3">
      <p className="font-semibold">{value}</p>
      <p className="text-muted-foreground">{label}</p>
    </div>
  );
}
