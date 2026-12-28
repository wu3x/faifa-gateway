// Real contact numbers and short visitor-review excerpts gathered from the
// places' public Google Maps listings (via public mirrors of those listings).
// Places without verified data are intentionally absent: the UI then links
// straight to the place's Google reviews page instead of inventing content.
export interface PlaceReview { author: string; text: string }
export interface PlaceInfo { phone?: string; reviews?: PlaceReview[] }

export const PLACE_INFO: Record<string, PlaceInfo> = {
  "فندق جارة الغيم – Jarat Al Gheim Hotel": {
    phone: "0536577666",
    reviews: [
      { author: "سكون", text: "رائع جدا واطلالة جميلة فوق الغيم وأجمل غروب" },
      { author: "الحلم", text: "الموقع جميل جداً ويستحق الزيارة" },
    ],
  },
  "مقهى جارة الغيم – Jarat Al-Ghaim Café": {
    phone: "0536577666",
    reviews: [
      { author: "سكون", text: "رائع جدا واطلالة جميلة فوق الغيم وأجمل غروب" },
    ],
  },
  "فندق فيفاء الفاخر – Faifa Luxury Hotel": { phone: "0539176134" },
  "فندق إيوان – Iwan Hotel": { phone: "0554553376" },
  "مقهى ومطل إيوان – Iwan Café & Viewpoint": { phone: "0554553376" },
  "أكواخ الندى": { phone: "0596892891" },
  "شاليه فيفا – Viva Cottage": { phone: "0505797906" },
  "فيفاء للوحدات السكنية": { phone: "0532577986" },
  "منتجع الباخرة – Al-Bakhira Resort": { phone: "0553738525" },
  "متحف فيفاء": { phone: "0550222940" },
  "مقهى جارة القمر – Jarat Al-Qamar Café": {
    phone: "0507462033",
    reviews: [
      { author: "جميل", text: "تعامل راقي جدا وجلسات جدا مريحه" },
      { author: "زائر", text: "كاني سالمس القمر في اعلى قمة سلسلة جبال فيفا" },
    ],
  },
  "مقهى سكون": {
    reviews: [
      { author: "زائر", text: "مكان رائع جدا باطلاله خلابه على فيفاء" },
      { author: "زائر", text: "الموقع والتنظيم والأجواء ممتازة والقهوة والحلى عال العال" },
    ],
  },
  "كافيه تالقة": { phone: "0538396631" },
  "لب القهوة": {
    phone: "0538991256",
    reviews: [
      { author: "زائر", text: "قهوه وحلى واسعار مميزه من بين كوفيهات فيفاء" },
    ],
  },
};
