import fs from "node:fs";
import path from "node:path";
import sessions from "../components/archive/sessions.js";

// Chatbot knowledge from the session archive.
// Summaries go into every prompt (~3k tokens). Full transcripts (~33k tokens) are too big for that,
// so only the passages matching the question are added.
// ponytail: keyword-overlap retrieval; switch to embeddings if answers miss paraphrased questions.

const yt = (id, t = 0) => `https://www.youtube.com/watch?v=${id}${t ? `&t=${t}s` : ""}`;
const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;

const STOP = new Set(
  "about above after again also and any are because been before being both but can could did does doing down during each from further had has have having her here hers him his how into its just more most not now off once only other our ours out over own same she should some such than that the their them then there these they this those through too under until very was were what when where which while who whom why will with would you your yours said session sessions panel talk talked discuss discussed hello thanks thank please tell know want like give show find okay yes".split(" "),
);
export const terms = (text) =>
  [...new Set(text.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/))].filter(
    (w) => w.length > 2 && !STOP.has(w),
  );

export const archiveSummary = sessions
  .map((s) =>
    [
      `### ${s.kind}: ${s.title}`,
      `Day ${s.day}, ${s.date} · ${s.duration} · Video: ${yt(s.youtubeId)}`,
      `Moderator: ${s.moderator}. Panelists: ${s.speakers.join("; ")}.`,
      s.overview,
      "Key points:",
      ...s.keyPoints.map((p) => `- ${p.text} [${mmss(p.t)}](${yt(s.youtubeId, p.t)})`),
      `Chapters: ${s.chapters.map((c) => `${mmss(c.t)} ${c.label}`).join(" | ")}`,
      s.quote ? `Quote (${s.quote.by}): "${s.quote.text}"` : "",
    ].join("\n"),
  )
  .join("\n\n");

const chunks = sessions.flatMap((s) => {
  const file = path.join(process.cwd(), "public/archive/transcripts", `${s.youtubeId}.json`);
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8")).map((r) => ({ ...r, s, words: new Set(terms(r.text)) }));
});

// Top-k transcript passages for a question, scored by how many distinct question terms they contain.
export function retrieve(question, k = 6) {
  const q = terms(question);
  if (!q.length) return [];
  return chunks
    .map((c) => ({ c, score: q.filter((w) => c.words.has(w)).length }))
    .filter((x) => x.score >= Math.min(2, q.length))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map(({ c }) => c);
}

export const formatPassages = (list) =>
  list
    .map((c) => `[${c.s.title} @ ${mmss(c.t)}](${yt(c.s.youtubeId, c.t)}): ${c.text}`)
    .join("\n\n");
