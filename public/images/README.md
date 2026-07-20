# 이미지 안내

이 폴더에 실제 스튜디오/원장 사진을 넣고, `src/config/site.config.ts`(대표 이미지)
또는 `src/content/*.ts`(갤러리 등)의 각 항목 `src`/`image` 값을 아래처럼 채우면
자동으로 최적화되어 표시됩니다.

- `og.jpg` (1200×630) — 소셜 공유용 대표 이미지
- `hero-bg.png` — Hero 배경 사진 (`site.config.ts`의 `heroImage`)
- 대표원장 사진 (권장 4:5 세로, `content/instructor.ts`의 `image`)
- 스튜디오 갤러리 이미지 (리포머 룸/라운지/매트 존/파우더룸, `content/studio.ts`의 `studioGallery`)

## 예시

```ts
// src/content/studio.ts
export const studioGallery: StudioGalleryItem[] = [
  { id: "reformer", caption: "리포머 룸", src: "/images/reformer.jpg" },
  // ...
];
```

`src`가 비어 있으면 교체용 플레이스홀더가 표시되며 빌드는 정상 동작합니다.
