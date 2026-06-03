import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, ExternalLink, Scale, Sparkles } from "lucide-react";
import { announcements, bootcampTimeline, faqs, homeHighlights, weeks } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MotionDiv, MotionSection } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { WeekCard } from "@/components/week-card";

export default function HomePage() {
  return (
    <main>
      <section className="code-grid hero-mask relative overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl content-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:px-8">
          <MotionDiv
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-primary/30 bg-primary/10 px-3 py-2 font-mono text-xs font-semibold text-primary">
              <Sparkles className="h-4 w-4" />
              μLearn Full Stack Bootcamp
            </div>
            <h1 className="brand-word text-5xl font-black tracking-normal text-foreground sm:text-6xl lg:text-7xl">
              <span className="brand-symbol text-primary">μ</span>Stack
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-8 text-muted-foreground">
              <p>
                <strong className="text-foreground">Mustack 2026</strong> is a 4-week Full Stack Bootcamp organized by <strong className="text-foreground">μLearn AEC</strong> and open to <strong className="text-foreground">all students of AEC</strong>.
              </p>
              <p>
                Whether you&apos;re taking your first steps into web development or looking to strengthen your skills, Mustack provides a clear learning path with curated resources, weekly projects, and a final team-based project sprint.
              </p>
              <p>
                Explore the roadmap, watch the recommended playlists, build projects, and track your journey—all from a single platform.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="#roadmap">
                  Explore roadmap
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/announcements">
                  Announcements
                  <CalendarDays className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/rules">
                  Rules
                  <Scale className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="grid gap-4"
          >
            <div className="glass-panel float-slow overflow-hidden rounded-lg border border-primary/20 p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="font-mono text-xs text-muted-foreground">μstack.run</div>
                <div className="flex gap-1.5">
                  <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-amber-300 delay-1" />
                  <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-emerald-300 delay-2" />
                </div>
              </div>
              <div className="mt-5 rounded-md border border-border/80 bg-background/70 p-4 font-mono text-sm leading-7 text-muted-foreground">
                <p className="rise-in"><span className="text-primary">$</span> init μstack --cohort fullstack</p>
                <p className="rise-in delay-1"><span className="text-blue-300">timeline</span>: June 5 - June 28</p>
                <p className="rise-in delay-2"><span className="text-blue-300">tracks</span>: html/css/js · APIs · backend · sprint</p>
                <p className="rise-in delay-3"><span className="text-blue-300">status</span>: resources online</p>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {["Frontend", "Backend", "Team Sprint"].map((item, index) => (
                  <div key={item} className={`rise-in rounded-md border border-border bg-background/55 px-3 py-3 text-center font-mono text-xs text-muted-foreground transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:text-foreground ${index === 1 ? "delay-1" : index === 2 ? "delay-2" : ""}`}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {homeHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.label} className="bg-card/70">
                    <CardHeader className="p-4">
                      <Icon className="mb-3 h-5 w-5 text-primary" />
                      <CardTitle className="text-base">{item.label}</CardTitle>
                      <p className="text-sm text-muted-foreground">{item.value}</p>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </MotionDiv>
        </div>
      </section>

      <MotionSection
        id="about"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <SectionHeading eyebrow="About μStack" title="A learning portal, not a registration platform">
          μStack gives participants one reliable place to find weekly objectives, curated playlists,
          project requirements, reminders, and the submission portal throughout the bootcamp.
        </SectionHeading>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Weekly learning resources",
              detail: "Curated playlists, objectives, and reference blocks for each bootcamp week."
            },
            {
              title: "Project requirements",
              detail: "Clear build outcomes, checklist items, and submission expectations for participants."
            },
            {
              title: "Announcements and links",
              detail: "Important reminders and the external submission portal collected in one easy place."
            }
          ].map((item) => (
            <Card key={item.title} className="bg-card/70">
              <CardHeader>
                <CheckCircle2 className="mb-3 h-5 w-5 text-primary" />
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{item.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </MotionSection>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Timeline" title="June 5 - June 28">
            The bootcamp moves from fundamentals to project execution across four focused weeks.
          </SectionHeading>
          <div className="grid gap-4 md:grid-cols-5">
            {bootcampTimeline.map((item) => (
              <article
                key={item.date}
                className="rounded-lg border border-border bg-card/70 p-5"
              >
                <p className="font-mono text-xs font-semibold text-primary">{item.date}</p>
                <h3 className="mt-3 font-semibold">{item.label}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <SectionHeading eyebrow="Rules" title="Clear guidelines for every participant">
            Individual submissions run through Weeks 1-3, team submissions happen in Week 4, and every
            participant is expected to submit original work they can explain.
          </SectionHeading>
          <Button asChild>
            <Link href="/rules">
              Read guidelines
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {["Individual work first", "AI tools allowed", "Team sprint finale"].map((item) => (
            <Card key={item} className="bg-card/70">
              <CardHeader>
                <Scale className="mb-3 h-5 w-5 text-primary" />
                <CardTitle>{item}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section id="roadmap" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Weekly Roadmap" title="Resources, projects, and submissions by week">
          Each week has a dedicated page with objectives, a playlist embed, resource cards, and project requirements.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {weeks.map((week) => (
            <div
              key={week.slug}
            >
              <WeekCard week={week} />
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <SectionHeading eyebrow="FAQ" title="Quick answers for participants" />
            <Button asChild variant="outline">
              <Link href="mailto:mulearnaec@gmail.com">
                Contact Campus Lead
                <ExternalLink className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-4">
            {faqs.map((faq) => (
              <Card key={faq.question} className="bg-card/70">
                <CardHeader>
                  <CardTitle>{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Latest Updates" title="Announcements">
          Important bootcamp updates stay visible for participants without requiring a login or admin panel.
        </SectionHeading>
        <div className="grid gap-4 md:grid-cols-3">
          {announcements.map((announcement) => (
            <Card key={announcement.title} className="bg-card/70">
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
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
          ))}
        </div>
      </section>
    </main>
  );
}
