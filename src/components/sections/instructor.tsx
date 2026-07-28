import { Check } from "lucide-react";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Figure } from "@/components/shared/figure";
import { instructor } from "@/content/instructor";

/** 대표원장 소개 – Figure/텍스트 2단 레이아웃은 그대로 두고, 아래 자격사항만 카테고리별 3단으로 분리 */

export function Instructor() {
  return (
    <Section id="instructor" muted aria-labelledby="instructor-heading">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <Figure
            src={instructor.image}
            alt={`${instructor.name} ${instructor.role}`}
            aspect="aspect-[4/5]"
            className="mx-auto max-w-md"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </Reveal>

        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <Reveal>
            <Eyebrow>Instructor</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="instructor-heading"
              className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl"
            >
              {instructor.name}
              <span className="ml-3 align-middle text-lg font-normal text-muted-foreground">
                {instructor.role}
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="border-l-2 border-accent pl-5 text-lg italic leading-relaxed text-foreground/90">
              “{instructor.intro}”
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex flex-col gap-3 text-muted-foreground">
              {instructor.bio.map((line) => (
                <p key={line} className="leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <ul className="flex flex-wrap gap-2">
              {instructor.highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-full bg-accent/10 px-3.5 py-1.5 text-sm text-foreground"
                >
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.22}>
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {instructor.credentialGroups.map((group) => (
            <div
              key={group.category}
              className="min-w-0 rounded-lg border border-border bg-card p-6"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/[12%] text-accent">
                  <group.icon className="size-4.5" aria-hidden />
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {group.category}
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className="mt-0.5 size-3.5 shrink-0 text-accent"
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1 break-words leading-relaxed text-muted-foreground">
                      {c}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
