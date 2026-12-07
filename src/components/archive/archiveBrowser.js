"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Clock, Copy, ListVideo, Play, Quote, Search, Sparkles, Users } from "lucide-react";

const TABS = ["Summary", "Key Points", "Chapters", "Transcript"];

function TimeChip({ t, onJump }) {
  return (
    <button
      onClick={() => onJump(t)}
      className="inline-flex shrink-0 rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-primary hover:bg-primary hover:text-white"
    >
      {fmt(t)}
    </button>
  );
}

function Highlight({ text, q }) {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-accent/60 rounded px-0.5">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

const fmt = (s) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
};

function Thumb({ s, className = "" }) {
  if (s.youtubeId) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- remote YT thumb, no next/image config needed
      <img
        src={`https://i.ytimg.com/vi/${s.youtubeId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`bg-linear-to-br from-primary via-primaryDark to-slate-950 flex items-center justify-center ${className}`}
    >
      <span className="font-display font-extrabold text-white/15 text-5xl">D{s.day}</span>
    </div>
  );
}

function Player({ s, start, autoplay }) {
  if (!s.youtubeId) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
        <Thumb s={s} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/80">
          <span className="w-16 h-16 rounded-full bg-white/15 backdrop-blur flex items-center justify-center ring-1 ring-white/30">
            <Play className="w-7 h-7 fill-white text-white ml-1" />
          </span>
          <span className="text-sm">YouTube video goes here{start ? ` · starts at ${fmt(start)}` : ""}</span>
        </div>
      </div>
    );
  }
  return (
    <iframe
      key={`${s.youtubeId}-${start}`}
      src={`https://www.youtube-nocookie.com/embed/${s.youtubeId}?rel=0&start=${start}${autoplay ? "&autoplay=1" : ""}`}
      title={s.title}
      className="aspect-video w-full rounded-2xl border-0 bg-black"
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
      allowFullScreen
    />
  );
}

export default function ArchiveBrowser({ sessions }) {
  const [active, setActive] = useState(0);
  const [tab, setTab] = useState("Summary");
  const [start, setStart] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const [day, setDay] = useState(0);
  const [q, setQ] = useState("");
  const [tq, setTq] = useState("");
  const [copied, setCopied] = useState(false);
  const [transcripts, setTranscripts] = useState({}); // youtubeId -> rows | "error"
  const theaterRef = useRef(null);

  const s = sessions[active];
  const transcript = transcripts[s.youtubeId];

  // Transcripts are ~35 KB each, so load one only when its tab is opened.
  useEffect(() => {
    if (tab !== "Transcript" || !s.youtubeId || transcripts[s.youtubeId]) return;
    fetch(`/archive/transcripts/${s.youtubeId}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .catch(() => "error")
      .then((rows) => setTranscripts((m) => ({ ...m, [s.youtubeId]: rows })));
  }, [tab, s.youtubeId, transcripts]);
  const days = [...new Set(sessions.map((x) => x.day))];
  const needle = q.trim().toLowerCase();
  const list = sessions
    .map((x, i) => ({ ...x, i }))
    .filter((x) => !day || x.day === day)
    .filter(
      (x) =>
        !needle ||
        [x.title, x.kind, x.moderator, x.overview, ...x.speakers, ...x.topics].join(" ").toLowerCase().includes(needle),
    );

  const play = (i) => {
    setActive(i);
    setStart(0);
    setAutoplay(true);
    setTab("Summary");
    setTq("");
    theaterRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copy = async () => {
    const text = [s.title, "", s.overview, "", ...s.keyPoints.map((p) => `• ${p.text}`)].join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const jump = (t) => {
    setStart(t);
    setAutoplay(true);
  };

  return (
    <>
      {/* Theater */}
      <section ref={theaterRef} className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl ring-1 ring-black/5 p-3 sm:p-5 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <Player s={s} start={start} autoplay={autoplay} />
            <div className="px-1 pt-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-secondary/10 text-secondaryDark px-2.5 py-1">
                  Day {s.day} · {s.date}
                </span>
                {s.kind && <span className="rounded-full bg-primary/10 text-primary px-2.5 py-1">{s.kind}</span>}
                <span className="inline-flex items-center gap-1 text-muted">
                  <Clock className="w-3.5 h-3.5" /> {s.duration}
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-dark mt-2">{s.title}</h2>
              <p className="flex items-start gap-1.5 text-sm text-muted mt-2">
                <Users className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {s.moderator && (
                    <>
                      <span className="font-semibold text-dark">Moderator:</span> {s.moderator}
                      <br />
                    </>
                  )}
                  <span className="font-semibold text-dark">Panelists:</span> {s.speakers.join(" · ")}
                </span>
              </p>
            </div>
          </div>

          <aside className="flex flex-col rounded-2xl bg-light border border-border overflow-hidden min-h-[320px]">
            <div className="flex items-center justify-between gap-2 px-4 pt-4">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <Sparkles className="w-4 h-4" /> AI Summary
              </p>
              <button
                onClick={copy}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-2.5 py-1 text-[11px] font-semibold text-muted hover:text-dark"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-secondary" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div role="tablist" className="flex gap-1 mx-4 mt-3 p-1 rounded-full bg-white border border-border">
              {TABS.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={`flex-1 rounded-full px-2 py-1.5 text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-colors ${
                    tab === t ? "bg-primary text-white shadow" : "text-muted hover:text-dark"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto thin-scrollbar px-4 py-4 max-h-[420px]">
              {tab === "Summary" && (
                <div className="space-y-4">
                  <p className="text-sm text-dark/80 leading-relaxed">{s.overview}</p>
                  {s.quote && (
                    <figure className="rounded-xl bg-white border-l-4 border-secondary p-3">
                      <Quote className="w-4 h-4 text-secondary" />
                      <blockquote className="mt-1 text-sm italic text-dark">{s.quote.text}</blockquote>
                      <figcaption className="mt-1 flex items-center gap-2 text-xs text-muted">
                        — {s.quote.by}
                        {s.quote.t != null && <TimeChip t={s.quote.t} onJump={jump} />}
                      </figcaption>
                    </figure>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {s.topics.map((t) => (
                      <button
                        key={t}
                        onClick={() => setQ(t)}
                        className="rounded-full bg-primary/10 text-primary text-[11px] font-semibold px-2.5 py-1 hover:bg-primary/20"
                      >
                        #{t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {tab === "Key Points" && (
                <ol className="space-y-3">
                  {s.keyPoints.map((p, n) => (
                    <li key={p.text} className="flex gap-3 text-sm text-dark/80">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                        {n + 1}
                      </span>
                      <span className="pt-0.5">
                        {p.text} {p.t != null && <TimeChip t={p.t} onJump={jump} />}
                      </span>
                    </li>
                  ))}
                </ol>
              )}

              {tab === "Chapters" &&
                (s.chapters.length ? (
                  <ol className="space-y-4">
                    {s.chapters.map((c, n) => (
                      <li key={c.t}>
                        <button
                          onClick={() => jump(c.t)}
                          className={`w-full flex items-baseline gap-2 text-left text-sm font-semibold hover:text-primary ${
                            start === c.t ? "text-primary" : "text-dark"
                          }`}
                        >
                          <span>
                            {n + 1}. {c.label}
                          </span>
                          <span className="ml-auto font-mono text-xs text-primary">{fmt(c.t)}</span>
                        </button>
                        {c.points?.length > 0 && (
                          <ul className="mt-1.5 space-y-1 border-l-2 border-border ml-1.5 pl-3">
                            {c.points.map((pt) => (
                              <li key={pt.text} className="flex gap-2 text-[13px] text-dark/70">
                                <span className="flex-1">{pt.text}</span>
                                <TimeChip t={pt.t} onJump={jump} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-sm text-muted">No chapters for this session.</p>
                ))}

              {tab === "Transcript" &&
                (transcript === undefined ? (
                  <p className="text-sm text-muted">Loading transcript…</p>
                ) : Array.isArray(transcript) ? (
                  <div>
                    <label className="relative block mb-3">
                      <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={tq}
                        onChange={(e) => setTq(e.target.value)}
                        placeholder="Search transcript"
                        aria-label="Search transcript"
                        className="w-full rounded-full border border-border bg-white pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </label>
                    <ul className="space-y-3">
                      {transcript
                        .filter((l) => !tq || l.text.toLowerCase().includes(tq.toLowerCase()))
                        .map((l) => (
                          <li key={l.t}>
                            <button onClick={() => jump(l.t)} className="group w-full text-left">
                              <span className="font-mono text-xs text-primary group-hover:underline">{fmt(l.t)}</span>
                              <span className="block mt-0.5 text-[13px] text-dark/75 leading-relaxed">
                                <Highlight text={l.text} q={tq} />
                              </span>
                            </button>
                          </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-[10px] text-muted">Auto-generated captions from YouTube; names may be misspelled.</p>
                  </div>
                ) : (
                  <p className="text-sm text-muted">Transcript not available.</p>
                ))}
            </div>

            <p className="px-4 py-2 text-[10px] text-muted border-t border-border bg-white">
              Generated by AI from the session transcript and may contain errors.
            </p>
          </aside>
        </div>
      </section>

      {/* Library */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="flex items-center gap-1.5 text-primary font-semibold tracking-wide uppercase text-xs">
              <ListVideo className="w-4 h-4" /> All sessions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-dark mt-1">Browse the library</h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex gap-1 p-1 rounded-full bg-white border border-border">
              {[0, ...days].map((d) => (
                <button
                  key={d}
                  onClick={() => setDay(d)}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                    day === d ? "bg-dark text-white" : "text-muted hover:text-dark"
                  }`}
                >
                  {d ? `Day ${d}` : "All"}
                </button>
              ))}
            </div>
            <label className="relative">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search sessions, speakers, topics"
                aria-label="Search sessions"
                className="w-full sm:w-72 rounded-full border border-border bg-white pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
          </div>
        </div>

        {list.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((x) => (
              <button
                key={x.i}
                onClick={() => play(x.i)}
                className={`group text-left bg-white rounded-2xl overflow-hidden border transition-all hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  x.i === active ? "border-primary ring-2 ring-primary/20" : "border-border"
                }`}
              >
                <div className="relative aspect-video">
                  <Thumb s={x} className="absolute inset-0 w-full h-full" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all">
                      <Play className="w-5 h-5 fill-primary text-primary ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute bottom-2 right-2 rounded bg-black/75 text-white text-[11px] font-semibold px-1.5 py-0.5">
                    {x.duration}
                  </span>
                  {x.i === active && (
                    <span className="absolute top-2 left-2 rounded-full bg-primary text-white text-[11px] font-bold px-2 py-0.5">
                      Now playing
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold text-secondaryDark uppercase tracking-wide">
                    Day {x.day} · {x.date}
                  </p>
                  <h3 className="font-display font-bold text-dark mt-1 leading-snug line-clamp-2">{x.title}</h3>
                  <p className="text-xs text-muted mt-1 line-clamp-1">{x.speakers.join(" · ")}</p>
                  <p className="text-sm text-dark/70 mt-3 line-clamp-2">
                    <Sparkles className="inline w-3.5 h-3.5 text-primary mr-1 -mt-0.5" />
                    {x.overview}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted py-16">No sessions match your search.</p>
        )}
      </section>
    </>
  );
}
