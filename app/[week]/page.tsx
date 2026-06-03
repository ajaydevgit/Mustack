import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink, FileCheck2, Play } from "lucide-react";
import { weeks } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MotionDiv } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";

type WeekPageProps = {
  params: Promise<{
    week: string;
  }>;
};

export function generateStaticParams() {
  return weeks.map((week) => ({ week: week.slug }));
}

export async function generateMetadata({ params }: WeekPageProps) {
  const { week: slug } = await params;
  const week = weeks.find((item) => item.slug === slug);

  if (!week) {
    return {};
  }

  return {
    title: `${week.week}: ${week.title} | μStack`,
    description: week.subtitle
  };
}

export default async function WeekPage({ params }: WeekPageProps) {
  const { week: slug } = await params;
  const week = weeks.find((item) => item.slug === slug);

  if (!week) {
    notFound();
  }

  const Icon = week.icon;

  return (
    <main>
      <section className="code-grid border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" className="mb-8">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to roadmap
            </Link>
          </Button>
          <MotionDiv
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="grid gap-8 lg:grid-cols-[1fr_0.42fr]"
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-3 py-2 font-mono text-xs font-semibold text-primary">
                <Icon className="h-4 w-4" />
                {week.week} · {week.dates}
              </div>
              <h1 className="max-w-4xl text-4xl font-black tracking-normal text-foreground sm:text-5xl">
                {week.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">{week.subtitle}</p>
            </div>
            <Card className="bg-card/80">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCheck2 className="h-5 w-5 text-primary" />
                  Project
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{week.project}</p>
                <div className="mt-5 grid gap-2">
                  {week.projectOptions.map((item) => (
                    <span key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {item}
                    </span>
                  ))}
                </div>
                <Button asChild className="mt-6 w-full">
                  <Link href={week.submission}>
                    Submission Portal
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </MotionDiv>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <SectionHeading eyebrow="Overview" title="What this week covers">
            {week.overview}
          </SectionHeading>
          <div className="grid gap-3">
            {week.objectives.map((objective) => (
               <div key={objective} className="flex gap-3 rounded-lg border border-border bg-card/70 p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm leading-6 text-muted-foreground">{objective}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 content-start">
          <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold uppercase text-primary">
            <Play className="h-4 w-4" />
            Learning Materials
          </div>
          {week.videos.map((video, idx) => (
            <div key={idx} className="overflow-hidden rounded-lg border border-border bg-card shadow-glow">
              <div className="border-b border-border bg-muted/30 px-4 py-2 font-mono text-xs font-semibold text-muted-foreground">
                {video.title}
              </div>
              <iframe
                className="aspect-video w-full"
                src={video.url}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
