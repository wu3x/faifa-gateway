import { useEffect, useState } from "react";
import heroImage from "@/assets/faifa-hero-new.jpg";
import WeatherWidget from "./WeatherWidget";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";

const Header = () => {
  const { t } = useLanguage();
  const [showVisitorNote, setShowVisitorNote] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setShowVisitorNote(false), 10000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <header className="faifa-hero relative isolate min-h-[72svh] md:min-h-screen overflow-hidden text-white">
      <img src={heroImage} alt={t("مدرجات وجبال فيفاء الخضراء", "The green terraces and mountains of Faifa")} className="faifa-hero-img absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#071b19]/95 via-[#071b19]/45 to-[#071b19]/35" />
      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-amber-200/15" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071b19] to-transparent" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex min-h-[72svh] max-w-7xl flex-col px-6 md:min-h-screen md:px-10">
        <div className="flex w-full items-start justify-between gap-2 pt-4 md:gap-3 md:pt-10">
          <WeatherWidget /><LanguageToggle />
        </div>
        <div className="flex flex-1 flex-col justify-center py-7 md:py-24">
          <h1 className="max-w-5xl text-[clamp(3.4rem,11vw,9rem)] font-black leading-[1.08] tracking-tight drop-shadow-xl">
            {t("فيفاء", "FAIFA")}
            <span className="mt-2 block text-[clamp(1.45rem,3.8vw,3.3rem)] font-medium leading-[1.4] text-[#e4e9c7]">{t("حكاية جبلٍ فوق الغيم", "A mountain above the clouds")}</span>
          </h1>
          
          <div className="mt-6 flex min-h-12 items-center justify-center md:mt-10" aria-live="polite">
            <p className={`max-w-xl text-center text-sm font-medium leading-7 tracking-wide text-[#e8edcf]/95 drop-shadow-lg transition-all duration-700 md:text-base ${showVisitorNote ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}>
              {t("هذا الموقع موجه لزوار من خارج المنطقة", "This website is intended for visitors from outside the region")}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Header;
