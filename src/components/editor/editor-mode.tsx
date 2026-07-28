"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * 페이지 위에서 바로 글자와 사진을 고치는 편집 모드.
 *
 * 방문자에게는 완전히 숨겨져 있고 Ctrl+Alt+E 또는 주소 뒤 ?edit=1 로 열린다.
 * 잠금 해제 여부와 편집 내용은 모두 이 브라우저의 localStorage에만 저장된다.
 * 서버나 원본 파일은 건드리지 않으므로, 다른 방문자에게는 영향이 없다.
 */

const K = {
  text: "onjeong_text_v1",
  style: "onjeong_style_v1",
  imgs: "onjeong_imgs_v1",
  colors: "onjeong_colors_v1",
  pads: "onjeong_pads_v1",
  unlock: "onjeong_edit_unlock",
} as const;

/** 편집 대상으로 삼을 태그 */
const TAG_OK = new Set([
  "H1", "H2", "H3", "H4", "H5", "P", "LI", "SPAN", "A", "FIGCAPTION", "BLOCKQUOTE",
]);
/** 이 태그들만 자식으로 가진 요소를 '글자 덩어리'로 본다 */
const INLINE_OK = new Set(["BR", "SPAN", "B", "STRONG", "EM", "I", "SMALL", "MARK"]);

/** 색상 패널에 노출할 테마 변수 */
const COLOR_VARS: [string, string][] = [
  ["--background", "배경"],
  ["--foreground", "본문 글자"],
  ["--primary", "브랜드 그린 (버튼)"],
  ["--primary-foreground", "그린 위 글자"],
  ["--accent", "포인트 (허니)"],
  ["--muted", "서브 배경"],
  ["--muted-foreground", "보조 글자"],
  ["--sage", "세이지"],
  ["--border", "테두리"],
];

type StyleOverride = {
  fs?: string;
  lh?: string;
  ta?: string;
  co?: string;
};

/* ── 저장소 ── */
function lget<T>(k: string): Record<string, T> {
  try {
    return JSON.parse(localStorage.getItem(k) || "{}");
  } catch {
    return {};
  }
}
function lset(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* 용량 초과 등은 조용히 넘긴다 */
  }
}

/* ── 색 변환: 이 사이트의 CSS 변수는 "40 33% 97%" 형태의 HSL이다 ── */
function hexToHslTriplet(hex: string): string {
  const m = hex.replace("#", "");
  const full = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function hslTripletToHex(triplet: string): string {
  const m = triplet.trim().match(/^([\d.]+)\s+([\d.]+)%\s+([\d.]+)%$/);
  if (!m) return "#000000";
  const h = parseFloat(m[1]) / 360, s = parseFloat(m[2]) / 100, l = parseFloat(m[3]) / 100;
  const hue = (p: number, q: number, t: number) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  let r = l, g = l, b = l;
  if (s !== 0) {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue(p, q, h + 1 / 3); g = hue(p, q, h); b = hue(p, q, h - 1 / 3);
  }
  const to = (x: number) => Math.round(x * 255).toString(16).padStart(2, "0");
  return `#${to(r)}${to(g)}${to(b)}`;
}

function rgbToHex(c: string): string {
  const m = c.match(/\d+/g);
  if (!m) return "#000000";
  return "#" + m.slice(0, 3).map((x) => (+x).toString(16).padStart(2, "0")).join("");
}

/* ── 편집 대상 수집 ── */
function isTextLeaf(el: Element): boolean {
  if (!TAG_OK.has(el.tagName)) return false;
  if (!el.textContent?.trim()) return false;
  for (const c of Array.from(el.children)) {
    if (!INLINE_OK.has(c.tagName)) return false;
  }
  return true;
}

function collectTextEls(): HTMLElement[] {
  const out: HTMLElement[] = [];
  const roots = document.querySelectorAll("header, main, footer");
  roots.forEach((root) => {
    root.querySelectorAll<HTMLElement>("*").forEach((el) => {
      if (el.closest("[data-editor]")) return;
      if (!isTextLeaf(el)) return;
      if (out.some((prev) => prev.contains(el))) return; // 바깥 덩어리가 이미 잡혔으면 건너뛴다
      out.push(el);
    });
  });
  const counts: Record<string, number> = {};
  out.forEach((el) => {
    const scope = el.closest("[id]")?.id || "root";
    const key = `${scope}__${el.tagName.toLowerCase()}`;
    counts[key] = (counts[key] || 0) + 1;
    el.setAttribute("data-tid", `${key}_${counts[key]}`);
  });
  return out;
}

function collectImages(): HTMLImageElement[] {
  const imgs = Array.from(
    document.querySelectorAll<HTMLImageElement>("header img, main img, footer img")
  ).filter((img) => !img.closest("[data-editor]"));
  const counts: Record<string, number> = {};
  imgs.forEach((img) => {
    const scope = img.closest("[id]")?.id || "root";
    counts[scope] = (counts[scope] || 0) + 1;
    img.setAttribute("data-slot", `${scope}_${counts[scope]}`);
  });
  return imgs;
}

export function EditorMode() {
  const [unlocked, setUnlocked] = useState(false);
  const [editing, setEditing] = useState(true);
  const [panel, setPanel] = useState<null | "colors" | "layout">(null);
  const [toast, setToast] = useState("");
  const [ctl, setCtl] = useState<{ top: number; left: number; size: number; color: string } | null>(null);

  const textEls = useRef<HTMLElement[]>([]);
  const imgEls = useRef<HTMLImageElement[]>([]);
  const active = useRef<HTMLElement | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const targetImg = useRef<HTMLImageElement | null>(null);
  const toastTimer = useRef<number>();

  const [colors, setColors] = useState<Record<string, string>>({});
  const [pads, setPads] = useState<{ sel: string; label: string; value: number }[]>([]);

  const say = useCallback((m: string) => {
    setToast(m);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 1800);
  }, []);

  /* ── 초기화: 잠금 상태 확인 + 저장된 내용 반영 ── */
  useEffect(() => {
    const qs = new URLSearchParams(location.search);
    if (qs.get("edit") === "1") lset(K.unlock, "1");
    if (qs.get("edit") === "0") localStorage.removeItem(K.unlock);
    if (qs.has("edit")) {
      qs.delete("edit");
      const s = qs.toString();
      history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash);
    }
    let open = false;
    try {
      open = JSON.parse(localStorage.getItem(K.unlock) || '""') === "1";
    } catch {
      open = false;
    }

    textEls.current = collectTextEls();
    imgEls.current = collectImages();

    // 저장된 글 · 스타일 · 사진 반영 (잠금 여부와 무관하게 항상 적용)
    const savedText = lget<string>(K.text);
    textEls.current.forEach((el) => {
      const v = savedText[el.dataset.tid!];
      if (v != null) el.innerHTML = v;
    });
    const savedStyle = lget<StyleOverride>(K.style);
    textEls.current.forEach((el) => {
      const s = savedStyle[el.dataset.tid!];
      if (!s) return;
      if (s.fs) el.style.fontSize = s.fs;
      if (s.lh) el.style.lineHeight = s.lh;
      if (s.ta) el.style.textAlign = s.ta;
      if (s.co) el.style.color = s.co;
    });
    const savedImgs = lget<string>(K.imgs);
    imgEls.current.forEach((img) => {
      const v = savedImgs[img.dataset.slot!];
      if (v) {
        img.srcset = "";
        img.src = v;
      }
    });

    // 저장된 테마 색 반영
    const savedColors = lget<string>(K.colors);
    const root = document.documentElement;
    Object.entries(savedColors).forEach(([k, v]) => root.style.setProperty(k, v));
    const next: Record<string, string> = {};
    COLOR_VARS.forEach(([name]) => {
      next[name] = (savedColors[name] || getComputedStyle(root).getPropertyValue(name)).trim();
    });
    setColors(next);

    // 섹션 여백
    const savedPads = lget<number>(K.pads);
    const rows: { sel: string; label: string; value: number }[] = [];
    document.querySelectorAll<HTMLElement>("main > section").forEach((sec, i) => {
      const sel = sec.id ? `#${sec.id}` : `main>section:nth-of-type(${i + 1})`;
      const label =
        sec.querySelector("h1,h2")?.textContent?.trim().slice(0, 14) || sec.id || `섹션 ${i + 1}`;
      const saved = savedPads[sel];
      if (saved != null) {
        sec.style.paddingTop = `${saved}px`;
        sec.style.paddingBottom = `${saved}px`;
      }
      rows.push({
        sel,
        label,
        value: saved ?? Math.round(parseFloat(getComputedStyle(sec).paddingTop)),
      });
    });
    setPads(rows);

    setUnlocked(open);
    setEditing(open);
  }, []);

  /* ── 편집 켜고 끄기 ── */
  useEffect(() => {
    document.body.classList.toggle("editor-unlocked", unlocked);
    const on = unlocked && editing;
    document.body.classList.toggle("editing", on);
    textEls.current.forEach((el) => {
      if (on) el.setAttribute("contenteditable", "true");
      else el.removeAttribute("contenteditable");
    });
    if (!on) {
      setPanel(null);
      setCtl(null);
      active.current = null;
    }
  }, [unlocked, editing]);

  /* ── Ctrl+Alt+E ── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.ctrlKey || !e.altKey) return;
      if (e.key !== "e" && e.key !== "E") return;
      e.preventDefault();
      setUnlocked((was) => {
        if (was) {
          try { localStorage.removeItem(K.unlock); } catch { /* noop */ }
          return false;
        }
        lset(K.unlock, "1");
        setEditing(true);
        say("편집 모드가 열렸습니다");
        return true;
      });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [say]);

  /* ── 글자 편집: 입력 저장 · 선택 시 도구막대 ── */
  useEffect(() => {
    if (!unlocked || !editing) return;

    const saveText = (el: HTMLElement) => {
      const map = lget<string>(K.text);
      map[el.dataset.tid!] = el.innerHTML;
      lset(K.text, map);
    };
    const place = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      const top = r.top - 44 < 8 ? r.bottom + 8 : r.top - 44;
      setCtl({
        top,
        left: Math.max(8, Math.min(r.left, window.innerWidth - 330)),
        size: Math.round(parseFloat(getComputedStyle(el).fontSize)),
        color: rgbToHex(getComputedStyle(el).color),
      });
    };

    const onInput = (e: Event) => {
      const el = (e.target as HTMLElement)?.closest?.<HTMLElement>("[data-tid]");
      if (el) saveText(el);
    };
    const onFocusIn = (e: FocusEvent) => {
      const el = (e.target as HTMLElement)?.closest?.<HTMLElement>("[data-tid]");
      if (el) {
        active.current = el;
        place(el);
      }
    };
    const onDown = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-editor]") || t.closest("[data-tid]")) return;
      setCtl(null);
      active.current = null;
    };
    // 편집 중에는 링크를 눌러도 이동하지 않게 막는다
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.("a");
      if (a && !a.closest("[data-editor]")) e.preventDefault();
    };
    const reposition = () => {
      if (active.current) place(active.current);
    };

    document.addEventListener("input", onInput);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("click", onClick, true);
    window.addEventListener("scroll", reposition, { passive: true });
    window.addEventListener("resize", reposition);
    return () => {
      document.removeEventListener("input", onInput);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", reposition);
      window.removeEventListener("resize", reposition);
    };
  }, [unlocked, editing]);

  /* ── 사진 교체: 클릭 · 드래그앤드롭 ── */
  useEffect(() => {
    if (!unlocked || !editing) return;

    const put = (img: HTMLImageElement, dataUrl: string) => {
      img.srcset = "";
      img.src = dataUrl;
      const map = lget<string>(K.imgs);
      map[img.dataset.slot!] = dataUrl;
      lset(K.imgs, map);
      say("사진이 바뀌었습니다");
    };
    const onClick = (e: MouseEvent) => {
      const img = (e.target as HTMLElement)?.closest?.<HTMLImageElement>("img[data-slot]");
      if (!img) return;
      e.preventDefault();
      targetImg.current = img;
      if (fileRef.current) {
        fileRef.current.value = "";
        fileRef.current.click();
      }
    };
    const onOver = (e: DragEvent) => {
      if ((e.target as HTMLElement)?.closest?.("img[data-slot]")) e.preventDefault();
    };
    const onDrop = (e: DragEvent) => {
      const img = (e.target as HTMLElement)?.closest?.<HTMLImageElement>("img[data-slot]");
      if (!img) return;
      e.preventDefault();
      const f = e.dataTransfer?.files?.[0];
      if (!f || !f.type.startsWith("image")) return;
      const r = new FileReader();
      r.onload = () => put(img, String(r.result));
      r.readAsDataURL(f);
    };

    document.addEventListener("click", onClick);
    document.addEventListener("dragover", onOver);
    document.addEventListener("drop", onDrop);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("dragover", onOver);
      document.removeEventListener("drop", onDrop);
    };
  }, [unlocked, editing, say]);

  /* ── 도구막대 동작 ── */
  const applyStyle = (fn: (el: HTMLElement) => void) => {
    const el = active.current;
    if (!el) return;
    fn(el);
    const map = lget<StyleOverride>(K.style);
    const o: StyleOverride = {};
    if (el.style.fontSize) o.fs = el.style.fontSize;
    if (el.style.lineHeight) o.lh = el.style.lineHeight;
    if (el.style.textAlign) o.ta = el.style.textAlign;
    if (el.style.color) o.co = el.style.color;
    if (Object.keys(o).length) map[el.dataset.tid!] = o;
    else delete map[el.dataset.tid!];
    lset(K.style, map);
    const r = el.getBoundingClientRect();
    setCtl((c) =>
      c
        ? {
            ...c,
            top: r.top - 44 < 8 ? r.bottom + 8 : r.top - 44,
            size: Math.round(parseFloat(getComputedStyle(el).fontSize)),
            color: rgbToHex(getComputedStyle(el).color),
          }
        : c
    );
  };

  const bumpSize = (d: number) =>
    applyStyle((el) => {
      const cur = parseFloat(getComputedStyle(el).fontSize);
      el.style.fontSize = `${Math.min(240, Math.max(8, cur + d))}px`;
    });
  const bumpLine = (d: number) =>
    applyStyle((el) => {
      const cs = getComputedStyle(el);
      const ratio = parseFloat(cs.lineHeight) / parseFloat(cs.fontSize) || 1.5;
      el.style.lineHeight = String(Math.round(Math.min(3, Math.max(0.9, ratio + d)) * 100) / 100);
    });

  /* ── 전체 되돌리기 / 저장 ── */
  const resetAll = () => {
    if (!confirm("글자·사진·색상·여백을 모두 처음 상태로 되돌릴까요?")) return;
    [K.text, K.style, K.imgs, K.colors, K.pads].forEach((k) => {
      try { localStorage.removeItem(k); } catch { /* noop */ }
    });
    location.reload();
  };
  const flush = () => {
    const tmap = lget<string>(K.text);
    textEls.current.forEach((el) => {
      tmap[el.dataset.tid!] = el.innerHTML;
    });
    lset(K.text, tmap);
    say("이 브라우저에 저장되었습니다");
  };
  const lock = () => {
    try { localStorage.removeItem(K.unlock); } catch { /* noop */ }
    setUnlocked(false);
    setEditing(false);
  };

  if (!unlocked) return null;

  return (
    <div data-editor="">
      <input ref={fileRef} type="file" accept="image/*" hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          const img = targetImg.current;
          if (!f || !img) return;
          const r = new FileReader();
          r.onload = () => {
            img.srcset = "";
            img.src = String(r.result);
            const map = lget<string>(K.imgs);
            map[img.dataset.slot!] = String(r.result);
            lset(K.imgs, map);
            say("사진이 바뀌었습니다");
          };
          r.readAsDataURL(f);
        }}
      />

      {/* 하단 도구막대 */}
      <div className="ed-bar">
        <span className="ed-hint">✏️ 글자 클릭해 수정 · 📷 사진 클릭해 교체</span>
        <button onClick={() => setPanel(panel === "colors" ? null : "colors")}>색상</button>
        <button onClick={() => setPanel(panel === "layout" ? null : "layout")}>여백</button>
        <button onClick={() => setEditing((v) => !v)}>{editing ? "미리보기" : "편집"}</button>
        <button onClick={resetAll}>초기화</button>
        <button className="ed-save" onClick={flush}>저장</button>
        <button onClick={lock} title="이 브라우저에서 편집 도구를 숨깁니다">잠금</button>
      </div>

      {/* 글자 도구막대 */}
      {editing && ctl && (
        <div className="ed-ctl" style={{ top: ctl.top, left: ctl.left }}
          onMouseDown={(e) => {
            if ((e.target as HTMLElement).getAttribute("type") !== "color") e.preventDefault();
          }}
        >
          <button onClick={() => bumpSize(-1)}>A−</button>
          <span className="ed-sz">{ctl.size}px</span>
          <button onClick={() => bumpSize(1)}>A+</button>
          <i />
          <button onClick={() => bumpLine(-0.1)} title="줄간격 좁게">↕−</button>
          <button onClick={() => bumpLine(0.1)} title="줄간격 넓게">↕+</button>
          <i />
          <button onClick={() => applyStyle((el) => (el.style.textAlign = "left"))}>좌</button>
          <button onClick={() => applyStyle((el) => (el.style.textAlign = "center"))}>중</button>
          <button onClick={() => applyStyle((el) => (el.style.textAlign = "right"))}>우</button>
          <i />
          <input type="color" value={ctl.color}
            onChange={(e) => {
              const v = e.target.value;
              applyStyle((el) => (el.style.color = v));
            }}
          />
          <button onClick={() =>
            applyStyle((el) => {
              el.style.fontSize = "";
              el.style.lineHeight = "";
              el.style.textAlign = "";
              el.style.color = "";
            })
          }>
            되돌리기
          </button>
        </div>
      )}

      {/* 색상 패널 */}
      {panel === "colors" && (
        <div className="ed-panel">
          <h4>테마 색상</h4>
          <div className="ed-rows">
            {COLOR_VARS.map(([name, label]) => (
              <label key={name} className="ed-row">
                <span>{label}</span>
                <input type="color" value={hslTripletToHex(colors[name] || "")}
                  onChange={(e) => {
                    const triplet = hexToHslTriplet(e.target.value);
                    document.documentElement.style.setProperty(name, triplet);
                    const next = { ...colors, [name]: triplet };
                    setColors(next);
                    const saved = lget<string>(K.colors);
                    saved[name] = triplet;
                    lset(K.colors, saved);
                  }}
                />
              </label>
            ))}
          </div>
          <div className="ed-panel-btns">
            <button onClick={() => {
              try { localStorage.removeItem(K.colors); } catch { /* noop */ }
              location.reload();
            }}>
              색상 초기화
            </button>
            <button onClick={() => setPanel(null)}>닫기</button>
          </div>
        </div>
      )}

      {/* 여백 패널 */}
      {panel === "layout" && (
        <div className="ed-panel">
          <h4>섹션 위아래 여백</h4>
          <div className="ed-rows">
            {pads.map((p) => (
              <div key={p.sel} className="ed-pad">
                <div className="ed-pad-top">
                  <span>{p.label}</span>
                  <b>{p.value}px</b>
                </div>
                <input type="range" min={16} max={220} step={4} value={p.value}
                  onChange={(e) => {
                    const v = +e.target.value;
                    const el = document.querySelector<HTMLElement>(p.sel);
                    if (el) {
                      el.style.paddingTop = `${v}px`;
                      el.style.paddingBottom = `${v}px`;
                    }
                    setPads((rows) => rows.map((r) => (r.sel === p.sel ? { ...r, value: v } : r)));
                    const saved = lget<number>(K.pads);
                    saved[p.sel] = v;
                    lset(K.pads, saved);
                  }}
                />
              </div>
            ))}
          </div>
          <div className="ed-panel-btns">
            <button onClick={() => {
              try { localStorage.removeItem(K.pads); } catch { /* noop */ }
              location.reload();
            }}>
              여백 초기화
            </button>
            <button onClick={() => setPanel(null)}>닫기</button>
          </div>
        </div>
      )}

      {toast && <div className="ed-toast">{toast}</div>}
    </div>
  );
}
