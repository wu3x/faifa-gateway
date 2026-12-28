import { useEffect, useRef, useState } from "react";
import { Map, LocateFixed } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const MAPLIBRE = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js";
const MAPLIBRE_CSS = "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css";
declare global { interface Window { maplibregl?: any } }
function loadMapLibre(): Promise<any> {
  if (window.maplibregl) return Promise.resolve(window.maplibregl);
  if (!document.querySelector('link[data-faifa-map]')) {
    const link = document.createElement("link"); link.rel = "stylesheet"; link.href = MAPLIBRE_CSS; link.dataset.faifaMap = "yes"; document.head.appendChild(link);
  }
  return new Promise((resolve, reject) => {
    const old = document.querySelector<HTMLScriptElement>('script[data-faifa-map]');
    if (old) { old.addEventListener("load", () => resolve(window.maplibregl), { once: true }); old.addEventListener("error", reject, { once: true }); return; }
    const script = document.createElement("script"); script.src = MAPLIBRE; script.async = true; script.dataset.faifaMap = "yes";
    script.onload = () => window.maplibregl ? resolve(window.maplibregl) : reject(new Error("MapLibre unavailable"));
    script.onerror = () => reject(new Error("MapLibre failed to load")); document.head.appendChild(script);
  });
}

export default function InteractiveMap() {
  const { t } = useLanguage();
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const userMarker = useRef<any>(null);
  useEffect(() => {
    let cancelled = false;
    loadMapLibre().then(lib => {
      if (cancelled || !container.current) return;
      const instance = new lib.Map({ container: container.current, style: { version: 8, sources: { "osm-raster": { type: "raster", tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"], tileSize: 256, attribution: "© OpenStreetMap contributors" } }, layers: [{ id: "osm-raster", type: "raster", source: "osm-raster" }] }, center: [43.113, 17.258], zoom: 12.5, minZoom: 9, maxZoom: 18, attributionControl: true });
      map.current = instance;
      instance.addControl(new lib.NavigationControl({ showCompass: false }), "top-left");
      instance.on("load", () => { if (!cancelled) setReady(true); });
      instance.on("error", (event: any) => { if (event?.error?.message?.includes("style") && !cancelled) setError(true); });
    }).catch(() => { if (!cancelled) setError(true); });
    return () => { cancelled = true; userMarker.current?.remove(); map.current?.remove(); map.current = null; };
  }, []);
  const locate = () => {
    if (!navigator.geolocation || !map.current) {
      setNotice(t("تحديد الموقع غير متاح في هذا المتصفح.", "Location is unavailable in this browser."));
      return;
    }
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (!map.current || !window.maplibregl) return;
      setNotice("");
      userMarker.current?.remove();
      const dot = document.createElement("div");
      dot.setAttribute("role", "img");
      dot.setAttribute("aria-label", t("موقعك الحالي", "Your current location"));
      dot.style.cssText = "width:19px;height:19px;border:4px solid white;border-radius:50%;background:#2563eb;box-shadow:0 0 0 7px #3b82f655,0 2px 10px #0005";
      userMarker.current = new window.maplibregl.Marker({ element: dot, anchor: "center" }).setLngLat([coords.longitude, coords.latitude]).addTo(map.current);
      map.current.flyTo({ center: [coords.longitude, coords.latitude], zoom: 15, essential: true });
    }, () => setNotice(t("تعذر تحديد موقعك، تأكد من السماح للموقع.", "Could not access your location.")), { enableHighAccuracy: true, timeout: 15000 });
  };
  return <section id="interactive-map" className="scroll-mt-24 py-8 md:py-12">
    <div className="mb-6 text-center"><h2 className="flex items-center justify-center gap-2 text-2xl font-bold text-primary md:text-4xl"><Map className="h-7 w-7" />{t("خريطة فيفاء التفاعلية", "Interactive Faifa Map")}</h2>
    <p className="mt-3 text-sm text-muted-foreground">{t("استكشف طرق فيفاء ومعالمها، ولموقع أي مكان بدقة افتح رابط «الموقع» في بطاقته.", "Explore Faifa's roads and landmarks; for any place's exact location, open the Location link on its card.")}</p></div>
    <div className="faifa-map-dark relative overflow-hidden rounded-[1.6rem] border border-amber-200/20 shadow-[0_18px_45px_rgba(0,0,0,.35)]">
      <div ref={container} className="h-[320px] w-full sm:h-[400px] lg:h-[460px]" aria-label={t("خريطة فيفاء", "Faifa map")} />
      {!ready && !error && <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-muted text-sm">{t("جاري تحميل الخريطة...", "Loading map...")}</div>}
      {error && <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-muted p-6 text-center"><p>{t("تعذر تحميل الخريطة الآن. جرّب تحديث الصفحة.", "Map could not load. Please refresh.")}</p><button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground" onClick={() => window.location.reload()}>{t("إعادة المحاولة", "Retry")}</button></div>}
      {ready && <button onClick={locate} title={t("موقعي الحالي", "My location")} className="absolute bottom-10 right-3 z-10 rounded-full bg-amber-300 p-3 text-[#183b32] shadow-lg transition hover:bg-amber-200 active:scale-95" aria-label={t("موقعي الحالي", "My location")}><LocateFixed size={20} /></button>}
    </div>
    {notice && <p role="status" className="mt-3 rounded-xl border bg-card p-3 text-center text-sm">{notice}</p>}
  </section>;
}
