import { CalendarDays, RefreshCcw, CheckCircle2, ChevronLeft, ChevronRight, CalendarCheck, MessageCircle } from "lucide-react";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { Eyebrow } from "@/components/shared/eyebrow";
import { siteConfig } from "@/config/site.config";
import { instructor } from "@/content/instructor";

const steps = [
  {
    n: "01",
    title: "예약",
    icon: CalendarDays,
    desc: "원하는 시간과 수업을 빠르게 골라 바로 예약합니다.",
  },
  {
    n: "02",
    title: "변경",
    icon: RefreshCcw,
    desc: "스케줄 변경, 재예약, 남은 횟수 확인까지 한 흐름 안에서 이어집니다.",
  },
  {
    n: "03",
    title: "확인",
    icon: CheckCircle2,
    desc: "내 예약 상태를 바로 확인하고 다음 수업으로 이어집니다.",
  },
];

const slots = [
  { time: "07:30", name: "모닝 리포머", teacher: instructor.name, spots: "2자리" },
  { time: "12:00", name: "코어 리셋", teacher: instructor.name, spots: "3자리" },
  { time: "19:30", name: "이브닝 어패러터스", teacher: instructor.name, spots: "1자리" },
];

/**
 * 예약 시스템 소개 섹션 — 실제 예약 기능이 아닌 서비스 흐름 안내용(목업) 디자인입니다.
 * 실제 예약은 네이버 예약 / 카카오톡 채널로 외부 연동됩니다.
 */
export function ScheduleFlow() {
  return (
    <Section id="schedule" aria-labelledby="schedule-heading">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* 좌측: 모바일 예약 화면 목업 */}
        <Reveal className="order-2 lg:order-1">
          <div className="mx-auto w-full max-w-[300px]">
            <div className="rounded-[2.25rem] border-[10px] border-foreground/90 bg-foreground/90 p-1.5 shadow-[0_30px_60px_rgba(43,39,35,0.25)]">
              <div className="overflow-hidden rounded-[1.5rem] bg-primary p-5 text-primary-foreground">
                <div className="flex items-center justify-between text-xs text-primary-foreground/70">
                  <span>{siteConfig.nameEn}</span>
                  <span>MON</span>
                </div>

                <div className="mt-4 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 p-4">
                  <p className="text-[11px] text-primary-foreground/60">
                    샘플 예약 화면
                  </p>
                  <p className="mt-1 text-base font-semibold">원하는 수업 선택</p>
                  <p className="mt-0.5 text-xs text-primary-foreground/70">
                    요일과 수업을 눌러 보세요.
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <ChevronLeft className="size-4 text-primary-foreground/50" aria-hidden />
                  <span className="text-sm font-semibold">2026년 7월</span>
                  <ChevronRight className="size-4 text-primary-foreground/50" aria-hidden />
                </div>

                <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[10px] text-primary-foreground/50">
                  {["월", "화", "수", "목", "금", "토", "일"].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                  {[13, 14, 15, 16, 17, 18, 19].map((d) => (
                    <span
                      key={d}
                      className={
                        d === 16
                          ? "mx-auto flex size-6 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-accent-foreground"
                          : "flex size-6 items-center justify-center text-[11px] text-primary-foreground/80"
                      }
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-col gap-2">
                  {slots.map((slot) => (
                    <div
                      key={slot.time}
                      className="flex items-center justify-between rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 px-3 py-2.5"
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold">{slot.time}</span>
                        <span className="text-[11px] text-primary-foreground/70">
                          {slot.name} · {slot.teacher}
                        </span>
                      </div>
                      <span className="rounded-pill bg-accent/[15%] px-2 py-1 text-[10px] font-medium text-accent">
                        {slot.spots}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 우측: 예약 플로우 설명 */}
        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <Reveal>
            <Eyebrow>Schedule Flow</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="schedule-heading"
              className="text-3xl font-semibold leading-[1.4] text-foreground sm:text-4xl sm:leading-[1.4]"
            >
              예약부터 수업까지,
              <br />
              쉽고 편안하게
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted-foreground">
              수업을 고르고, 바꾸고, 내 예약을 확인하는 흐름이 한눈에 들어오도록 구성했습니다.
              <br />
              실제 예약은 네이버 예약과 카카오톡 채널로 진행됩니다.
            </p>
          </Reveal>

          <div className="mt-2 flex flex-col gap-3">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={0.15 + i * 0.06}>
                <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-5">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/[8%] text-accent">
                    <step.icon className="size-5" aria-hidden />
                  </span>
                  <div className="flex flex-1 flex-col">
                    <span className="text-xs font-medium text-accent">
                      {step.n}
                    </span>
                    <span className="text-lg font-semibold text-foreground">
                      {step.title}
                    </span>
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {step.desc}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35}>
            <div className="mt-2 flex flex-wrap gap-3">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <CalendarCheck className="size-4" aria-hidden />
                스케줄 확인하기
              </a>
              <a
                href={siteConfig.kakaoChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-pill border border-primary/25 px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/[5%]"
              >
                <MessageCircle className="size-4" aria-hidden />
                내 예약 보기
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
