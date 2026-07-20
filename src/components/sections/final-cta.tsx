import { Reveal } from "@/components/shared/reveal";
import { CtaButton } from "@/components/shared/cta-button";
import { Eyebrow } from "@/components/shared/eyebrow";
import { siteConfig } from "@/config/site.config";

export function FinalCta() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 py-20 md:py-28 lg:py-32"
      aria-labelledby="cta-heading"
    >
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-center text-primary-foreground md:px-16 md:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-accent/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-20 -left-16 size-72 rounded-full bg-sage/20 blur-3xl"
            />

            <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
              <Eyebrow className="text-accent-foreground/80" withLine={false}>
                방문 상담 예약
              </Eyebrow>
              <h2
                id="cta-heading"
                className="text-3xl font-semibold leading-[1.4] sm:text-4xl sm:leading-[1.4] lg:text-[2.75rem] lg:leading-[1.4]"
              >
                오늘, 나를 위한 첫걸음을 예약하세요
              </h2>
              <p className="text-lg leading-relaxed text-primary-foreground/80">
                전문 원장과의 상담으로 나에게 맞는 프로그램을 확인하실 수 있습니다.
                <br />
                부담 없이 편하게 방문해 주세요.
              </p>
              <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:flex-row">
                <CtaButton href={siteConfig.bookingUrl} size="lg" variant="accent">
                  방문 상담 예약하기
                </CtaButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
