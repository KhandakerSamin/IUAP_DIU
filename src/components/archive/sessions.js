// Archive data. One object per YouTube video.
// youtubeId = the part after "v=" (or after youtu.be/). Empty = placeholder (mockup).
// chapters[].t = seconds into the video.
// ponytail: plain JS file; move to JSON/DB if non-devs need to edit it.

const sessions = [
  {
    youtubeId: "",
    day: 1,
    date: "19 Nov 2026",
    duration: "48:12",
    title: "Opening Ceremony & Welcome Address",
    speakers: ["Chair, IAUP", "Chairman, Board of Trustees, DIU"],
    topics: ["Opening", "Leadership", "Global Partnerships"],
    overview:
      "Placeholder summary. The opening session welcomed university presidents from across the world to Dhaka, framed the meeting's theme, and outlined the agenda for the days ahead.",
    keyPoints: [
      { text: "Placeholder key point one drawn from the transcript.", t: 420 },
      { text: "Placeholder key point two drawn from the transcript.", t: 840 },
      { text: "Placeholder key point three drawn from the transcript.", t: 1260 },
    ],
    chapters: [
      { t: 0, label: "Arrival of guests" },
      { t: 312, label: "National anthem & recitation" },
      {
        t: 640,
        label: "Welcome address",
        points: [
          { text: "Placeholder point inside this chapter.", t: 702 },
          { text: "Another placeholder point inside this chapter.", t: 1015 },
        ],
      },
      { t: 1580, label: "Address by IAUP Chair" },
      { t: 2620, label: "Vote of thanks" },
    ],
    quote: { text: "Placeholder quote pulled from the transcript.", by: "Chair, IAUP", t: 1720 },
    // Optional. Filled from the YouTube captions.
    transcript: [
      { t: 0, speaker: "Host", text: "Placeholder transcript line. Good morning and welcome to Dhaka." },
      { t: 15, speaker: "Host", text: "Placeholder transcript line about the agenda for the meeting." },
      { t: 640, speaker: "Chairman, DIU", text: "Placeholder transcript line from the welcome address." },
      { t: 1580, speaker: "Chair, IAUP", text: "Placeholder transcript line on global partnerships in higher education." },
    ],
  },
  {
    youtubeId: "",
    day: 1,
    date: "19 Nov 2026",
    duration: "1:12:40",
    title: "Panel: The Future of Higher Education in the Global South",
    speakers: ["Panel of university presidents"],
    topics: ["Access", "Funding", "Policy"],
    overview:
      "Placeholder summary. Panelists discussed access, sustainable funding, and how technology can widen participation in higher education across developing nations.",
    keyPoints: [
      { text: "Placeholder key point one drawn from the transcript.", t: 420 },
      { text: "Placeholder key point two drawn from the transcript.", t: 840 },
    ],
    chapters: [
      { t: 0, label: "Moderator introduction" },
      { t: 540, label: "Opening remarks by panelists" },
      { t: 2400, label: "Open discussion" },
      { t: 3700, label: "Audience Q&A" },
    ],
    quote: { text: "Placeholder quote pulled from the transcript.", by: "Panelist" },
  },
  {
    youtubeId: "",
    day: 2,
    date: "20 Nov 2026",
    duration: "52:05",
    title: "Keynote: AI and the University of Tomorrow",
    speakers: ["Keynote speaker"],
    topics: ["AI", "Teaching", "Research"],
    overview:
      "Placeholder summary. The keynote examined how AI is reshaping teaching, research and administration, and what university leaders should be doing now.",
    keyPoints: [
      { text: "Placeholder key point one drawn from the transcript.", t: 420 },
      { text: "Placeholder key point two drawn from the transcript.", t: 840 },
      { text: "Placeholder key point three drawn from the transcript.", t: 1260 },
    ],
    chapters: [
      { t: 0, label: "Introduction" },
      { t: 900, label: "AI in the classroom" },
      { t: 2100, label: "Research & integrity" },
      { t: 2900, label: "Q&A" },
    ],
    quote: null,
  },
  {
    youtubeId: "",
    day: 2,
    date: "20 Nov 2026",
    duration: "1:05:30",
    title: "Roundtable: Internationalisation & Student Mobility",
    speakers: ["IAUP members"],
    topics: ["Mobility", "Collaboration"],
    overview:
      "Placeholder summary. Members shared models for exchange programmes, joint degrees and credit transfer between institutions.",
    keyPoints: [{ text: "Placeholder key point one drawn from the transcript.", t: 420 }],
    chapters: [],
    quote: null,
  },
  {
    youtubeId: "",
    day: 3,
    date: "21 Nov 2026",
    duration: "38:44",
    title: "Closing Session & Dhaka Declaration",
    speakers: ["IAUP Executive Committee"],
    topics: ["Closing", "Declaration"],
    overview:
      "Placeholder summary. The closing session summarised the outcomes of the meeting and presented the joint declaration.",
    keyPoints: [{ text: "Placeholder key point one drawn from the transcript.", t: 420 }],
    chapters: [],
    quote: null,
  },
];

export default sessions;
