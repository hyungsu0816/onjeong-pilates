import { cn } from "@/lib/utils";

/** 섹션 상단의 작은 라벨 — 정렬선(centerline) 모티프를 담은 구조 장치 */
export function Eyebrow({
  children,
  className,
  withLine = true,
}: {
  children: React.ReactNode;
  className?: string;
  withLine?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-eyebrow text-accent",
        className
      )}
    >
      {withLine && <span aria-hidden className="h-px w-6 bg-accent" />}
      {children}
    </span>
  );
}
