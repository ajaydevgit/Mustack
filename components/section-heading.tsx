import { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
};

export function SectionHeading({ eyebrow, title, children }: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow ? <p className="mb-3 font-mono text-xs font-semibold uppercase text-primary">{eyebrow}</p> : null}
      <h2 className="text-2xl font-bold tracking-normal text-foreground sm:text-3xl">{title}</h2>
      {children ? <p className="mt-4 text-base leading-7 text-muted-foreground">{children}</p> : null}
    </div>
  );
}
