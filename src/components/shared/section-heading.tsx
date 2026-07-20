import { Reveal } from "./reveal";
import { Eyebrow } from "./eyebrow";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  id?: string;
  className?: string;
}

/** eyebrow + 제목 + 설명을 일관된 타이포로 묶는 재사용 헤더 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex max-w-2xl flex-col gap-4",
        align === "center" && "mx-auto items-center text-center",
        className
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className="text-3xl font-semibold leading-[1.4] text-foreground sm:text-4xl sm:leading-[1.4] lg:text-[2.75rem] lg:leading-[1.4]"
      >
        {title}
      </h2>
      {description && (
        <p className="text-lg leading-relaxed text-muted-foreground">{description}</p>
      )}
    </Reveal>
  );
}
