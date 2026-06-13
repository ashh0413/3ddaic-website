import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "noise relative overflow-hidden border-b border-line bg-background pb-20 pt-36 sm:pb-24 sm:pt-44 lg:pb-28",
        className,
      )}
    >
      <div className="absolute inset-0 bg-hairline-grid bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      <div className="absolute right-[8%] top-20 size-[420px] rounded-full bg-accent/[0.045] blur-[120px]" />
      <Container className="relative z-10">
        <div className={cn("grid gap-12", aside && "lg:grid-cols-[1.15fr_0.85fr] lg:items-end")}>
          <Reveal>
            <div className="max-w-4xl">
              <p className="text-[0.68rem] font-semibold uppercase tracking-label text-accent">
                {eyebrow}
              </p>
              <h1 className="mt-6 text-balance text-5xl font-semibold leading-[0.98] tracking-tightest text-ink sm:text-6xl lg:text-[5.4rem]">
                {title}
              </h1>
              <p className="mt-7 max-w-2xl text-pretty text-base leading-7 text-ink-secondary sm:text-lg">
                {description}
              </p>
              {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
            </div>
          </Reveal>
          {aside && <Reveal delay={0.12}>{aside}</Reveal>}
        </div>
      </Container>
    </section>
  );
}
