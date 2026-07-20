import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

/** Hero 섹션 제목·부제 문구 */
export interface HeroContent {
  /** 제목 1행 (기본 색상) */
  heading: string;
  /** 제목 2행 (accent 색상 강조) */
  headingAccent: string;
  /** 본문 문단 — 배열의 각 항목이 한 줄(<br/>)로 렌더링됩니다 */
  subtext: string[];
}

/** SectionHeading에 들어가는 제목·설명 — 여러 줄이 필요한 섹션에서 재사용 */
export interface SectionIntro {
  title: string;
  /** 배열의 각 항목이 한 줄(<br/>)로 렌더링됩니다 */
  description: string[];
}

/** 아이콘 + 제목 + 설명 조합의 범용 카드 (Brand 가치, Studio 특징 등) */
export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Program {
  id: string;
  title: string;
  summary: string;
  duration: string;
  format: string;
  points: string[];
  icon: LucideIcon;
}

export interface CredentialGroup {
  category: string;
  icon: LucideIcon;
  items: string[];
}

export interface Instructor {
  name: string;
  role: string;
  image: string;
  intro: string;
  bio: string[];
  highlights: string[];
  credentialGroups: CredentialGroup[];
}

export interface StudioGalleryItem {
  id: string;
  caption: string;
  /** 비어있으면 Figure가 자동으로 플레이스홀더를 표시합니다 */
  src: string;
}

export interface Review {
  id: string;
  title: string;
  quote: string;
  author: string;
  reviewNumber: number;
  date: string;
  tags: string[];
  rating: number;
}

export interface ReviewKeyword {
  label: string;
  count: number;
  icon: LucideIcon;
}

export interface ReviewStats {
  rating: number;
  totalCount: number;
  source: string;
  updatedAt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
