import Link from "next/link";
import { ArrowLeft, CheckCircle2, Scale } from "lucide-react";
import { rulesGuidelines } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MotionDiv } from "@/components/motion";

export const metadata = {
  title: "Rules & Guidelines | μStack",
  description: "Rules, submission guidelines, certificates, awards, and conduct expectations for the μStack bootcamp."
};

export default function RulesPage() {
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
              <Scale className="h-4 w-4" />
              Bootcamp policy
            </div>
            <h1 className="brand-word max-w-4xl text-4xl font-black tracking-normal text-foreground sm:text-5xl">
              <span className="brand-symbol text-primary">μ</span>Stack Bootcamp Rules & Guidelines
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
              Participant expectations for eligibility, submissions, original work, AI usage, teamwork,
              certificates, awards, and organizer decisions.
            </p>
          </MotionDiv>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {rulesGuidelines.map((rule, index) => (
            <Card key={rule.title} className="bg-card/70">
              <CardHeader>
                <p className="font-mono text-xs font-semibold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <CardTitle>{rule.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {rule.items.map((item) => (
                    <div key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
