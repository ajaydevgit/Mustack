import Link from "next/link";
import { ArrowLeft, Megaphone } from "lucide-react";
import { announcements } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MotionDiv } from "@/components/motion";

export const metadata = {
  title: "Announcements | μStack",
  description: "Important updates for the μStack full stack bootcamp."
};

export default function AnnouncementsPage() {
  return (
    <main className="min-h-screen">
      <section className="code-grid border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" className="mb-8">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back home
            </Link>
          </Button>
          <MotionDiv initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-3 py-2 font-mono text-xs font-semibold text-primary">
              <Megaphone className="h-4 w-4" />
              Important updates
            </div>
            <h1 className="max-w-4xl text-4xl font-black tracking-normal text-foreground sm:text-5xl">
              Announcements
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
              Updates, reminders, and participant-facing notes for the μStack bootcamp.
            </p>
          </MotionDiv>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4">
          {announcements.map((announcement, index) => (
            <MotionDiv
              key={announcement.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
            >
              <Card className="bg-card/70">
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-md bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">
                      {announcement.tag}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{announcement.date}</span>
                  </div>
                  <CardTitle>{announcement.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">{announcement.description}</p>
                </CardContent>
              </Card>
            </MotionDiv>
          ))}
        </div>
      </section>
    </main>
  );
}
