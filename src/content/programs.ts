import { UserRound, Users, Leaf, Waves } from "lucide-react";
import type { Program } from "@/types";

/** 프로그램 */
export const programs: Program[] = [
  {
    id: "private",
    title: "1:1 프라이빗",
    summary: "나의 몸 상태에 완전히 맞춘 개인 맞춤 지도",
    duration: "50분",
    format: "개인 레슨",
    points: ["자세·체형 분석", "통증 완화 중심 설계", "빠른 자세 교정"],
    icon: UserRound,
  },
  {
    id: "duet",
    title: "듀엣",
    summary: "가까운 사람과 함께, 서로에게 동기가 되는 2인 레슨",
    duration: "50분",
    format: "2인 레슨",
    points: ["밀도 높은 케어", "함께하는 꾸준함", "합리적인 비용"],
    icon: Users,
  },
  {
    id: "rehab",
    title: "재활·체형교정",
    summary: "통증과 불균형을 다스리는 재활 중심 프로그램",
    duration: "50분",
    format: "개인 레슨",
    points: ["거북목·라운드숄더", "허리·골반 균형", "단계별 회복 설계"],
    icon: Leaf,
  },
  {
    id: "group",
    title: "소수 그룹",
    summary: "정원제로 운영되는 집중도 높은 기구 그룹 수업",
    duration: "50분",
    format: "최대 4인",
    points: ["코어 강화", "전신 밸런스", "생활 속 활력"],
    icon: Waves,
  },
];
