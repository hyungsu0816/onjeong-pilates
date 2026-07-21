/** 사이트 운영 정보 — 신규 고객 적용 시 `src/config/site.config.ts`의 값만 교체하면 됩니다. */
export interface SiteConfig {
  /** 상호명 (국문) */
  name: string;
  /** 상호명 (영문 워드마크) */
  nameEn: string;
  /** 헤더/OG에 쓰이는 한 줄 태그라인 */
  tagline: string;
  /** meta description, OG description */
  description: string;
  /** 배포 도메인 (https:// 포함, 끝에 슬래시 없이) */
  url: string;
  /** 상담·예약 전화번호 (표시용) */
  phone: string;
  /** 상담·예약 전화번호 (tel: 링크) */
  phoneHref: string;
  /** 대표번호 (표시용, JSON-LD 등 공식 정보에 사용) */
  mainPhone: string;
  /** 대표번호 (tel: 링크) */
  mainPhoneHref: string;
  /** 카카오톡 채널명 */
  kakaoChannel: string;
  /** 카카오톡 채널 URL (pf.kakao.com/...) */
  kakaoChannelUrl: string;
  /** 예약 페이지 URL (네이버 예약 등 외부 연동) */
  bookingUrl: string;
  /** 후기 페이지 URL (네이버 플레이스 리뷰 등 외부 연동) */
  reviewsUrl: string;
  /** 매장 주소 */
  address: string;
  /** 영업시간 */
  hours: string;
  /** 소셜 공유용 OG 이미지 경로 */
  ogImage: string;
  /** Hero 섹션 배경 사진 경로 */
  heroImage: string;

  /** 페이지 타이틀 접미사 (예: "상호명 · {suffix}") */
  seoTitleSuffix: string;
  /** SEO 키워드 목록 */
  seoKeywords: string[];
  /** 브라우저 테마 컬러 (모바일 주소창 색상) — globals.css의 --background와 동일하게 맞추세요 */
  themeColor: string;

  /** 배경음악 파일 경로 (선택). 비워두면 재생 버튼이 표시되지 않습니다. 자동재생은 하지 않고, 방문자가 버튼을 눌러야 재생됩니다. */
  bgmSrc?: string;
}
