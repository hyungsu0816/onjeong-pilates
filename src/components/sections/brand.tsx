import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { brandFeatures, brandIntro } from "@/content/brand";

export function Brand() {
  return (
    <Section id="brand" aria-labelledby="brand-heading">
      <SectionHeading
        id="brand-heading"
        eyebrow="Brand"
        title={brandIntro.title}
        description={
          <>
            {brandIntro.description.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </>
        }
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {brandFeatures.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 0.08} className="h-full">
            <article className="flex h-full flex-col gap-4 rounded-lg border border-border bg-card p-8 transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(43,39,35,0.06)]">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary/[8%] text-primary">
                <feature.icon className="size-6" aria-hidden />
              </span>
              <h3 className="text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
