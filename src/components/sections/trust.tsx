import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { metrics, partnerNames } from "@/data/site";

export function Trust() {
  return (
    <section className="border-b border-line bg-surface">
      <Container className="py-14 lg:py-16">
        <Reveal>
          <p className="text-center text-[0.66rem] font-semibold uppercase tracking-label text-ink-muted">
            Trusted by engineering teams building what’s next
          </p>
          <div className="mt-9 grid grid-cols-2 gap-6 border-b border-line pb-12 text-center sm:grid-cols-3 lg:grid-cols-5">
            {partnerNames.map((name) => (
              <span
                key={name}
                className="text-sm font-semibold tracking-[0.18em] text-ink-secondary/60"
              >
                {name}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="grid divide-y divide-line pt-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {metrics.map((metric, index) => (
            <Reveal key={metric.label} delay={index * 0.08}>
              <div className="py-8 text-center sm:py-6">
                <p className="text-3xl font-semibold tracking-tight text-ink lg:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm text-ink-secondary">{metric.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
