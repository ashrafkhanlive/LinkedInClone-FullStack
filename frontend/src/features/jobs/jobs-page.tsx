"use client";

import { useState } from "react";
import { Bookmark, MapPin, SlidersHorizontal } from "lucide-react";
import { AppFrame } from "@/components/layout/app-frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { jobs } from "@/lib/mock-data";

export function JobsPage() {
  const [selected, setSelected] = useState(jobs[0]);
  return (
    <AppFrame>
      <main className="linkedin-container grid gap-4 py-5 lg:grid-cols-[360px_1fr]">
        <section className="space-y-4">
          <Card className="p-4">
            <div className="flex gap-2">
              <Input placeholder="Search jobs" />
              <Button size="icon"><SlidersHorizontal className="h-4 w-4" /></Button>
            </div>
          </Card>
          {jobs.map((job) => (
            <Card key={job.id} className="cursor-pointer p-4 transition hover:border-primary" onClick={() => setSelected(job)}>
              <h2 className="font-semibold text-primary">{job.title}</h2>
              <p className="text-sm">{job.company}</p>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-4 w-4" />{job.location}</p>
              <div className="mt-3 flex gap-2">
                {job.saved && <Badge variant="secondary">Saved</Badge>}
                {job.applied && <Badge>Applied</Badge>}
              </div>
            </Card>
          ))}
        </section>
        <Card className="p-6">
          <div className="flex justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold">{selected.title}</h1>
              <p className="mt-2 text-muted-foreground">{selected.company} - {selected.location}</p>
            </div>
            <Button variant="outline" size="icon"><Bookmark className="h-5 w-5" /></Button>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge>{selected.type}</Badge>
            <Badge variant="secondary">{selected.salary}</Badge>
            <Badge variant="outline">{selected.postedAt}</Badge>
          </div>
          <p className="mt-6 leading-7 text-muted-foreground">
            Join a product-focused team building modern collaboration tools. You will work on responsive UI, accessibility, performance, and design systems.
          </p>
          <Button className="mt-6">Apply now</Button>
        </Card>
      </main>
    </AppFrame>
  );
}
