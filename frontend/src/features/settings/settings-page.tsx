import { AppFrame } from "@/components/layout/app-frame";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { viewer } from "@/lib/mock-data";

export function SettingsPage() {
  return (
    <AppFrame>
      <main className="linkedin-container max-w-3xl py-5">
        <Card className="p-6">
          <h1 className="text-2xl font-semibold">Settings</h1>
          <div className="mt-6 grid gap-4">
            <label className="space-y-1 text-sm font-medium">Name<Input defaultValue={viewer.name} /></label>
            <label className="space-y-1 text-sm font-medium">Email<Input defaultValue={viewer.email} /></label>
            <label className="space-y-1 text-sm font-medium">Location<Input defaultValue={viewer.location} /></label>
          </div>
          <Button className="mt-6">Save changes</Button>
        </Card>
      </main>
    </AppFrame>
  );
}
