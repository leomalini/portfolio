import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) => (
  <Reveal className={cn("mb-10 md:mb-14 max-w-2xl", className)}>
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
      {eyebrow}
    </p>
    <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-balance">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base md:text-lg text-muted-foreground text-pretty">
        {description}
      </p>
    )}
  </Reveal>
);
