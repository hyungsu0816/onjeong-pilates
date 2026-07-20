import { Star, MessageSquare, ArrowRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { reviews, reviewStats, reviewKeywords, reviewsIntro } from "@/content/reviews";
import { siteConfig } from "@/config/site.config";

/** "이◯◯"처럼 이름 일부를 가린 원문자(◯)가 폰트 특성상 과도하게 커 보이는 것을 보정 */
function AuthorName({ name }: { name: string }) {
  return (
    <>
      {name.split(/(◯+)/).map((part, i) =>
        part.startsWith("◯") ? (
          <span key={i} className="inline-block align-middle text-[0.7em]">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

function StarRow({ rating, size = "size-4" }: { rating: number; size?: string }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`별점 ${rating}점`}>
      {Array.from({ length: rating }).map((_, idx) => (
        <Star key={idx} className={`${size} fill-accent text-accent`} aria-hidden />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <Section id="reviews" aria-labelledby="reviews-heading">
      <SectionHeading
        id="reviews-heading"
        eyebrow="Reviews"
        title={reviewsIntro.title}
        description={
          <>
            {reviewsIntro.description.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </>
        }
      />

      {/* 평점 요약 + 키워드 */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Reveal>
          <div className="flex h-full flex-col justify-center gap-5 rounded-lg border border-border bg-card p-8">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-center gap-3">
                <StarRow rating={5} size="size-5" />
                <span className="text-3xl font-semibold text-foreground">
                  {reviewStats.rating.toFixed(1)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                네이버 플레이스
                <br />
                평균 평점
              </p>
              <div className="h-10 w-px bg-border" aria-hidden />
              <div className="flex items-center gap-3">
                <MessageSquare className="size-6 text-accent" aria-hidden />
                <span className="text-3xl font-semibold text-foreground">
                  {reviewStats.totalCount}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                전체
                <br />
                리뷰 수
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              {reviewStats.source} · {reviewStats.updatedAt}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="h-full rounded-lg border border-border bg-card p-8">
            <h3 className="mb-5 text-sm font-semibold text-foreground">
              회원님들이 가장 많이 언급한 키워드
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              {reviewKeywords.map((k) => (
                <div key={k.label} className="flex flex-col items-center gap-2 text-center">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent/[8%] text-accent">
                    <k.icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-xs leading-snug text-foreground">{k.label}</span>
                  <span className="text-xs text-muted-foreground">{k.count}회</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-right text-xs text-muted-foreground">
              최근 6개월 네이버 플레이스 리뷰 분석 결과
            </p>
          </div>
        </Reveal>
      </div>

      {/* 후기 카드 */}
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {reviews.map((review, i) => (
          <Reveal as="li" key={review.id} delay={0.1 + i * 0.08} className="h-full">
            <figure className="flex h-full flex-col gap-4 rounded-lg border border-border bg-card p-8">
              <StarRow rating={review.rating} />
              <h3 className="text-lg font-semibold leading-snug text-foreground">
                “{review.title}”
              </h3>
              <blockquote className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {review.quote}
              </blockquote>

              <figcaption className="flex flex-col gap-4 border-t border-border pt-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/[8%] text-sm font-semibold text-primary">
                    {review.author.slice(0, 1)}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">
                      <AuthorName name={review.author} />
                    </span>
                    <span className="text-xs text-muted-foreground">
                      리뷰 {review.reviewNumber} · {review.date}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {review.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-pill bg-muted px-2.5 py-1 text-xs text-foreground/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={siteConfig.reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                >
                  네이버 플레이스 후기
                  <ArrowRight className="size-3.5" aria-hidden />
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>

      <Reveal delay={0.3} className="mt-10 flex justify-center">
        <a
          href={siteConfig.reviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-pill border border-primary/25 px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/[5%]"
        >
          네이버 플레이스에서 더 많은 후기 보기
          <ArrowRight className="size-4" aria-hidden />
        </a>
      </Reveal>
    </Section>
  );
}
