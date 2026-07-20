import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FigureProps {
  src?: string;
  alt: string;
  caption?: string;
  className?: string;
  /** 예: "aspect-[4/5]", "aspect-video" */
  aspect?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * 이미지 슬롯. src가 있으면 next/image로 최적화 렌더링,
 * 없으면 교체용 플레이스홀더를 보여준다(빌드가 깨지지 않음).
 */
export function Figure({
  src,
  alt,
  caption,
  className,
  aspect = "aspect-[4/5]",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: FigureProps) {
  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-lg border border-border bg-muted",
        aspect,
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-muted to-secondary/60 text-muted-foreground">
          <ImageIcon className="size-8 opacity-50" aria-hidden />
          <span className="px-4 text-center text-sm">{caption ?? alt}</span>
        </div>
      )}
      {src && caption && (
        <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/60 to-transparent p-4 text-sm font-medium text-primary-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
