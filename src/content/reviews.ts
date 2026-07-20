import { Heart, TrendingUp, UserCheck, Sparkles, ClipboardList } from "lucide-react";
import type { Review, ReviewKeyword, ReviewStats, SectionIntro } from "@/types";

/** Reviews 섹션 제목·설명 */
export const reviewsIntro: SectionIntro = {
  title: "회원님들이 직접 남겨주신 이야기",
  description: ["온정필라테스를 선택한 이유, 회원님들의 실제 경험을 확인해보세요."],
};

/** 후기 통계 — 네이버 플레이스 연동 전 목업 수치 (실제 연동 시 교체) */
export const reviewStats: ReviewStats = {
  rating: 5.0,
  totalCount: 186,
  source: "네이버 플레이스 후기 기반",
  updatedAt: "2026년 7월 기준",
};

/** 후기 키워드 — 네이버 플레이스 "리뷰 키워드" 집계 목업 */
export const reviewKeywords: ReviewKeyword[] = [
  { label: "친절해요", count: 156, icon: Heart },
  { label: "수업이 체계적이에요", count: 132, icon: TrendingUp },
  { label: "자세를 꼼꼼히 봐주세요", count: 121, icon: UserCheck },
  { label: "시설이 깔끔해요", count: 98, icon: Sparkles },
  { label: "상담이 자세해요", count: 87, icon: ClipboardList },
];

/** 후기 — 실제 네이버 플레이스 리뷰 연동 전 목업 데이터 (구조/UI 검증용) */
export const reviews: Review[] = [
  {
    id: "r1",
    title: "원장님 진심이 느껴지는 찐 필라테스",
    quote:
      "남편이랑 둘이서 같이 다니고 있는데, 일단 원장님이 수업에 정말 진심이세요. 일주일 내내 쌓여있던 근육 뭉침이 수업 한 번에 싹 풀릴 정도로 디테일하게 잡아주세요! 단순히 운동만 하는 게 아니라 몸이 정렬되는 느낌이라 너무 만족스러워요. 부부가 함께 건강 관리하기에 이만한 곳이 없답니다 꼼꼼하게 잘 가르쳐주시는 곳 찾으시는 분들께 강추합니다!",
    author: "Surokz",
    reviewNumber: 44,
    date: "2026.07.12",
    tags: ["친절해요", "수업이 체계적이에요", "자세를 꼼꼼히 봐주세요", "상담이 자세해요", "시설이 깔끔해요"],
    rating: 5,
  },
  {
    id: "r2",
    title: "컨디션까지 세세하게 체크해주시는 맞춤 수업",
    quote:
      "다른 곳에서 레슨 받을 때는 1:1 레슨임에도 불구하고 개인의 맞춤레슨이 이루어지지 않아 만족도가 많이 떨어졌었어요ㅠ 온정필라테스 원장님께서는 매일 제 컨디션을 세세하게 체크하시고, 저의 체형에 맞추어 레슨해주셔서 하루하루 더 건강해지고 있습니다~! 원장님 너무 아름다우시고 최고세요!!!! 너무나도 만족하며 다니고 있어요",
    author: "이◯◯",
    reviewNumber: 28,
    date: "2026.07.08",
    tags: ["수업이 체계적이에요", "자세를 꼼꼼히 봐주세요", "맞춤 케어가 철저해요", "선생님 실력이 좋아요", "시설이 깔끔해요"],
    rating: 5,
  },
  {
    id: "r3",
    title: "임산부도 안심하고 다닐 수 있는 곳",
    quote:
      "임신 후에 운동이 필요해서 방문했어요! 강사님이 전반적인 체형과 상태를 잘 체크해주시고 자세를 잘 잡아주셔서 엄청 시원한 느낌이었어요! 강사님 믿고 꾸준히 해보려구요~~",
    author: "김◯◯",
    reviewNumber: 16,
    date: "2026.07.05",
    tags: ["친절해요", "수업이 체계적이에요", "자세를 꼼꼼히 봐주세요"],
    rating: 5,
  },
];
