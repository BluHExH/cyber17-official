import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "cyan" | "violet" | "amber" | "success";
  className?: string;
}

const variants = {
  default: "bg-surface-elevated text-text-muted border-border",
  cyan: "bg-cyan/10 text-cyan border-cyan/20",
  violet: "bg-violet/10 text-violet border-violet/20",
  amber: "bg-amber/10 text-amber border-amber/20",
  success: "bg-success/10 text-success border-success/20",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
