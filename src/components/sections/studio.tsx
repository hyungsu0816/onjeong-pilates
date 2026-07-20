"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Figure } from "@/components/shared/figure";
import { Lightbox } from "@/components/shared/lightbox";
import { studioGallery, studioNotes } from "@/content/studio";
import { siteConfig } from "@/config/site.config";

export function Studio() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const openableGallery = studioGallery.filter((item) => item.src);

  return (
    <Section id="studio" muted aria-labelledby="studio-heading">
      <SectionHeading
        id="studio-heading"
        eyebrow="Studio"
        title="머무는 것만으로 편안해지는 공간"
        description="붐비지 않는 정원제 스튜디오에서, 온전히 나에게 집중하는 시간을 준비했습니다."
      />

      <div className="mt-14 grid items-start gap-6 lg:grid-cols-12">
        {/* 갤러리 */}
        <div className="grid grid-cols-3 gap-4 lg:col-span-7">
          {studioGallery.map((item, i) => {
            const openIdx = openableGallery.findIndex((g) => g.id === item.id);
            const clickable = openIdx >= 0;
            return (
              <Reveal
                key={item.id}
                delay={i * 0.06}
                className={i === 0 ? "col-span-3" : ""}
              >
                {clickable ? (
                  <button
                    type="button"
                    onClick={() => setOpenIndex(openIdx)}
                    aria-label={`${item.caption} 확대 보기`}
                    className="group relative block w-full text-left"
                  >
                    <Figure
                      src={item.src}
                      alt={`${siteConfig.name} ${item.caption}`}
                      caption={item.caption}
                      aspect={i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}
                      sizes="(max-width: 1024px) 50vw, 30vw"
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/20"
                    >
                      <span className="inline-flex size-11 scale-75 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-sm transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                        <Maximize2 className="size-5" aria-hidden />
                      </span>
                    </span>
                  </button>
                ) : (
                  <Figure
                    src={item.src}
                    alt={`${siteConfig.name} ${item.caption}`}
                    caption={item.caption}
                    aspect={i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}
                    sizes="(max-width: 1024px) 50vw, 30vw"
                  />
                )}
              </Reveal>
            );
          })}
        </div>

        {/* 공간 특징 */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {studioNotes.map((note, i) => (
            <Reveal key={note.title} delay={i * 0.08} className="h-full">
              <article className="flex h-full items-start gap-4 rounded-lg border border-border bg-card p-6">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/[12%] text-accent">
                  <note.icon className="size-5" aria-hidden />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-semibold text-foreground">
                    {note.title}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">
                    {note.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        images={openableGallery.map((g) => ({
          src: g.src,
          alt: `${siteConfig.name} ${g.caption}`,
          caption: g.caption,
        }))}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
      />
    </Section>
  );
}
