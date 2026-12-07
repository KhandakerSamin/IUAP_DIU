"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

const VIDEOS = [
  {
    id: "9-DHd6--JV4",
    tag: "Inauguration · 20 Nov",
    title: "Inauguration Ceremony: A Historic First for South Asia",
    blurb:
      "More than 200 global higher-education leaders gathered in Dhaka as the IAUP Semi-Annual Meeting was held in South Asia for the first time.",
    duration: "2:01",
  },
  {
    id: "cl4rlIQBNic",
    tag: "Inauguration · 20 Nov",
    title: "Inauguration Ceremony Highlights",
    blurb: "Moments from the opening of the IAUP Semi-Annual Meeting 2026, hosted by Daffodil International University.",
    duration: "2:07",
  },
  {
    id: "YqKeWLqsPdA",
    tag: "Day 3 · 21 Nov",
    title: "Day 3 Highlights at Daffodil Smart City",
    blurb:
      "Guard of Honour, the Oitijjher Haat showcasing Bangladesh's 64 districts, campus visits, and the signing of 130+ MoUs.",
    duration: "2:16",
  },
];

const thumb = (id, q = "maxresdefault") => `https://i.ytimg.com/vi/${id}/${q}.jpg`;

export default function HighlightsSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const v = VIDEOS[active];

  const pick = (i) => {
    setActive(i);
    setPlaying(true);
  };

  return (
    <section id="highlights" className="relative overflow-hidden bg-slate-950 py-24 lg:py-28 text-white">
      <div className="pointer-events-none absolute -top-40 -left-32 h-[30rem] w-[30rem] rounded-full bg-primary/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-[30rem] w-[30rem] rounded-full bg-secondary/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="mb-3 inline-block text-sm font-bold uppercase tracking-wider text-secondary">
              Event Highlights
            </span>
            <h2 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Relive{" "}
              <span className="bg-linear-to-r from-amber-200 via-white to-secondary bg-clip-text text-transparent">
                Dhaka 2026
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">
              Three days, global university leaders, and a first for South Asia. Watch the moments that defined the
              meeting.
            </p>
          </div>
          <Link
            href="/archive"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/20 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white hover:text-dark md:self-auto"
          >
            Watch full sessions
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="reveal grid gap-5 lg:grid-cols-[2fr_1fr]">
          {/* Featured */}
          <div className="overflow-hidden rounded-3xl bg-black ring-1 ring-white/10">
            <div className="relative aspect-video">
              {playing ? (
                <iframe
                  key={v.id}
                  src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                  title={v.title}
                  className="absolute inset-0 h-full w-full border-0"
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                // ponytail: thumbnail facade, the YouTube iframe (~1 MB) loads only on click
                <button onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play ${v.title}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumb(v.id)}
                    onError={(e) => (e.currentTarget.src = thumb(v.id, "hqdefault"))}
                    alt=""
                    className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />
                  <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-2xl transition group-hover:scale-110">
                    <Play className="ml-1 h-8 w-8 fill-primary text-primary" />
                  </span>
                  <span className="absolute bottom-0 left-0 right-0 p-5 text-left sm:p-7">
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary">{v.tag}</span>
                    <span className="mt-1 block font-display text-xl font-bold sm:text-3xl">{v.title}</span>
                    <span className="mt-2 hidden max-w-2xl text-sm text-slate-300 sm:block">{v.blurb}</span>
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Playlist */}
          <ul className="flex flex-col gap-3">
            {VIDEOS.map((x, i) => (
              <li key={x.id}>
                <button
                  onClick={() => pick(i)}
                  className={`group flex w-full gap-4 rounded-2xl p-3 text-left transition ${
                    i === active ? "bg-white/15 ring-1 ring-white/30" : "bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <span className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-xl sm:w-40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumb(x.id, "mqdefault")} alt="" loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold">
                      {x.duration}
                    </span>
                    {i === active && playing && (
                      <span className="absolute left-1 top-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold">
                        Playing
                      </span>
                    )}
                  </span>
                  <span className="min-w-0 py-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-secondary">{x.tag}</span>
                    <span className="mt-1 block font-display text-sm font-bold leading-snug sm:text-base">{x.title}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
