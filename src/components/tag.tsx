import { cn } from "@/lib/utils";

export const Tag = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full border bg-secondary/60 px-2.5 py-0.5 text-xs font-medium text-secondary-foreground",
      className
    )}
  >
    {children}
  </span>
);
