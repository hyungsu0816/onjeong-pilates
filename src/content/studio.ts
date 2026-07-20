import { Users, Clock, MapPin } from "lucide-react";
import type { Feature, StudioGalleryItem } from "@/types";

/** 스튜디오 분위기 — 이미지 슬롯. src가 비어있으면 자동으로 플레이스홀더가 표시됩니다 */
export const studioGallery: StudioGalleryItem[] = [
  { id: "reformer", caption: "리포머 룸", src: "/images/reformer.png" },
  { id: "lounge", caption: "라운지", src: "/images/lounge.png" },
  { id: "mat", caption: "매트 존", src: "" },
  { id: "shower", caption: "파우더룸", src: "" },
];

export const studioNotes: Feature[] = [
  {
    title: "정원제 운영",
    description: "붐비지 않는 쾌적한 공간에서 온전히 집중합니다.",
    icon: Users,
  },
  {
    title: "여유로운 시간표",
    description: "이른 아침부터 늦은 저녁까지, 일상에 맞춰 예약하세요.",
    icon: Clock,
  },
  {
    title: "편리한 접근성",
    description: "역세권 위치와 파우더룸으로 방문이 편안합니다.",
    icon: MapPin,
  },
];
