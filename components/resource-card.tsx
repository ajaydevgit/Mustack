import { ExternalLink, LucideIcon } from "lucide-react";
import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type ResourceCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  link?: string;
  linkLabel?: string;
};

export function ResourceCard({ title, description, icon: Icon, link, linkLabel }: ResourceCardProps) {
  return (
    <Card className="flex h-full flex-col bg-card/70">
      <CardHeader className="flex-1">
        <div className="mb-3 grid h-10 w-10 place-items-center rounded-md bg-secondary text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        {link && (
          <div className="mt-4">
            <Button asChild variant="outline" size="sm" className="w-full">
              <Link href={link} target="_blank" rel="noopener noreferrer">
                {linkLabel || "Watch Video"}
                <ExternalLink className="ml-2 h-3 w-3" />
              </Link>
            </Button>
          </div>
        )}
      </CardHeader>
    </Card>
  );
}
