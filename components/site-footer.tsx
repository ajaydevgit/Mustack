import Link from "next/link";
import { Github, Mail, MessageCircle, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="brand-symbol grid h-9 w-9 place-items-center rounded-md bg-primary text-xl text-primary-foreground">
              μ
            </span>
            <span className="brand-word text-lg font-black">
              <span className="brand-symbol text-xl text-primary">μ</span>Stack
            </span>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
            A 4-week full stack bootcamp resource hub. Powered by the mulearn aec. Built for weekly resources,
            project requirements, announcements, and submission access.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-muted-foreground">
          <Link className="inline-flex items-center gap-2 transition hover:text-foreground" href="mailto:mulearnaec@gmail.com">
            <Mail className="h-4 w-4" />
            mulearnaec@gmail.com
          </Link>
          <Link className="inline-flex items-center gap-2 transition hover:text-foreground" href="tel:9895344059">
            <Phone className="h-4 w-4" />
            Ajay (Campus Lead): 9895344059
          </Link>
        </div>
      </div>
    </footer>
  );
}
