import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import type { Feature, SectionIntro } from "@/types";

/** Brand 섹션 제목·설명 */
export const brandIntro: SectionIntro = {
  title: "전문성과 따뜻함, 두 가지를 모두",
  description: [
    "온정필라테스는 정확한 지도와 편안한 케어가 함께할 때 운동이 오래 지속된다고 믿습니다.",
    "그 믿음을 세 가지 방식으로 지켜갑니다.",
  ],
};

/** Brand 섹션 — 핵심 가치 3가지 */
export const brandFeatures: Feature[] = [
  {
    title: "따뜻한 케어",
    description:
      "처음 오신 분도 편안하도록, 몸 상태를 먼저 듣고 속도를 맞춰 함께 시작합니다.",
    icon: HeartHandshake,
  },
  {
    title: "검증된 전문성",
    description:
      "해부학 기반의 정확한 지도로 통증 없이 바른 움직임을 안전하게 익힙니다.",
    icon: ShieldCheck,
  },
  {
    title: "프리미엄 환경",
    description:
      "여유로운 정원제 운영과 관리된 기구로, 온전히 나에게 집중하는 시간을 드립니다.",
    icon: Sparkles,
  },
];
