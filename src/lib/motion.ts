import type { Variants } from "framer-motion";

/** 부드러운 이징 — 브랜드의 "차분한 프리미엄" 무드 */
export const easeSoft = [0.22, 1, 0.36, 1] as const;

/** 스크롤 진입 시 아래에서 부드럽게 나타남 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeSoft },
  },
};

/** 자식 요소를 순차적으로 노출 */
export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: easeSoft } },
};
