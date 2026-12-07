import Footer from "@/components/global/footer";
import Nev from "@/components/global/nev";
import ArchiveBrowser from "@/components/archive/archiveBrowser";
import sessions from "@/components/archive/sessions";

export const metadata = {
  title: "Archive | IAUP Semi-Annual Meeting 2026",
  description: "Session recordings and AI-generated summaries from the IAUP Semi-Annual Meeting 2026.",
};

const toMin = (d) => d.split(":").map(Number).reduce((a, n) => a * 60 + n, 0) / 60;

export default function ArchivePage() {
  const hours = Math.round(sessions.reduce((a, s) => a + toMin(s.duration), 0) / 60);
  const stats = [
    { n: sessions.length, label: "Sessions" },
    { n: hours, label: "Hours of content" },
    { n: new Set(sessions.flatMap((s) => [...s.speakers, s.moderator])).size, label: "Speakers" },
    { n: new Set(sessions.flatMap((s) => s.topics)).size, label: "Topics" },
  ];

  return (
    <>
      <Nev />
      <main className="bg-light">
        <header className="relative overflow-hidden bg-slate-950 text-white pt-32 sm:pt-40 pb-32">
          <div className="absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-primary/40 blur-3xl" />
          <div className="absolute -bottom-40 right-0 w-[32rem] h-[32rem] rounded-full bg-secondary/25 blur-3xl" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest backdrop-blur">
              <span className="w-2 h-2 rounded-full bg-secondary" /> Archive · Dhaka 2026
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold mt-5 tracking-tight max-w-3xl">
              Every session,{" "}
              <span className="bg-linear-to-r from-amber-200 via-white to-secondary bg-clip-text text-transparent">
                on demand.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-slate-300 text-lg">
              Rewatch the IAUP Semi-Annual Meeting 2026, with AI-generated summaries, key points and chapters for each
              session.
            </p>
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur px-4 py-3">
                  <dt className="text-xs text-slate-400">{s.label}</dt>
                  <dd className="font-display text-2xl font-bold">{s.n}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <ArchiveBrowser sessions={sessions} />
      </main>
      <Footer />
    </>
  );
}
