import { useEffect, useState } from "react";
import { MapPin, MessageCircle, Phone, Quote, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { PlaceInfo } from "@/lib/placeReviews";

interface Props {
  title: string;
  info?: PlaceInfo;
  mapLink: string;
  reviewsLink: string;
  onClose: () => void;
}

export default function PlaceReviews({ title, info, mapLink, reviewsLink, onClose }: Props) {
  const { t } = useLanguage();
  const reviews = info?.reviews ?? [];
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (reviews.length < 2) return;
    const timer = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex(i => (i + 1) % reviews.length);
        setVisible(true);
      }, 450);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [reviews.length]);

  const review = reviews[index];

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="relative w-full max-w-sm rounded-[1.75rem] border border-amber-300/25 bg-card p-5 shadow-[0_25px_70px_rgba(0,0,0,.45)] sm:p-6" onClick={e => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label={t("إغلاق", "Close")} className="absolute end-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition hover:text-foreground">
          <X size={16} />
        </button>
        <h3 className="pe-9 text-lg font-black leading-snug text-foreground">{title}</h3>

        {review ? (
          <div className="mt-4 rounded-2xl bg-primary/[.06] px-4 py-4 text-center">
            <Quote size={18} className="mx-auto text-amber-500" />
            <div className={`transition-all duration-500 ${visible ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0"}`}>
              <p className="mt-2 min-h-[3.5rem] text-sm font-medium leading-7 text-foreground">“{review.text}”</p>
              <p className="mt-1 text-xs font-bold text-muted-foreground">— {review.author}</p>
            </div>
            {reviews.length > 1 && (
              <div className="mt-3 flex items-center justify-center gap-1.5" aria-hidden="true">
                {reviews.map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "w-5 bg-amber-400" : "w-1.5 bg-muted-foreground/35"}`} />
                ))}
              </div>
            )}
            <p className="mt-3 text-[11px] text-muted-foreground/80">{t("آراء الزوار من Google Maps", "Visitor reviews from Google Maps")}</p>
          </div>
        ) : (
          <a href={reviewsLink} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-primary/[.06] px-4 py-4 text-sm font-bold text-primary transition hover:bg-primary/10">
            <MessageCircle size={17} />{t("آراء الزوار", "Visitor reviews")}
          </a>
        )}

        <div className="mt-4 flex items-stretch gap-2">
          {info?.phone && (
            <a href={`tel:+966${info.phone.replace(/^0/, "")}`} dir="ltr" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border px-3 py-2.5 text-sm font-bold tabular-nums text-foreground transition hover:border-primary hover:text-primary">
              <Phone size={15} className="text-primary" />{info.phone}
            </a>
          )}
          <a href={mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-l from-amber-200 to-[#e8edcf] px-3 py-2.5 text-sm font-black text-[#183b32] shadow transition hover:brightness-105 active:scale-95">
            <MapPin size={15} />{t("الموقع على الخريطة", "View on map")}
          </a>
        </div>
      </div>
    </div>
  );
}
