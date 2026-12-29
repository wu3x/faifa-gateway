import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, MapPin, MessageCircle, Phone, Send, Share2, Star } from "lucide-react";
import { faifawiReply, loadApprovedWords, JABER_API, BOT_SUGGESTIONS, BOT_NAME_KEY, BotLink } from "@/lib/faifawiBot";
import { BOT_PLACES } from "@/lib/placesData";
import { PLACE_INFO } from "@/lib/placeReviews";
import { STARTER_VOTES } from "@/lib/starterVotes";

interface Msg { from: "bot" | "user"; text: string; links?: BotLink[]; cards?: string[]; teach?: string }

const TeachForm = ({ initialWord, onDone }: { initialWord: string; onDone: (ok: boolean) => void }) => {
  const [word, setWord] = useState(initialWord);
  const [meaning, setMeaning] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  if (sent) return null;
  const submit = async () => {
    if (!word.trim() || !meaning.trim() || busy) return;
    setBusy(true);
    try {
      const r = await fetch(`${JABER_API}/api/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: word.trim(), meaning: meaning.trim() }),
      });
      const d = await r.json().catch(() => null);
      setSent(true);
      onDone(Boolean(r.ok && d?.ok));
    } catch {
      setSent(true);
      onDone(false);
    }
  };
  return (
    <div className="mt-2.5 flex w-full min-w-0 gap-1.5">
      <input
        value={word}
        onChange={(e) => setWord(e.target.value)}
        placeholder="الكلمة أو الجملة"
        aria-label="الكلمة أو الجملة"
        maxLength={80}
        className="min-w-0 flex-1 rounded-xl bg-zinc-900 px-2.5 py-2 text-base text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-2 focus:ring-amber-400/60"
      />
      <input
        value={meaning}
        onChange={(e) => setMeaning(e.target.value)}
        placeholder="معناها"
        aria-label="معناها بالعامية أو الفصحى"
        maxLength={200}
        className="min-w-0 flex-1 rounded-xl bg-zinc-900 px-2.5 py-2 text-base text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-2 focus:ring-amber-400/60"
      />
      <button
        onClick={submit}
        disabled={!word.trim() || !meaning.trim() || busy}
        className="shrink-0 rounded-xl bg-amber-400 px-3 py-2 text-sm font-bold text-emerald-950 transition hover:bg-amber-300 disabled:opacity-40"
      >
        علّمه
      </button>
    </div>
  );
};

const FaifawiChat = () => {
  const [open, setOpen] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).has("jaber") || window.location.hash === "#jaber";
    } catch { return false; }
  });
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(() => {
    let name: string | null = null;
    try { name = localStorage.getItem(BOT_NAME_KEY); } catch { name = null; }
    return [{
      from: "bot",
      text: name
        ? `هلا بك يا ${name} في فيفاء 🌿 نا جابر، اسألني عن مكان، أو معنى كلمة من لهجتنا، أو وش يزرع الحين.`
        : "هلا بك في فيفاء 🌿 نا جابر، اسألني عن مكان، أو معنى كلمة من لهجتنا، أو وش يزرع الحين.",
    }];
  });
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing, open]);

  useEffect(() => { if (open) loadApprovedWords(); }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setInput("");
    setMsgs((m) => [...m, { from: "user", text }]);
    setTyping(true);
    const reply = await faifawiReply(text);
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: reply.text, links: reply.links, cards: reply.cards, teach: reply.teach }]);
    }, 450);
  };

  const shareJaber = async () => {
    const url = `${window.location.origin}${window.location.pathname}?jaber=1`;
    try {
      if (navigator.share) await navigator.share({ title: "سولف مع جابر ai", url });
      else {
        await navigator.clipboard.writeText(url);
        setMsgs((m) => [...m, { from: "bot", text: "نسخت لك رابطي، ارسله لمن تبغى ويفتح عليّ على طول 😎" }]);
      }
    } catch { /* الزائر ألغى المشاركة */ }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="محادثة سولف مع جابر ai"
        className="flex flex-col items-center gap-0.5"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-emerald-950 shadow-md shadow-amber-400/30 transition hover:bg-amber-300">
          <MessageCircle size={16} />
        </span>
        <span className="whitespace-nowrap text-[10px] font-medium leading-none text-muted-foreground">سولف مع جابر ai</span>
      </button>

      {open && createPortal(
        <div
          dir="rtl"
          className="fixed inset-0 z-[9999] mx-auto flex h-[100dvh] max-h-[100dvh] w-full max-w-full min-w-0 flex-col overflow-hidden bg-zinc-950 shadow-2xl sm:inset-x-4 sm:top-6 sm:h-[calc(100dvh-3rem)] sm:max-w-md sm:rounded-3xl sm:border sm:border-amber-400/30"
        >
          <div className="flex w-full min-w-0 shrink-0 items-center gap-3 bg-emerald-950 px-4 py-3">
            <button onClick={() => setOpen(false)} aria-label="رجوع" className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium text-emerald-100 transition hover:bg-white/20">
              <ArrowRight size={16} />
              رجوع
            </button>
            <p className="font-bold text-amber-300">سولف مع جابر ai</p>
            <button onClick={shareJaber} aria-label="مشاركة جابر" className="ms-auto flex items-center justify-center rounded-full bg-white/10 p-2 text-emerald-100 transition hover:bg-white/20">
              <Share2 size={16} />
            </button>
          </div>

          <div className="min-h-0 w-full min-w-0 flex-1 space-y-3 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-3">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "user" ? "flex justify-start" : "flex justify-end"}>
                <div
                  className={
                    m.from === "user"
                      ? "min-w-0 max-w-[85%] whitespace-pre-line break-words rounded-2xl rounded-bl-md bg-amber-400 px-3.5 py-2.5 text-sm leading-relaxed text-emerald-950 [overflow-wrap:anywhere]"
                      : "min-w-0 max-w-[85%] whitespace-pre-line break-words rounded-2xl rounded-br-md bg-zinc-800 px-3.5 py-2.5 text-sm leading-relaxed text-zinc-100 [overflow-wrap:anywhere]"
                  }
                >
                  {m.text}
                  {m.teach !== undefined && (
                    <TeachForm
                      initialWord={m.teach}
                      onDone={(ok) => setMsgs((prev) => [...prev, {
                        from: "bot",
                        text: ok
                          ? "وصلت، يعطيك العافية 🌿 بتمر على أحمد أول، وإذا اعتمدها بتعلمها وبقولها لكل الزوار."
                          : "ما قدرت أوصلها الحين، جرّب بعد شوي.",
                      }])}
                    />
                  )}

                  {m.cards && m.cards.length > 0 && (
                    <div className="mt-2.5 w-full min-w-0 space-y-2">
                      {m.cards.map((title) => {
                        const place = BOT_PLACES.find((p) => p.title === title);
                        if (!place) return null;
                        const info = PLACE_INFO[place.title];
                        const stars = STARTER_VOTES[place.cat]?.[place.title];
                        return (
                          <div key={title} className="w-full min-w-0 overflow-hidden rounded-2xl border border-amber-400/30 bg-zinc-900 p-3">
                            <div className="flex items-start justify-between gap-2">
                              <p className="min-w-0 break-words font-bold text-zinc-50">{place.title.split(" – ")[0]}</p>
                              {typeof stars === "number" && (
                                <span className="flex shrink-0 items-center gap-1 rounded-full bg-amber-400/15 px-2 py-0.5 text-xs font-bold text-amber-300">
                                  <Star size={12} fill="currentColor" /> {stars}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-400">{place.desc}</p>
                            <div className="mt-2.5 flex w-full min-w-0 flex-wrap gap-1.5">
                              <a href={place.map} target="_blank" rel="noopener noreferrer" className="flex max-w-full items-center gap-1 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-emerald-950 transition hover:bg-amber-300">
                                <MapPin size={13} /> الموقع على الخريطة
                              </a>
                              {info?.phone && (
                                <a href={`tel:${info.phone}`} className="flex max-w-full items-center gap-1 rounded-full border border-emerald-400/50 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-400/20">
                                  <Phone size={13} /> {info.phone}
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {m.links && m.links.length > 0 && (
                    <div className="mt-2 flex w-full min-w-0 flex-wrap gap-1.5">
                      {m.links.map((l) => (
                        <a
                          key={l.label + l.url}
                          href={l.url}
                          target={l.url.startsWith("tel:") ? undefined : "_blank"}
                          rel="noopener noreferrer"
                          className="rounded-full border border-amber-400/50 px-2.5 py-1 text-xs font-medium text-amber-300 transition hover:bg-amber-400 hover:text-emerald-950"
                        >
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-end">
                <div className="rounded-2xl rounded-br-md bg-zinc-800 px-3.5 py-2.5 text-sm text-zinc-400">فيفاوي يكتب…</div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="flex w-full min-w-0 max-w-full shrink-0 gap-1.5 overflow-x-auto overscroll-x-contain px-3 pb-2">
            {BOT_SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="shrink-0 rounded-full border border-emerald-400/40 px-3 py-1.5 text-xs text-emerald-200 transition hover:bg-emerald-400/20"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            className="flex w-full min-w-0 shrink-0 items-center gap-2 border-t border-white/10 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5"
            onSubmit={(e) => { e.preventDefault(); send(input); }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اسأل فيفاوي…"
              aria-label="اسأل فيفاوي"
              className="min-w-0 flex-1 rounded-full bg-zinc-800 px-4 py-2.5 text-base text-zinc-100 outline-none placeholder:text-zinc-500 focus:ring-2 focus:ring-amber-400/60"
            />
            <button
              type="submit"
              aria-label="إرسال"
              className="shrink-0 rounded-full bg-amber-400 p-2.5 text-emerald-950 transition hover:bg-amber-300 disabled:opacity-40"
              disabled={!input.trim() || typing}
            >
              <Send size={18} className="-scale-x-100" />
            </button>
          </form>
        </div>,
        document.body,
      )}
    </>
  );
};

export default FaifawiChat;
