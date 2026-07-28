import Link from "next/link";
import { MapPin, Clock, MessageCircle } from "lucide-react";
import { Section } from "@/components/shared/section";
import { siteConfig } from "@/config/site.config";
import { nav } from "@/content/nav";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <Section as="footer" muted className="py-16 md:py-20" aria-label="사이트 정보">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <span className="font-serif text-2xl font-semibold text-foreground">
            {siteConfig.name}
          </span>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            {siteConfig.tagline}
          </p>
        </div>

        <nav aria-label="바로가기">
          <h3 className="mb-4 font-sans text-sm font-semibold text-foreground">
            바로가기
          </h3>
          <ul className="flex flex-col gap-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 font-sans text-sm font-semibold text-foreground">
            방문 안내
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span>{siteConfig.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <a
                href={siteConfig.kakaoChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
              >
                카카오톡 채널 {siteConfig.kakaoChannel}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span>{siteConfig.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
        © {year} {siteConfig.name}. All rights reserved.
      </div>

      {/* 모바일 하단 고정 바에 가려지지 않도록 확보하는 여백 */}
      <div aria-hidden className="h-20 sm:hidden" />
    </Section>
  );
}
