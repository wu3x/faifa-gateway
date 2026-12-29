# سولف مع جابر ai — إعداد التخزين المشترك (مرة وحدة)

بحساب Cloudflare الحالي نفسه، بدون حساب جديد وبدون تخزين زايد:

1. Workers & Pages ← Create ← Worker، اسمه بالضبط: `faifa-jaber`
2. الصق كود `cloudflare/jaber-worker.js` كاملاً وDeploy.
3. Settings ← Bindings ← Add ← D1 database:
   - Variable name: `JABER_DB`
   - Database: `faifa-votes` (نفس القاعدة، جدول منفصل `jaber_words` ينشأ تلقائياً)
4. Settings ← Variables and Secrets ← Add ← Secret:
   - Name: `ADMIN_SECRET`
   - Value: مفتاح سري يختاره أحمد بنفسه ولا يشاركه مع أحد.
5. لوحة التحكم: https://wu3x.github.io/faifa-gateway/jaber-admin.html
   يدخل أحمد مفتاحه فيها، توافق/ترفض، والمعتمدة بس يتعلمها جابر لكل الزوار.
