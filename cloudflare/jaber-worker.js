// سولف مع جابر ai — عامل Cloudflare منفصل خفيف لإضافات الزوار فقط.
// الربط: D1 باسم JABER_DB (نفس قاعدة faifa-votes، جدول منفصل jaber_words).
// السر: ADMIN_SECRET يضعه أحمد بنفسه في إعدادات العامل، ولا يظهر بأي صفحة.
// الإضافة توصل بحالة انتظار، والمعتمدة فقط تصل البوت. بدون أي بيانات شخصية.
const ORIGIN = "https://wu3x.github.io";
const headers = {
  "Access-Control-Allow-Origin": ORIGIN,
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Vary": "Origin",
  "Cache-Control": "no-store",
};
const respond = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { ...headers, "Content-Type": "application/json;charset=utf-8" } });

const norm = (s) => s
  .replace(/[\u064B-\u065F\u0670]/g, "")
  .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
  .replace(/[^\u0600-\u06FF0-9a-zA-Z ]/g, " ")
  .replace(/\s+/g, " ").trim().toLowerCase();

async function ensureDb(db) {
  await db.prepare(
    "CREATE TABLE IF NOT EXISTS jaber_words (id INTEGER PRIMARY KEY AUTOINCREMENT, word TEXT NOT NULL, meaning TEXT NOT NULL, norm_word TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)"
  ).run();
  await db.prepare("CREATE INDEX IF NOT EXISTS idx_jaber_status ON jaber_words(status)").run();
}

// حد معدل بسيط بالذاكرة: 5 إضافات بالدقيقة لكل عنوان
const hits = new Map();
function rateLimited(request) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60000);
  if (list.length >= 5) return true;
  list.push(now);
  hits.set(ip, list);
  return false;
}

function isAdmin(request, env) {
  const secret = env.ADMIN_SECRET;
  if (!secret) return false;
  const token = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (token.length !== secret.length) return false;
  let x = 0;
  for (let i = 0; i < token.length; i++) x |= token.charCodeAt(i) ^ secret.charCodeAt(i);
  return x === 0;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (!env.JABER_DB) return respond({ ok: false, error: "DB_NOT_CONFIGURED" }, 503);
    await ensureDb(env.JABER_DB);

    // المعتمدة فقط، تصل البوت لكل الزوار
    if (request.method === "GET" && url.pathname === "/api/words") {
      const { results } = await env.JABER_DB
        .prepare("SELECT word, meaning FROM jaber_words WHERE status='approved' ORDER BY id DESC LIMIT 500")
        .all();
      return respond({ ok: true, words: results });
    }

    // إضافة زائر: توصل بانتظار اعتماد أحمد
    if (request.method === "POST" && url.pathname === "/api/submit") {
      if (rateLimited(request)) return respond({ ok: false, error: "RATE_LIMIT" }, 429);
      let body;
      try { body = await request.json(); } catch { return respond({ ok: false, error: "BAD_JSON" }, 400); }
      const word = String(body?.word || "").trim();
      const meaning = String(body?.meaning || "").trim();
      if (!word || !meaning || word.length > 80 || meaning.length > 200)
        return respond({ ok: false, error: "BAD_LENGTH" }, 400);
      if (/https?:\/\/|www\./i.test(word + meaning))
        return respond({ ok: false, error: "NO_LINKS" }, 400);
      const n = norm(word);
      const dup = await env.JABER_DB
        .prepare("SELECT id FROM jaber_words WHERE norm_word=? AND status IN ('pending','approved') LIMIT 1")
        .bind(n).first();
      if (dup) return respond({ ok: true, duplicate: true });
      const pending = await env.JABER_DB
        .prepare("SELECT COUNT(*) AS c FROM jaber_words WHERE status='pending'").first();
      if ((pending?.c || 0) >= 200) return respond({ ok: false, error: "QUEUE_FULL" }, 429);
      await env.JABER_DB
        .prepare("INSERT INTO jaber_words (word, meaning, norm_word) VALUES (?, ?, ?)")
        .bind(word, meaning, n).run();
      return respond({ ok: true });
    }

    // لوحة أحمد: الواصلة بانتظاره
    if (request.method === "GET" && url.pathname === "/api/admin/pending") {
      if (!isAdmin(request, env)) return respond({ ok: false, error: "UNAUTHORIZED" }, 401);
      const { results } = await env.JABER_DB
        .prepare("SELECT id, word, meaning, created_at FROM jaber_words WHERE status='pending' ORDER BY id ASC LIMIT 200")
        .all();
      return respond({ ok: true, pending: results });
    }

    // اعتماد أو رفض، بأحمد فقط
    if (request.method === "POST" && url.pathname === "/api/admin/decide") {
      if (!isAdmin(request, env)) return respond({ ok: false, error: "UNAUTHORIZED" }, 401);
      let body;
      try { body = await request.json(); } catch { return respond({ ok: false, error: "BAD_JSON" }, 400); }
      const id = Number(body?.id);
      const action = body?.action;
      if (!Number.isInteger(id) || !["approve", "reject"].includes(action))
        return respond({ ok: false, error: "BAD_ACTION" }, 400);
      const status = action === "approve" ? "approved" : "rejected";
      const r = await env.JABER_DB
        .prepare("UPDATE jaber_words SET status=? WHERE id=? AND status='pending'")
        .bind(status, id).run();
      return respond({ ok: true, changed: r.meta?.changes ?? 0 });
    }

    return respond({ ok: false, error: "NOT_FOUND" }, 404);
  },
};
