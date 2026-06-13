import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/site";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={
            i < count ? "size-4 fill-accent text-accent" : "size-4 text-line"
          }
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="bg-background py-24 sm:py-28 lg:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Customer reviews"
            title="Real words from real customers."
            align="center"
          />
        </Reveal>

        <div className="mt-14 gap-4 lg:mt-20 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={(index % 3) * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-7 transition-colors duration-300 hover:border-accent/40 sm:p-8">
                <div className="flex items-center justify-between">
                  <Stars count={testimonial.rating} />
                  <Quote className="size-6 fill-accent/15 text-accent" strokeWidth={1.5} />
                </div>
                <blockquote className="mt-6 text-pretty text-lg leading-8 tracking-tight text-ink">
                  “{testimonial.quote}”
                </blockquote>
                <div className="mt-7 flex items-center gap-4 border-t border-line pt-6">
                  <div className="grid size-10 place-items-center rounded-full bg-accent text-xs font-bold text-background">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink">{testimonial.name}</p>
                    <p className="mt-1 text-xs text-ink-muted">{testimonial.role}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
