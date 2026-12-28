import { useEffect, useRef, useState } from "react";
import { X, MapPin, ImageOff } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  title: string;
  description?: string;
  photos: string[];
  mapLink: string;
  onClose: () => void;
}

// Center-screen gallery: swipe/drag horizontally between small photos,
// dots indicator, close by backdrop tap, X, Escape, or swipe down.
export default function PlaceGallery({ title, description, photos, mapLink, onClose }: Props) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; down: boolean }>({ x: 0, y: 0, left: 0, down: false });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  const goTo = (i: number) => {
    const el = track.current; if (!el) return;
    const slide = el.children[i] as HTMLElement | undefined;
    if (slide) el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2, behavior: "smooth" });
  };
  const onScroll = () => {
    const el = track.current; if (!el || !el.children.length) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0, bestDist = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const s = c as HTMLElement;
      const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - center);
      if (d < bestDist) { bestDist = d; best = i; }
    });
    setIndex(best);
  };

  return (
    <div className="faifa-gallery-backdrop fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog" aria-modal="true" aria-label={title}
      onClick={onClose}
      onPointerDown={e => { drag.current = { x: e.clientX, y: e.clientY, left: track.current?.scrollLeft || 0, down: true }; }}
      onPointerUp={e => { if (drag.current.down && e.clientY - drag.current.y > 90) onClose(); drag.current.down = false; }}>
      <div className="faifa-gallery-card w-full max-w-md overflow-hidden rounded-[1.6rem] border border-amber-200/20 bg-[#0d2420] text-white shadow-2xl"
        onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3 px-5 pb-1 pt-5">
          <div>
            <h3 className="text-xl font-black leading-snug">{title}</h3>
            {description && <p className="mt-1 line-clamp-2 text-sm leading-6 text-white/70">{description}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label={t("إغلاق", "Close")}
            className="shrink-0 rounded-full bg-white/10 p-2 transition hover:bg-white/20 active:scale-95"><X size={19} /></button>
        </div>

        {photos.length > 0 ? (
          <>
            <div ref={track} dir="ltr" onScroll={onScroll}
              className="faifa-no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-[11%] py-4"
              style={{ scrollbarWidth: "none" }}>
              {photos.map((url, i) => (
                <figure key={url} className="w-[78%] shrink-0 snap-center">
                  <img src={url} alt={`${title} ${i + 1}`} loading={i === 0 ? "eager" : "lazy"} draggable={false}
                    className="h-52 w-full select-none rounded-2xl border border-white/15 object-cover shadow-lg sm:h-60" />
                </figure>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2 pb-2" dir="ltr">
              {photos.map((url, i) => (
                <button key={url} type="button" onClick={() => goTo(i)} aria-label={`${i + 1}`}
                  className={`h-2 rounded-full transition-all ${index === i ? "w-6 bg-amber-300" : "w-2 bg-white/35 hover:bg-white/60"}`} />
              ))}
            </div>
            <p className="pb-1 text-center text-xs text-white/55">{t("اسحب يمين ويسار بين الصور", "Swipe between photos")}</p>
          </>
        ) : (
          <div className="mx-5 my-4 flex h-44 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/20 bg-gradient-to-b from-white/[.06] to-transparent text-center">
            <ImageOff className="text-amber-200/70" size={30} />
            <p className="text-base font-bold text-white/85">{t("لا توجد صور متوفرة", "No photos available")}</p>
          </div>
        )}

        <div className="px-5 pb-5 pt-2">
          <a href={mapLink} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-amber-300 px-5 py-3 text-sm font-black text-[#183b32] shadow-lg transition hover:bg-amber-200 active:scale-[.98]">
            <MapPin size={17} />{t("الموقع على الخريطة", "Location on map")}
          </a>
        </div>
      </div>
    </div>
  );
}
