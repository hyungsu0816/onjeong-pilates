"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/** 이미지 클릭 시 확대 보기 — ESC로 닫기, ←/→로 이전·다음 이동 */
export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;
  const total = images.length;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(((index as number) + 1) % total);
      if (e.key === "ArrowLeft") onNavigate(((index as number) - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, index, total, onClose, onNavigate]);

  if (!open) return null;
  const current = images[index as number];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${current.caption ?? current.alt} 확대 이미지`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/[92%] p-4 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="닫기"
        onClick={onClose}
        className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground sm:right-6 sm:top-6"
      >
        <X className="size-6" aria-hidden />
      </button>

      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="이전 이미지"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(((index as number) - 1 + total) % total);
            }}
            className="absolute left-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground sm:left-6"
          >
            <ChevronLeft className="size-7" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="다음 이미지"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(((index as number) + 1) % total);
            }}
            className="absolute right-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground sm:right-6"
          >
            <ChevronRight className="size-7" aria-hidden />
          </button>
        </>
      )}

      <div
        className="relative aspect-[4/3] max-h-[80vh] w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={current.src}
          alt={current.alt}
          fill
          sizes="90vw"
          className="object-contain"
        />
      </div>

      {current.caption && (
        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-primary-foreground/80">
          {current.caption}
          {total > 1 && ` · ${(index as number) + 1}/${total}`}
        </p>
      )}
    </div>
  );
}
