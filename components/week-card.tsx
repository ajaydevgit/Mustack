import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { weeks } from "@/lib/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Week = (typeof weeks)[number];

export function WeekCard({ week }: { week: Week }) {
  const Icon = week.icon;

  return (
    <Card className="group overflow-hidden bg-card/70 transition duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-glow">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className={`grid h-11 w-11 place-items-center rounded-md bg-gradient-to-br ${week.color} text-background transition duration-300 group-hover:rotate-3 group-hover:scale-105`}>
            <Icon className="h-5 w-5" />
          </div>
          <span className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground">
            {week.dates}
          </span>
        </div>
        <div>
          <p className="font-mono text-xs font-semibold uppercase text-primary">{week.week}</p>
          <CardTitle className="mt-2">{week.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="min-h-16 text-sm leading-6 text-muted-foreground">{week.subtitle}</p>
        <div className="mt-5 grid gap-2">
          {week.projectOptions.slice(0, 3).map((item) => (
            <span key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              {item}
            </span>
          ))}
        </div>
        <Button asChild variant="outline" className="mt-6 w-full">
          <Link href={`/${week.slug}`}>
            Open resources
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
