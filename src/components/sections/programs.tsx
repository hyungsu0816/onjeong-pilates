import { Clock, Users } from "lucide-react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { CtaButton } from "@/components/shared/cta-button";
import { programs } from "@/content/programs";
import { siteConfig } from "@/config/site.config";

export function Programs() {
  return (
    <Section id="programs" aria-labelledby="programs-heading">
      <SectionHeading
        id="programs-heading"
        eyebrow="Programs"
        title="나에게 맞는 방식으로 시작하세요"
        description={
          <>
            목표와 몸 상태에 따라 프로그램을 제안해 드립니다.
            <br />
            무엇을 골라야 할지 모르겠다면 방문 상담에서 함께 정해요.
          </>
        }
      />

      <ul className="mt-14 grid gap-6 sm:grid-cols-2">
        {programs.map((program, i) => (
          <Reveal as="li" key={program.id} delay={i * 0.06} className="h-full">
            <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-lg border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-[0_20px_45px_rgba(43,39,35,0.1)]">
              {/* 장식용 워터마크 아이콘 — hover 시 은은하게 확대 */}
              <program.icon
                aria-hidden
                className="pointer-events-none absolute -bottom-6 -right-6 size-32 rotate-[-12deg] text-primary/[0.04] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-[-6deg] group-hover:text-accent/[0.07]"
              />

              <div className="relative flex items-start justify-between gap-4">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary/[8%] text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <program.icon className="size-6" aria-hidden />
                </span>
                <div className="flex flex-wrap justify-end gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 rounded-pill bg-muted px-3 py-1">
                    <Clock className="size-3.5 text-accent" aria-hidden />
                    {program.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-pill bg-muted px-3 py-1">
                    <Users className="size-3.5 text-accent" aria-hidden />
                    {program.format}
                  </span>
                </div>
              </div>

              <div className="relative flex flex-col gap-2">
                <h3 className="text-2xl font-semibold text-foreground">
                  {program.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {program.summary}
                </p>
              </div>

              <ul className="relative mt-auto flex flex-wrap gap-2 pt-2">
                {program.points.map((point) => (
                  <li
                    key={point}
                    className="rounded-pill border border-border px-3 py-1 text-sm text-foreground/80 transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent/5"
                  >
                    {point}
                  </li>
                ))}
              </ul>

              {/* 하단 accent 라인 — hover 시 좌에서 우로 채워짐 */}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent to-primary transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
            </article>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-12 flex justify-center">
        <CtaButton href={siteConfig.bookingUrl} size="lg" variant="primary">
          프로그램 상담 예약하기
        </CtaButton>
      </Reveal>
    </Section>
  );
}
