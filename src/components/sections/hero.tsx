import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { heroContent } from "@/content/hero";
import { CtaButton } from "@/components/shared/cta-button";
import { Eyebrow } from "@/components/shared/eyebrow";

/**
 * ▼ 제목 크기 / 행간(줄간격) 수정은 아래 값만 바꾸면 됩니다 ▼
 * 크기: text-3xl → 4xl → 5xl → 6xl 순으로 커집니다 (기본/sm/lg 화면별로 각각 지정)
 * 행간: leading-[1.15] 숫자가 클수록 줄 사이 간격이 넓어집니다 (예: 1.15 → 1.4 → 1.6)
 */
const HERO_TITLE_SIZE = "text-3xl sm:text-4xl lg:text-5xl";
const HERO_TITLE_LEADING = "leading-[1.4] sm:leading-[1.4] lg:leading-[1.4]";

/** 순차 등장 간격 — CSS 애니메이션이라 JS가 없어도 동작한다 */
const stagger = (i: number) => ({ animationDelay: `${0.1 + i * 0.14}s` });

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-24 md:pt-28 lg:pt-32"
      aria-labelledby="hero-heading"
    >
      {/* 배경: 필라테스 사진 — 원본(1717×916)보다 확대되지 않도록 폭을 제한하고 우측 정렬 */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <div className="relative ml-auto h-full w-full max-w-[1717px]">
          <Image
            src={siteConfig.heroImage}
            alt=""
            fill
            priority
            unoptimized
            className="object-cover object-[68%_center]"
          />
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/90 to-background/60 lg:bg-gradient-to-r lg:from-background lg:via-background/[45%] lg:to-transparent"
      />

      <div className="container pb-6 md:pb-8 lg:pb-10">
        <div className="flex max-w-2xl flex-col items-start gap-6 text-left">
          <div className="animate-fade-up" style={stagger(0)}>
            <Eyebrow>{siteConfig.nameEn}</Eyebrow>
          </div>

          <h1
            id="hero-heading"
            style={stagger(1)}
            className={`${HERO_TITLE_SIZE} ${HERO_TITLE_LEADING} animate-fade-up font-semibold tracking-tight text-foreground`}
          >
            {heroContent.heading}
            <br />
            <span className="text-primary">{heroContent.headingAccent}</span>
          </h1>

          <p
            style={stagger(2)}
            className="animate-fade-up text-lg leading-relaxed text-muted-foreground"
          >
            {heroContent.subtext.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </p>

          <div
            style={stagger(3)}
            className="mt-3 flex animate-fade-up flex-wrap gap-4"
          >
            <CtaButton href={siteConfig.bookingUrl} size="xl">
              방문 상담 예약
            </CtaButton>
            <CtaButton
              href={siteConfig.kakaoChannelUrl}
              variant="outline"
              size="xl"
              withIcon={false}
            >
              <MessageCircle aria-hidden />
              1:1 상담
            </CtaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
