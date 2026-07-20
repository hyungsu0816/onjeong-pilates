# FIT Homepage Template v1.0

필라테스·요가·헬스 등 피트니스 업종을 위한 **재사용 가능한 원페이지 홈페이지 템플릿**입니다.
지금 이 저장소에는 첫 적용 사례인 **온정필라테스(Onjeong Pilates)**의 실제 콘텐츠가 채워져 있습니다.
신규 고객에게 적용할 때는 코드를 고칠 필요 없이 **설정 파일 몇 개만 교체**하면 됩니다. (아래 [신규 고객 적용 가이드](#신규-고객-적용-가이드) 참고)

**방문 상담 예약**을 핵심 전환 목표(Primary CTA)로 두고, 예약은 네이버 예약, 상담은 카카오톡 채널로 외부 연동하는 구조로 설계되었습니다.

## 기술 스택

- **Next.js 14** (App Router) · **TypeScript**
- **Tailwind CSS** (CSS 변수 기반 디자인 토큰)
- **Framer Motion** (스크롤 리빌 애니메이션)
- **next/font** — 본문 **Pretendard**(로컬 self-host) · 제목 Noto Serif KR
- **lucide-react** 아이콘

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
```

> Node.js 18.18 이상 권장.

## 폴더 구조

```
src/
├── app/                layout · page · globals.css · sitemap · robots · icon
├── config/
│   └── site.config.ts  고객 정보(상호명·연락처·예약/카카오 링크·주소·대표 이미지)
├── content/             섹션별 콘텐츠 데이터 (신규 고객 적용 시 이 폴더를 교체)
│   ├── nav.ts           헤더/푸터 내비게이션
│   ├── brand.ts         Brand 섹션 핵심 가치 3가지
│   ├── instructor.ts    대표원장 소개 · 자격사항
│   ├── programs.ts      프로그램 목록
│   ├── studio.ts        스튜디오 갤러리 · 공간 특징
│   ├── reviews.ts        후기 통계 · 키워드 · 후기 목록
│   └── faq.ts           자주 묻는 질문
├── components/
│   ├── ui/              button, accordion (shadcn 패턴 프리미티브)
│   ├── layout/           site-header, site-footer, quick-actions(플로팅 버튼)
│   ├── shared/           section, reveal, eyebrow, section-heading, figure, cta-button, lightbox
│   └── sections/         hero, schedule-flow, brand, instructor, programs, studio, reviews, faq, final-cta
│                          → 섹션 1개 = 컴포넌트 파일 1개. 서로 의존하지 않는 독립 컴포넌트입니다.
├── lib/                  utils(cn) · motion(variants)
└── types/
    ├── site.ts           SiteConfig 타입
    ├── content.ts        Program/Review/FaqItem 등 콘텐츠 타입
    └── index.ts          위 두 파일의 배럴(barrel) — `@/types`에서 한 번에 import
```

## 신규 고객 적용 가이드

새로운 고객(다른 필라테스·피트니스 스튜디오)에게 이 템플릿을 적용할 때는 아래 순서로 진행하세요.
**컴포넌트 코드는 건드릴 필요가 없습니다.**

1. **`src/config/site.config.ts`** — 상호명, 전화번호, 카카오톡 채널, 예약/후기 링크, 주소, 영업시간, 대표 이미지 경로 교체
2. **`src/content/*.ts`** — 프로그램, 대표원장 소개, 스튜디오 갤러리, 후기, FAQ, 내비게이션 메뉴를 실제 데이터로 교체
3. **`public/images/`** — 사진 파일 교체 (파일명은 `site.config.ts` / `content/*.ts`에서 참조하는 경로와 맞추면 됩니다). 비어있는 `src`는 자동으로 플레이스홀더가 표시됩니다.
4. **`src/app/globals.css`** — 브랜드 컬러(CSS 변수) 교체. 아래 [디자인 토큰](#디자인-토큰) 표 참고
5. **`src/app/layout.tsx`** 상단의 `TITLE_SUFFIX`, `SEO_KEYWORDS`, 하단 `jsonLd`의 `@type`(업종에 맞는 [schema.org](https://schema.org) 타입) — 업종에 맞게 검토
6. 각 섹션 컴포넌트(`src/components/sections/*.tsx`) 안에 직접 쓰인 제목·설명 카피(예: Brand/Programs 섹션 heading, Hero 문구)는 콘텐츠라기보다 **섹션 고유의 마케팅 카피**라 컴포넌트 파일 안에서 직접 수정합니다.

## 콘텐츠 데이터 vs 섹션 카피, 무엇이 다른가요?

- **`content/*.ts`로 분리된 것**: 반복되는 목록 데이터 — 프로그램 카드, 후기, FAQ, 자격사항, 갤러리 이미지처럼 배열(리스트) 형태의 데이터
- **섹션 컴포넌트 안에 남아있는 것**: 그 섹션 하나에만 쓰이는 헤드라인·설명 문장. 목록이 아니라 한 번만 등장하는 카피라 데이터 파일로 분리하는 대신 컴포넌트 안에서 바로 수정하는 편이 더 직관적입니다.

## 이미지

`public/images/`에 사진을 넣고 `site.config.ts` 또는 `content/*.ts`의 `src`/`image` 값을 채우면
`next/image`로 자동 최적화됩니다. 값이 비어 있으면 플레이스홀더가 표시되며 빌드는 정상 동작합니다.

Hero 배경 사진은 원본 해상도 이상으로 확대되지 않도록 폭이 제한되어 있습니다 (`src/components/sections/hero.tsx`).

## 디자인 토큰

색상·라운드 값은 `src/app/globals.css`의 CSS 변수와 `tailwind.config.ts`에서 관리합니다.
(`tailwind.config.ts`의 색상은 `hsl(var(--x) / <alpha-value>)` 형식으로 정의되어 있어 `bg-primary/20`처럼
투명도를 조합해 쓸 수 있습니다. 단, Tailwind 기본 투명도 스케일(5,10,20,25,30...)에 없는 값은
`bg-primary/[8%]`처럼 대괄호 임의값 문법을 사용하세요.)

| 토큰 | 값 | 역할 |
|---|---|---|
| Background | `#FBF9F5` | 웜 아이보리 |
| Primary | `#404B3C` | 딥 세이지그린 (브랜드·CTA) |
| Accent | `#BE8A4E` | 허니 (강조) |
| Radius | `1rem` | 라운드 UI |

## 주요 기능

- Hero: 배경 사진 + 브랜드 타이포, 예약·상담 CTA
- Schedule Flow: 예약 흐름 소개용 모바일 목업 (실제 예약 기능 없음, 네이버 예약/카카오톡으로 외부 연동)
- Studio 갤러리: 클릭 시 라이트박스 확대, ESC·좌우 화살표 키보드 내비게이션
- Reviews: 네이버 플레이스 스타일 평점·키워드·후기 카드 (실 데이터 연동 전 목업 구조)
- Quick Actions: 우측 하단 고정 TOP·전화·카카오톡·예약 버튼 (평소 원형, hover 시 확장)

## 접근성 · SEO

- 시맨틱 마크업, `aria-labelledby`, 본문 바로가기 링크
- 키보드 focus-visible 링, `prefers-reduced-motion` 존중
- metadata · OpenGraph · Twitter Card · JSON-LD · sitemap · robots

## 배포 (Vercel)

1. GitHub에 저장소를 푸시합니다.
2. [vercel.com](https://vercel.com)에서 새 프로젝트로 해당 저장소를 Import합니다.
3. Framework Preset은 Next.js가 자동 인식됩니다. 별도 환경변수 없이 바로 배포됩니다.
4. 배포 후 `site.config.ts`의 `url` 값을 실제 배포 도메인으로 교체하고 다시 배포하세요.

## 버전

**v1.0** — Onjeong Pilates 적용 버전. `site.config.ts` / `content/*.ts` 분리로 재사용 가능한 템플릿 구조 확립.
