import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  /** 교차 배경(oat)으로 리듬감 부여 */
  muted?: boolean;
  as?: "section" | "footer";
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

/** 모든 섹션의 수직 리듬과 컨테이너를 통일하는 래퍼 */
export function Section({
  id,
  children,
  className,
  muted = false,
  as: Tag = "section",
  ...aria
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "scroll-mt-24 py-[60px] md:py-28 lg:py-32",
        muted && "bg-muted",
        className
      )}
      {...aria}
    >
      <div className="container">{children}</div>
    </Tag>
  );
}
