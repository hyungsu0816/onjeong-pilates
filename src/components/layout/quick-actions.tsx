"use client";

import { useRef, useState } from "react";
import { Phone, MessageCircle, CalendarCheck, ArrowUp, Volume2, VolumeX } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const actions = [
  {
    label: "전화 문의",
    href: siteConfig.phoneHref,
    icon: Phone,
    variant: "outline" as const,
  },
  {
    label: "카카오톡 상담",
    href: siteConfig.kakaoChannelUrl,
    icon: MessageCircle,
    variant: "outline" as const,
  },
  {
    label: "방문 상담 예약",
    href: siteConfig.bookingUrl,
    icon: CalendarCheck,
    variant: "primary" as const,
  },
];

/** 평소엔 원형 아이콘만, hover 시 라벨이 드러나며 옆으로 늘어남 */
const BUTTON_BASE =
  "group flex h-12 w-12 shrink-0 items-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-3.5 shadow-[0_8px_24px_rgba(43,39,35,0.12)] transition-[width] duration-300 ease-out hover:w-44";
const LABEL_CLASS =
  "text-sm font-medium opacity-0 transition-opacity duration-200 group-hover:opacity-100";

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

  return (
    <div
      className="fixed bottom-6 right-4 z-40 flex flex-col items-end gap-2.5 sm:right-6"
      aria-label="빠른 문의"
    >
      {siteConfig.bgmSrc && (
        <>
          {/* 자동재생 없음 — 방문자가 버튼을 눌러야 재생됩니다 */}
          <audio ref={audioRef} src={siteConfig.bgmSrc} loop preload="none" />
          <button
            type="button"
            onClick={toggleBgm}
            aria-label={isPlaying ? "배경음악 끄기" : "배경음악 켜기"}
            aria-pressed={isPlaying}
            className={`${BUTTON_BASE} border border-border bg-card text-foreground hover:border-accent/40`}
          >
            {isPlaying ? (
              <Volume2 className="size-5 shrink-0 text-accent" aria-hidden />
            ) : (
              <VolumeX className="size-5 shrink-0 text-accent" aria-hidden />
            )}
            <span className={LABEL_CLASS}>{isPlaying ? "음악 끄기" : "음악 켜기"}</span>
          </button>
        </>
      )}

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="맨 위로 이동"
        className={`${BUTTON_BASE} border border-border bg-card text-foreground hover:border-accent/40`}
      >
        <ArrowUp className="size-5 shrink-0 text-accent" aria-hidden />
        <span className={LABEL_CLASS}>TOP</span>
      </button>

      {actions.map((action) => (
        <a
          key={action.label}
          href={action.href}
          {...(action.href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          aria-label={action.label}
          className={
            action.variant === "primary"
              ? `${BUTTON_BASE} bg-primary text-primary-foreground hover:bg-primary-hover`
              : `${BUTTON_BASE} border border-border bg-card text-foreground hover:border-accent/40`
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
  );
}
