import type { SiteConfig } from "@/types";

/**
 * ▼ 신규 고객에게 이 템플릿을 적용할 때는 이 파일의 값만 교체하면 됩니다 ▼
 * 프로그램/후기/FAQ 등 콘텐츠는 `src/content/` 폴더에서 관리합니다.
 */
export const siteConfig: SiteConfig = {
  name: "온정필라테스",
  nameEn: "Onjeong Pilates",
  tagline: "따뜻한 케어와 전문성이 함께하는 프리미엄 필라테스",
  description:
    "온정필라테스는 1:1 맞춤 지도와 따뜻한 케어로 몸의 균형을 되찾도록 돕는 프리미엄 필라테스 스튜디오입니다. 방문 상담으로 나에게 맞는 프로그램을 확인해 보세요.",
  url: "https://onjeong-pilates.vercel.app",

  phone: "010-7543-4323",
  phoneHref: "tel:01075434323",
  mainPhone: "0507-1498-4323",
  mainPhoneHref: "tel:050714984323",

  kakaoChannel: "온정필라테스(덕은)",
  kakaoChannelUrl: "https://pf.kakao.com/_sFrzn",

  bookingUrl:
    "https://map.naver.com/p/search/%EC%98%A8%EC%A0%95%ED%95%84%EB%9D%BC%ED%85%8C%EC%8A%A4/place/1704681136?c=15.00,0,0,0,dh&placePath=%2Fticket%3Fbk_query%3D%EC%98%A8%EC%A0%95%ED%95%84%EB%9D%BC%ED%85%8C%EC%8A%A4%26entry%3Dbmp%26fromPanelNum%3D2%26locale%3Dko%26searchText%3D%EC%98%A8%EC%A0%95%ED%95%84%EB%9D%BC%ED%85%8C%EC%8A%A4%26svcName%3Dmap_pcv5",
  reviewsUrl:
    "https://map.naver.com/p/search/%EC%98%A8%EC%A0%95%ED%95%84%EB%9D%BC%ED%85%8C%EC%8A%A4/place/1704681136?c=15.00,0,0,0,dh&placePath=%2Freview%3Fbk_query%3D%EC%98%A8%EC%A0%95%ED%95%84%EB%9D%BC%ED%85%8C%EC%8A%A4%26entry%3Dbmp%26fromPanelNum%3D2%26locale%3Dko%26searchText%3D%EC%98%A8%EC%A0%95%ED%95%84%EB%9D%BC%ED%85%8C%EC%8A%A4%26svcName%3Dmap_pcv5",

  address: "경기 고양시 덕양구 대덕산로 70 DMC디에트르한강 상가 2층 106호",
  hours: "월~토 08:00–22:00 · 일요일 정기휴무",

  ogImage: "/images/og.jpg",
  heroImage: "/images/hero-bg.png",

  seoTitleSuffix: "프리미엄 필라테스 스튜디오",
  seoKeywords: ["필라테스", "1:1 필라테스", "재활 필라테스", "체형교정", "프리미엄 필라테스"],
  themeColor: "#FBF9F5",

  bgmSrc: "/audio/bgm.mp3",
};
