import { Award, GraduationCap, Sparkles } from "lucide-react";
import type { Instructor } from "@/types";

/** 대표원장 소개 */
export const instructor: Instructor = {
  name: "김미서",
  role: "대표원장",
  image: "/images/instructor.png",
  intro:
    "온정(溫情) — 온(따뜻할/쌓을), 정(뜻/사랑). 몸의 건강함과 마음의 따뜻함을 채울 수 있는 여기는 '온정 필라테스'입니다.",
  bio: [
    "건강한 신체에 건강한 정신이 깃든다는 말처럼 건강한 몸과 마음의 연결을 지향하고, 따뜻한 온기를 채울 수 있는 공간에서 소중한 당신을 기다립니다.",
    "체형 및 체성분 검사를 통한 내 몸의 상태를 점검하고, 체계적인 상담을 통해 운동 목적을 명확히 정한 후 건강한 몸과 마음을 만들어 드리겠습니다.",
  ],
  highlights: [
    "따뜻한 감성의 필라테스 스튜디오",
    "대표 원장 직강 1:1 및 2:1 프라이빗 필라테스",
    "국제 인증 필라테스 자격으로 개별 맞춤 수업 제공",
  ],
  credentialGroups: [
    {
      category: "자격증",
      icon: Award,
      items: [
        "국제 KEPA 필라테스 협회 인증 (Mat / Equipment / Small Equipment)",
        "아동체육 지도사",
        "보건복지부·교육과학기술부 교원자격증",
        "응급처치·CPR 수료증",
      ],
    },
    {
      category: "교육과정",
      icon: GraduationCap,
      items: [
        "재활 트레이닝 전문가 과정 (Theory·Shoulder·Scapula·Neck·Trunk·Hip·Knee·Ankle)",
        "임산부 필라테스 지도과정 (The Prenatal Pilates Teaching · Lipamaster Instructor Course)",
        "근막 움직임(Myofascial Movement) 교육 코스",
        "자세분석 및 체형별 교정운동 워크숍",
      ],
    },
    {
      category: "전문분야",
      icon: Sparkles,
      items: [
        "1:1 · 2:1 프라이빗 필라테스",
        "체형 및 체성분 분석 기반 맞춤 지도",
        "재활·통증 케어 (거북목 · 라운드숄더 · 허리·골반 불균형)",
        "임산부 필라테스 (산전 · 산후)",
      ],
    },
  ],
};
