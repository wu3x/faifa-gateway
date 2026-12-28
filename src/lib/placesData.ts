// بيانات الأماكن مستخرجة من بطاقات الموقع نفسه
export interface BotPlace { title: string; desc: string; map: string; cat: string }
export const BOT_PLACES: BotPlace[] = [
 {
  "title": "فندق جارة الغيم – Jarat Al Gheim Hotel",
  "desc": "فندق في فيفاء يضم مقهى ومطلًا في الطابق العلوي، وتفاصيل الإقامة والحجز متاحة في صفحة المكان على الخرائط.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%81%D9%86%D8%AF%D9%82%20%D8%AC%D8%A7%D8%B1%D8%A9%20%D8%A7%D9%84%D8%BA%D9%8A%D9%85%20%E2%80%93%20Jarat%20Al%20Gheim%20Hotel%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJJfW_SAwL_RURP4zchhlsRRM",
  "cat": "hotels"
 },
 {
  "title": "فندق فيفاء الفاخر – Faifa Luxury Hotel",
  "desc": "خيار إقامة في فيفاء يضم مقهى ومطلًا علويًا، ويُنصح بالتأكد من التوفر والأسعار قبل الحجز.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%81%D9%86%D8%AF%D9%82%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1%20%D8%A7%D9%84%D9%81%D8%A7%D8%AE%D8%B1%20%E2%80%93%20Faifa%20Luxury%20Hotel%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJYzGU3XgL_RUROH_ozRuHUsg",
  "cat": "hotels"
 },
 {
  "title": "فندق إيوان – Iwan Hotel",
  "desc": "فندق في فيفاء بمقهى ومطل في الطابق العلوي، ويمكن الاطلاع على آراء الزوار قبل اختيار الإقامة.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%81%D9%86%D8%AF%D9%82%20%D8%A5%D9%8A%D9%88%D8%A7%D9%86%20%E2%80%93%20Iwan%20Hotel%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJJ9IjBAAN_RURcDbBphS0Gjo",
  "cat": "hotels"
 },
 {
  "title": "بيت سهلان",
  "desc": "بيت تراثي أُعيد تأهيله بلمسات عصرية تحافظ على الهوية الفيفية الأصيلة.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D8%A8%D9%8A%D8%AA%20%D8%B3%D9%87%D9%84%D8%A7%D9%86%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJBf7W054L_RURB0jVNOcdRU8",
  "cat": "hotels"
 },
 {
  "title": "أكواخ الندى",
  "desc": "أكواخ للإقامة في فيفاء، توفر تجربة مبيت وسط الطبيعة الجبلية.",
  "map": "https://www.google.com/maps/search/?api=1&query=Al%20Nada%20Cabins%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJBRZxYwAL_RUR2dSSKpb-7tU",
  "cat": "hotels"
 },
 {
  "title": "شاليه فيفا – Viva Cottage",
  "desc": "شاليه للإقامة والاستراحة في أجواء فيفاء الجبلية.",
  "map": "https://www.google.com/maps/search/?api=1&query=Viva%20Cottage%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJVVP4m3UN_RURJr6GKR8LRnc",
  "cat": "hotels"
 },
 {
  "title": "سكني",
  "desc": "وحدات سكنية للإقامة على شارع السربة في فيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=Sakani%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ9ejhLM8L_RUReFAuNZ7IDqc",
  "cat": "hotels"
 },
 {
  "title": "الوادي الأخضر للغرف والشقق",
  "desc": "غرف وشقق للإقامة على طريق الملك عبدالله بن عبدالعزيز في فيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=Alwadi%20Alakhdar%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ0VukEwAN_RURSRxQ5qK0u3I",
  "cat": "hotels"
 },
 {
  "title": "الدثنة للشقق المفروشة",
  "desc": "شقق مفروشة للإقامة في منطقة غمان بفيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=Al%20Dathnah%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJVY1bGZsL_RURb6IxmnImSOw",
  "cat": "hotels"
 },
 {
  "title": "السحاب فيو",
  "desc": "منشأة إقامة في فيفاء مدرجة ضمن خيارات المبيت على الخرائط.",
  "map": "https://www.google.com/maps/search/?api=1&query=Al%20Sahab%20View%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJe213Y7gL_RURJpXe1zJbocE",
  "cat": "hotels"
 },
 {
  "title": "فيفاء للوحدات السكنية",
  "desc": "وحدات سكنية مفروشة تناسب الباحثين عن إقامة في فيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=Fayfa%20Residential%20Units%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ8Qt9GH8L_RUR4tqnQurpXKA",
  "cat": "hotels"
 },
 {
  "title": "مطل الحبيل",
  "desc": "وحدات إقامة بإطلالة جبلية في فيفاء، مناسبة للاستراحة والمبيت.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B7%D9%84%20%D8%A7%D9%84%D8%AD%D8%A8%D9%8A%D9%84%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJZUjfbAAN_RURZzrZ5oQnsKw",
  "cat": "hotels"
 },
 {
  "title": "شاليه اللعثة",
  "desc": "شاليه للإقامة وسط جبال فيفاء بإطلالة طبيعية وأجواء هادئة.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D8%B4%D8%A7%D9%84%D9%8A%D9%87%20%D8%A7%D9%84%D9%84%D8%B9%D8%AB%D8%A9%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJjfCPSAAN_RURTJDqRYZO_EI",
  "cat": "hotels"
 },
 {
  "title": "منتزه وإطلالة الخطم – Al-Khatm Park & Viewpoint",
  "desc": "منتزه عائلي يتيح الاستمتاع بإطلالات على جبال فيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D9%86%D8%AA%D8%B2%D9%87%20%D9%88%D8%A5%D8%B7%D9%84%D8%A7%D9%84%D8%A9%20%D8%A7%D9%84%D8%AE%D8%B7%D9%85%20%E2%80%93%20Al-Khatm%20Park%20%26%20Viewpoint%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ0S-FYgAL_RURDFfl15IKUBs",
  "cat": "parks"
 },
 {
  "title": "سوق النفيعة الشعبي",
  "desc": "سوق شعبي يتيح التعرف على المنتجات المحلية وأجواء التسوق في فيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D8%B3%D9%88%D9%82%20%D8%A7%D9%84%D9%86%D9%81%D9%8A%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B4%D8%B9%D8%A8%D9%8A%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ2S9lTgAL_RURBexSPhTtbWM",
  "cat": "parks"
 },
 {
  "title": "منتجع الباخرة – Al-Bakhira Resort",
  "desc": "منتجع في فيفاء للاستراحة والاستمتاع بالأجواء الجبلية.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D9%86%D8%AA%D8%AC%D8%B9%20%D8%A7%D9%84%D8%A8%D8%A7%D8%AE%D8%B1%D8%A9%20%E2%80%93%20Al-Bakhira%20Resort%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJWcyJndQN_RURHpyLNhDeO1Y",
  "cat": "parks"
 },
 {
  "title": "ممشى البن الخولاني – Khawlani Coffee Trail",
  "desc": "ممشى سياحي مرتبط بتراث زراعة البن الخولاني.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D9%85%D8%B4%D9%89%20%D8%A7%D9%84%D8%A8%D9%86%20%D8%A7%D9%84%D8%AE%D9%88%D9%84%D8%A7%D9%86%D9%8A%20%E2%80%93%20Khawlani%20Coffee%20Trail%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJifw28oYL_RURLDMNgNGl3VE",
  "cat": "parks"
 },
 {
  "title": "مطل الدفرة – Al-Dafrah Viewpoint",
  "desc": "مطل يتيح مشاهدة المناظر الجبلية في فيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B7%D9%84%20%D8%A7%D9%84%D8%AF%D9%81%D8%B1%D8%A9%20%E2%80%93%20Al-Dafrah%20Viewpoint%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJFXNJ1nML_RURD30ckEfyRrs",
  "cat": "parks"
 },
 {
  "title": "مطل قرضة – Qarza Viewpoint",
  "desc": "موقع لمشاهدة جبال فيفاء والتقاط الصور.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B7%D9%84%20%D9%82%D8%B1%D8%B6%D8%A9%20%E2%80%93%20Qarza%20Viewpoint%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJTzUfMBN1_RURYI0ii4gk1mE",
  "cat": "parks"
 },
 {
  "title": "إطلالة فيفا",
  "desc": "مطل على طريق الأمير نايف يتيح مشاهدة المناظر الجبلية والتقاط الصور.",
  "map": "https://www.google.com/maps/search/?api=1&query=Itlalat%20Fayfa%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJX85pNwAL_RURobW0_6Zxh7I",
  "cat": "parks"
 },
 {
  "title": "مزرعة المقبلات العليا للبن السعودي",
  "desc": "مزرعة بن سعودية في فيفاء، تتميز بالمدرجات الزراعية والأجواء الريفية.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B2%D8%B1%D8%B9%D8%A9%20%D8%A7%D9%84%D9%85%D9%82%D8%A8%D9%84%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B9%D9%84%D9%8A%D8%A7%20%D9%84%D9%84%D8%A8%D9%86%20%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJNf7lasEL_RURY5dd-I8umNk",
  "cat": "parks"
 },
 {
  "title": "حديقة البلدية",
  "desc": "حديقة وممشى في منطقة الجوة بفيفاء، مناسبة للتنزه والمشي.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D8%AD%D8%AF%D9%8A%D9%82%D8%A9%20%D8%A7%D9%84%D8%A8%D9%84%D8%AF%D9%8A%D8%A9%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ-Y4cNooJ_RURb9Tf8oqNrbw",
  "cat": "parks"
 },
 {
  "title": "منتزه مطل بردان",
  "desc": "مطل ومنتزه جبلي في بردان للاستمتاع بالمشاهد الطبيعية.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D9%86%D8%AA%D8%B2%D9%87%20%D9%85%D8%B7%D9%84%20%D8%A8%D8%B1%D8%AF%D8%A7%D9%86%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ6x4UCQAL_RURUA4JBKo2cGI",
  "cat": "parks"
 },
 {
  "title": "قلعة العطفه",
  "desc": "قلعة تاريخية في فيفاء، وجهة لمشاهدة العمارة المحلية والتقاط الصور.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%82%D9%84%D8%B9%D8%A9%20%D8%A7%D9%84%D8%B9%D8%B7%D9%81%D9%87%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJsyxwfQAL_RURFJQhPlKMcWg",
  "cat": "parks"
 },
 {
  "title": "كوخ الضباب",
  "desc": "كوخ وسط أجواء فيفاء الجبلية؛ يُنصح بالتأكد من إمكانية الزيارة قبل الذهاب.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%83%D9%88%D8%AE%20%D8%A7%D9%84%D8%B6%D8%A8%D8%A7%D8%A8%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJOwKZp_UN_RUR2zCupYoBY5c",
  "cat": "parks"
 },
 {
  "title": "مزرعة لوح المشتر",
  "desc": "مزرعة في جبال فيفاء، مناسبة لمشاهدة المشهد الزراعي الريفي.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B2%D8%B1%D8%B9%D8%A9%20%D9%84%D9%88%D8%AD%20%D8%A7%D9%84%D9%85%D8%B4%D8%AA%D8%B1%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJoQqE13YN_RURkU_4wbVgKig",
  "cat": "parks"
 },
 {
  "title": "متحف فيفاء",
  "desc": "متحف محلي للتعرف على تراث فيفاء وثقافتها.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%AA%D8%AD%D9%81%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ78H3-pML_RURrbupKQVPG7c",
  "cat": "parks"
 },
 {
  "title": "القهبه",
  "desc": "لمحبي الهايكنق فقط؛ منطقة جبلية تتطلب الاستعداد الجيد ومعرفة المسار.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D9%82%D9%87%D8%A8%D9%87%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ-1bmJcMN_RURg8hUckIEoa0",
  "cat": "parks"
 },
 {
  "title": "ممشى الخطم",
  "desc": "لمحبي الهايكنق؛ مسار مشي جبلي في منطقة الخطم، وقد تختلف صعوبته حسب الطقس.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D9%85%D8%B4%D9%89%20%D8%A7%D9%84%D8%AE%D8%B7%D9%85%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ-d8XSwAL_RURMAZzEEWWO7Y",
  "cat": "parks"
 },
 {
  "title": "مقهى جارة القمر – Jarat Al-Qamar Café",
  "desc": "إطلالة مميزة على جبال فيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D9%82%D9%87%D9%89%20%D8%AC%D8%A7%D8%B1%D8%A9%20%D8%A7%D9%84%D9%82%D9%85%D8%B1%20%E2%80%93%20Jarat%20Al-Qamar%20Caf%C3%A9%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJr1A1u4IL_RURuzkyGgZ9gXQ",
  "cat": "cafes"
 },
 {
  "title": "مقهى جارة الغيم – Jarat Al-Ghaim Café",
  "desc": "مقهى بإطلالة مرتفعة على الجبال.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D9%82%D9%87%D9%89%20%D8%AC%D8%A7%D8%B1%D8%A9%20%D8%A7%D9%84%D8%BA%D9%8A%D9%85%20%E2%80%93%20Jarat%20Al-Ghaim%20Caf%C3%A9%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJJfW_SAwL_RURP4zchhlsRRM",
  "cat": "cafes"
 },
 {
  "title": "مقهى ومطل إيوان – Iwan Café & Viewpoint",
  "desc": "مقهى مع جلسات مطلة على الطبيعة الجبلية.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D9%82%D9%87%D9%89%20%D9%88%D9%85%D8%B7%D9%84%20%D8%A5%D9%8A%D9%88%D8%A7%D9%86%20%E2%80%93%20Iwan%20Caf%C3%A9%20%26%20Viewpoint%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJJ9IjBAAN_RURcDbBphS0Gjo",
  "cat": "cafes"
 },
 {
  "title": "مقهى سكون",
  "desc": "مقهى يوفر جلسات بإطلالة على جبال فيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D9%82%D9%87%D9%89%20%D8%B3%D9%83%D9%88%D9%86%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJT0ZqXwAL_RURYa283CoExWk",
  "cat": "cafes"
 },
 {
  "title": "كافيه تالقة",
  "desc": "مقهى يحمل اسمًا مستوحى من شجرة معمّرة في جبال فيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%83%D8%A7%D9%81%D9%8A%D9%87%20%D8%AA%D8%A7%D9%84%D9%82%D8%A9%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ0wr7IwAN_RURRnYq0byhnV0",
  "cat": "cafes"
 },
 {
  "title": "لب القهوة",
  "desc": "مقهى في فيفاء لتناول القهوة والمشروبات.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%84%D8%A8%20%D8%A7%D9%84%D9%82%D9%87%D9%88%D8%A9%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJPVihu2gL_RURTL0fmTwCk5s",
  "cat": "cafes"
 },
 {
  "title": "غيمة – Cloud",
  "desc": "مقهى على طريق طلعة فيفاء باتجاه بلغازي، مناسب للتوقف وتناول القهوة.",
  "map": "https://www.google.com/maps/search/?api=1&query=Ghima%20Cloud%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJFX0E2xUN_RURNVdN1tkP49w",
  "cat": "cafes"
 },
 {
  "title": "مقهى البرنسيسة",
  "desc": "مقهى للقهوة والحلويات على الشارع العام في الجوه.",
  "map": "https://www.google.com/maps/search/?api=1&query=Princessa%20Cafe%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJJajrZKML_RURgTzv0n4ADA8",
  "cat": "cafes"
 },
 {
  "title": "مقهى روز بسنت النسائي",
  "desc": "مقهى مخصص للنساء في فيفاء، مع جلسات مطلة على الطبيعة الجبلية.",
  "map": "https://www.google.com/maps/search/?api=1&query=Rose%20Basnat%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJcwE9kSwL_RURDeVHUtSGO6o",
  "cat": "cafes"
 },
 {
  "title": "ديوانية واسع الخاطر",
  "desc": "ديوانية وجلسات في محيط منتزه الخطم بفيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=Wasee%20Alkhater%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJd2QoJQAL_RURET82j0TiqP0",
  "cat": "cafes"
 },
 {
  "title": "أُلفة",
  "desc": "مقهى في فيفاء لتناول القهوة والاستراحة.",
  "map": "https://www.google.com/maps/search/?api=1&query=Olfa%20Cafe%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJyXO1DQAL_RURUDrR1e0FWNg",
  "cat": "cafes"
 },
 {
  "title": "مطعم ومقهى ريف وكيف",
  "desc": "مطعم ومقهى بجلسات وإطلالات جبلية في فيفاء.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B7%D8%B9%D9%85%20%D9%88%D9%85%D9%82%D9%87%D9%89%20%D8%B1%D9%8A%D9%81%20%D9%88%D9%83%D9%8A%D9%81%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ40mu0xwL_RUR83PtQku4SJo",
  "cat": "cafes"
 },
 {
  "title": "مطل العبسية",
  "desc": "مطل مرتفع في فيفاء يتيح مشاهدة الجبال والمناظر المحيطة.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B7%D9%84%20%D8%A7%D9%84%D8%B9%D8%A8%D8%B3%D9%8A%D8%A9%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJ67KW7CUL_RURLrq41W9qDig",
  "cat": "photo-spots"
 },
 {
  "title": "المصلى المعلق",
  "desc": "مصلى معروف في فيفاء، يُستخدم لصلاة العيد والمناسبات الدينية.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D9%85%D8%B5%D9%84%D9%89%20%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%82%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJJzfbcAAL_RURW7wYY9wcr8s",
  "cat": "photo-spots"
 },
 {
  "title": "مطل اللعثة",
  "desc": "إطلالة من مرتفعات اللعثة على جبال فيفاء والسهول المحيطة. موقع النقطة الدقيقة على الخرائط غير مؤكد.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B7%D9%84%20%D8%A7%D9%84%D9%84%D8%B9%D8%AB%D8%A9%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1",
  "cat": "photo-spots"
 },
 {
  "title": "كهف فيفاء الأثري",
  "desc": "كهف طبيعي في قرية الضحي بجبل الحكمي، وجهة لمحبي استكشاف المعالم الجبلية.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%83%D9%87%D9%81%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1%20%D8%A7%D9%84%D8%A3%D8%AB%D8%B1%D9%8A%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJaU3jMQAN_RURhKMaJ1wzJM4",
  "cat": "photo-spots"
 },
 {
  "title": "المطل الزجاجي المعلق",
  "desc": "إطلالة زجاجية معلقة للتصوير ومشاهدة جبال فيفاء. يُنصح بالتنسيق قبل الزيارة.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D9%85%D8%B7%D9%84%20%D8%A7%D9%84%D8%B2%D8%AC%D8%A7%D8%AC%D9%8A%20%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%82%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJr5DTdgAL_RURpVPQaHKkURk",
  "cat": "photo-spots"
 },
 {
  "title": "المطل الشهير بفيفاء",
  "desc": "نقطة إطلالة جبلية طبيعية للتصوير ومشاهدة المدرجات والقمم.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D9%85%D8%B7%D9%84%20%D8%A7%D9%84%D8%B4%D9%87%D9%8A%D8%B1%20%D8%A8%D9%81%D9%8A%D9%81%D8%A7%D8%A1%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJEYQ_xmIL_RURb3ekTzw0f5Q",
  "cat": "photo-spots"
 },
 {
  "title": "وادي الطرارة",
  "desc": "وادٍ طبيعي وشلالات موسمية؛ تجنب مجرى الوادي أثناء الأمطار والسيول.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%88%D8%A7%D8%AF%D9%8A%20%D8%A7%D9%84%D8%B7%D8%B1%D8%A7%D8%B1%D8%A9%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJUSVCadQN_RURQZdfj0c5GrE",
  "cat": "photo-spots"
 },
 {
  "title": "البقعة – نيد الدارة",
  "desc": "موقع جبلي للتصوير في فيفاء؛ يُنصح بالتأكد من الطريق والطقس قبل الزيارة.",
  "map": "https://maps.app.goo.gl/oSE6NfuTp1QT2L7U8?g_st=ic",
  "cat": "photo-spots"
 },
 {
  "title": "حلقن",
  "desc": "موقع جبلي للتصوير في فيفاء؛ يُنصح بالتأكد من الطريق والطقس قبل الزيارة.",
  "map": "https://maps.app.goo.gl/n9nNVJWVaHDvarUM8?g_st=ic",
  "cat": "photo-spots"
 },
 {
  "title": "قمة ناجدن",
  "desc": "قمة جبلية للتصوير والاستمتاع بالإطلالات؛ تأكد من سلامة الطريق قبل الزيارة.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D9%82%D9%85%D8%A9%20%D9%86%D8%A7%D8%AC%D8%AF%D9%86%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJK50kUvoL_RURH9cLRV36P7k",
  "cat": "photo-spots"
 },
 {
  "title": "الخوشين",
  "desc": "منطقة جبلية وعرة ذات طبيعة كثيفة، مناسبة لمحبي تصوير الطبيعة مع مراعاة السلامة.",
  "map": "https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D8%AE%D9%88%D8%B4%D9%8A%D9%86%20%D9%81%D9%8A%D9%81%D8%A7%D8%A1&query_place_id=ChIJYVvg4_YL_RURXxK9w_-WveA",
  "cat": "photo-spots"
 }
];
