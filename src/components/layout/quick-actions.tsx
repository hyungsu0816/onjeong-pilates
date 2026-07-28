"use client";

import { useRef, useState } from "react";
import { Phone, MessageCircle, CalendarCheck, ArrowUp, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const actions = [
  {
    label: "전화 문의",
    shortLabel: "전화",
    href: siteConfig.phoneHref,
    icon: Phone,
    variant: "outline" as const,
  },
  {
    label: "카카오톡 상담",
    shortLabel: "카카오톡",
    href: siteConfig.kakaoChannelUrl,
    icon: MessageCircle,
    variant: "outline" as const,
  },
  {
    label: "방문 상담 예약",
    shortLabel: "예약하기",
    href: siteConfig.bookingUrl,
    icon: CalendarCheck,
    variant: "primary" as const,
  },
];

const externalProps = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

/**
 * 데스크탑: 우측 하단 원형 아이콘, 마우스를 올리면 라벨이 펼쳐진다.
 * 라벨 펼침은 hover가 실제로 동작하는 기기에서만 적용한다.
 * 터치 기기는 탭한 뒤에도 :hover가 남아 버튼이 펼쳐진 채 고정되기 때문이다.
 */
const BUTTON_BASE =
  "group flex h-12 w-12 shrink-0 items-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-3.5 shadow-[0_8px_24px_rgba(43,39,35,0.12)] transition-[width] duration-300 ease-out [@media(hover:hover)]:hover:w-44";
const LABEL_CLASS =
  "text-sm font-medium opacity-0 transition-opacity duration-200 [@media(hover:hover)]:group-hover:opacity-100";

const OUTLINE_CLASS = "border border-border bg-card text-foreground hover:border-accent/40";

/** 모바일 하단 바 위에 뜨는 보조 버튼 (음악 / 맨 위로) */
const MINI_BUTTON_CLASS =
  "flex size-10 items-center justify-center rounded-full border border-border bg-card/95 text-accent shadow-[0_4px_16px_rgba(43,39,35,0.12)] backdrop-blur-sm";

export function QuickActions() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleBgm = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setIsPlaying((v) => !v);
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* 자동재생 없음 — 방문자가 버튼을 눌러야 재생됩니다 */}
      {siteConfig.bgmSrc && (
        <audio ref={audioRef} src={siteConfig.bgmSrc} loop preload="none" />
      )}

      {/* ── 모바일: 하단 고정 바 ── */}
      <div className="fixed inset-x-0 bottom-0 z-40 sm:hidden" aria-label="빠른 문의">
        <div className="flex justify-end gap-2 px-4 pb-2">
          {siteConfig.bgmSrc && (
            <button
              type="button"
              onClick={toggleBgm}
              aria-label={isPlaying ? "배경음악 끄기" : "배경음악 켜기"}
              aria-pressed={isPlaying}
              className={MINI_BUTTON_CLASS}
            >
              {isPlaying ? (
                <Volume2 className="size-4" aria-hidden />
              ) : (
                <VolumeX className="size-4" aria-hidden />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="맨 위로 이동"
            className={MINI_BUTTON_CLASS}
          >
            <ArrowUp className="size-4" aria-hidden />
          </button>
        </div>

        <nav
          aria-label="빠른 문의"
          className="flex border-t border-border bg-card/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
        >
          {actions.map((action) => (
            <a
              key={action.label}
              href={action.href}
              {...externalProps(action.href)}
              className={
                action.variant === "primary"
                  ? "flex flex-1 flex-col items-center justify-center gap-1 bg-primary py-3 text-primary-foreground"
                  : "flex flex-1 flex-col items-center justify-center gap-1 py-3 text-foreground"
              }
            >
              <action.icon
                className={
                  action.variant === "primary" ? "size-5" : "size-5 text-accent"
                }
                aria-hidden
              />
              <span className="text-[11px] font-medium">{action.shortLabel}</span>
            </a>
          ))}
        </nav>
      </div>

      {/* ── 태블릿 이상: 우측 하단 플로팅 ── */}
      <div
        className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-2.5 sm:flex"
        aria-label="빠른 문의"
      >
        {siteConfig.bgmSrc && (
          <button
            type="button"
            onClick={toggleBgm}
            aria-label={isPlaying ? "배경음악 끄기" : "배경음악 켜기"}
            aria-pressed={isPlaying}
            className={`${BUTTON_BASE} ${OUTLINE_CLASS}`}
          >
            {isPlaying ? (
              <Volume2 className="size-5 shrink-0 text-accent" aria-hidden />
            ) : (
              <VolumeX className="size-5 shrink-0 text-accent" aria-hidden />
            )}
            <span className={LABEL_CLASS}>{isPlaying ? "음악 끄기" : "음악 켜기"}</span>
          </button>
        )}

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="맨 위로 이동"
          className={`${BUTTON_BASE} ${OUTLINE_CLASS}`}
        >
          <ArrowUp className="size-5 shrink-0 text-accent" aria-hidden />
          <span className={LABEL_CLASS}>TOP</span>
        </button>

        {actions.map((action) => (
          <a
            key={action.label}
            href={action.href}
            {...externalProps(action.href)}
            aria-label={action.label}
            className={
              action.variant === "primary"
                ? `${BUTTON_BASE} bg-primary text-primary-foreground hover:bg-primary-hover`
                : `${BUTTON_BASE} ${OUTLINE_CLASS}`
            }
          >
            <action.icon
              className={
                action.variant === "primary"
                  ? "size-5 shrink-0"
                  : "size-5 shrink-0 text-accent"
              }
              aria-hidden
            />
            <span className={LABEL_CLASS}>{action.label}</span>
          </a>
        ))}
      </div>
    </>
  );
}
