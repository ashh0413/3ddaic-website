import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className="mb-5 text-[0.68rem] font-semibold uppercase tracking-label text-accent">
        {eyebrow}
      </p>
      <h2 className="text-balance text-4xl font-semibold tracking-tightest text-ink sm:text-5xl lg:text-[4rem] lg:leading-[1.02]">
        {title}
      </h2>
      {description && (
        <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-ink-secondary sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
