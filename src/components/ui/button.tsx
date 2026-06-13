import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "text";
  showArrow?: boolean;
};

export function Button({
  className,
  variant = "primary",
  showArrow = false,
  children,
  ...props
}: ButtonProps) {
  return (
    <a
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all duration-300",
        variant === "primary" &&
          "bg-accent text-background hover:bg-accent-light hover:shadow-[0_14px_40px_-12px_rgba(255,209,0,0.55)]",
        variant === "secondary" &&
          "border border-line bg-card text-ink hover:border-accent/60 hover:bg-surface",
        variant === "text" &&
          "h-auto rounded-none px-0 text-ink-secondary hover:text-ink",
        className,
      )}
      {...props}
    >
      {children}
      {showArrow && (
        <ArrowUpRight
          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </a>
  );
}
