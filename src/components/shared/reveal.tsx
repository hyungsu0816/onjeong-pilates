"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** 감싸는 태그 (기본 div) */
  as?: "div" | "li" | "article" | "section";
}

/**
 * 스크롤 진입 시 한 번만 부드럽게 나타나는 래퍼.
 *
 * 내용이 보이는 것이 애니메이션보다 우선이므로 기본 상태를 '보임'으로 둔다.
 * 화면 밖에 있고 관찰을 걸 수 있을 때만 잠시 숨겼다가 등장시키며,
 * 관찰이 동작하지 않는 환경(구형 인앱 브라우저 등)에서는 그냥 보인 채로 남는다.
 * 서버 HTML도 보이는 상태로 내려가므로 JS가 실패해도 글이 사라지지 않는다.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    // 이미 화면 안이면 숨기지 않는다 — 첫 화면이 깜빡이지 않도록.
    if (reduce || el.getBoundingClientRect().top < window.innerHeight) return;

    setArmed(true);

    const reveal = () => setShown(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          reveal();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" }
    );
    io.observe(el);

    // 관찰이 끝내 동작하지 않아도 내용이 묻히지 않게 하는 안전장치
    const failSafe = window.setTimeout(reveal, 2500);

    return () => {
      io.disconnect();
      window.clearTimeout(failSafe);
    };
  }, []);

  const hidden = armed && !shown;

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none",
        hidden ? "translate-y-5 opacity-0" : "translate-y-0 opacity-100",
        className
      )}
      style={hidden ? undefined : { transitionDelay: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
