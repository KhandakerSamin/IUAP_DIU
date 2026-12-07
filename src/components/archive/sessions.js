// Archive data. One object per YouTube video.
// youtubeId = the part after "v=" (or after youtu.be/).
// Every `t` = seconds into the video. Transcripts live in public/archive/transcripts/<youtubeId>.json
// (auto-generated YouTube captions) and are fetched only when the Transcript tab is opened.
// Summaries below were written from those transcripts.
// ponytail: plain JS file; move to JSON/DB if non-devs need to edit it.

const sessions = [
  {
    youtubeId: "fLhkKcs5iJw",
    day: 2,
    date: "20 Nov 2026",
    duration: "44:57",
    title: "The Future of Universities: From Traditional Institutions to AI-Native Ecosystems",
    kind: "Global Leaders Dialogue",
    moderator: "Dr. Fernando León-García",
    speakers: [
      "Prof. Dr. Abdul Hannan Chowdhury",
      "Dr. Assylbek Kozhakhmetov",
      "Prof. Dr. Kakha Shengelia",
      "Mr. Brent White",
      "The British University in Egypt",
    ],
    topics: ["AI-Native", "Curriculum", "Governance", "Recruitment", "Research"],
    overview:
      "Leaders from Bangladesh, Kazakhstan, Georgia, the United States and Egypt shared how their universities are moving from traditional models to AI-native ones, across curriculum, teaching, governance, student recruitment and research. Every panelist returned to the same caution: AI should free people up for higher-value work, while human judgment, creativity and trust stay at the centre.",
    keyPoints: [
      {
        text: "Every graduate, in every discipline, should leave with AI skills. Universities must also guard against a digital divide and against AI eroding students' creativity and critical thinking.",
        t: 254,
      },
      {
        text: "Almaty Management University is becoming a 'relational university': each programme has a stable core describing the graduate it wants, plus flexible real-world projects with partners. If AI can do an assignment, they change the assignment rather than punish the student.",
        t: 529,
      },
      {
        text: "Caucasus University is piloting AI–professor co-teaching in classes and using AI across university management, with results described as 'phenomenal'.",
        t: 724,
      },
      {
        text: "Golden Gate University aims to be the first AI-native, multilingual global university and grew from about 4,000 to 41,000 students in under a year, supporting faculty with AI tools and teaching assistants.",
        t: 1123,
      },
      {
        text: "About 20–25% of Golden Gate's students refused to talk to an AI phone agent, so the AI was moved behind the scenes to coach human staff answering the calls.",
        t: 969,
      },
      {
        text: "The British University in Egypt's AI-enhanced recruitment logged around 50,000 new contacts and 282,000 engagements from January to October, its best recruitment year yet, with humans still handling the complex questions.",
        t: 2043,
      },
      {
        text: "Best practice is to 'fail fast': early AI grading was too harsh on students, which showed the need for human judgment and experience in the loop.",
        t: 1766,
      },
      {
        text: "North South University uses AI in funded research: tidal-surge prediction for the Bay of Bengal, cancer detection with two Dhaka hospitals, and traffic modelling for Dhaka.",
        t: 2315,
      },
    ],
    chapters: [
      { t: 0, label: "Introductions" },
      {
        t: 101,
        label: "AI, quality assurance and the human role",
        points: [
          { text: "AI education for every student, regardless of discipline", t: 254 },
          { text: "Protecting creativity and critical thinking", t: 345 },
        ],
      },
      {
        t: 437,
        label: "AI and curriculum: the relational university",
        points: [
          { text: "Stable programme goals, flexible real-world projects", t: 529 },
          { text: "AI takes routine faculty work; saved time goes back to students", t: 626 },
        ],
      },
      { t: 692, label: "Changing mindsets: AI–professor co-teaching" },
      {
        t: 785,
        label: "Governance and breaking down silos",
        points: [
          { text: "Leadership: strategy and the real economics of AI", t: 909 },
          { text: "The human element: AI behind the scenes", t: 969 },
          { text: "Compliance and keeping student data in-house", t: 1030 },
          { text: "Scaling from 4,000 to 41,000 students", t: 1123 },
        ],
      },
      { t: 1184, label: "Transnational education and digital governance" },
      {
        t: 1459,
        label: "Best practices from each university",
        points: [
          { text: "Global Impact Collaboratory with Lehigh University", t: 1583 },
          { text: "Fail fast: lessons from AI grading", t: 1766 },
          { text: "AI-enhanced student recruitment", t: 1889 },
          { text: "AI in research at North South University", t: 2315 },
        ],
      },
      { t: 2621, label: "Closing remarks" },
    ],
    quote: {
      text: "Technology scales information; only a university can scale trust.",
      by: "Dr. Assylbek Kozhakhmetov",
      t: 520,
    },
  },
  {
    youtubeId: "WxPka8-cy90",
    day: 2,
    date: "20 Nov 2026",
    duration: "43:47",
    title: "Building Entrepreneurial Universities for Sustainable Economic Growth",
    kind: "Panel 1",
    moderator: "Prof. Dr. Farid A. Sobhani",
    speakers: [
      "Dr. Shawn Chen",
      "Mr. Asish Thakur",
      "Mr. Clinton Swaine",
      "Prof. Dr. Juan Fernando Galván Reula",
    ],
    topics: ["Entrepreneurship", "Startups", "Lifelong Learning", "Experiential Learning", "AI"],
    overview:
      "Panelists from Spain, China, the United States and Nepal discussed how universities can produce job creators, not just job seekers. Their approaches ranged from lifelong learning and dedicated entrepreneurship schools to AI-powered student startups, game-based training, and making every class end in a practical skill.",
    keyPoints: [
      {
        text: "At the University of Alcalá, lifelong learning and R&D projects with public and private partners bring in about 22% of the annual budget. Its school for entrepreneurship serves students from every discipline as well as people without a degree.",
        t: 281,
      },
      {
        text: "Sias University has run innovation and entrepreneurship since 2000; its graduates have taken more than 10 companies to IPO. Since 2023 every student learns AI and vibe coding, and even first-year students are launching startups.",
        t: 627,
      },
      {
        text: "Frontier Trainings uses game-based, experiential learning and is building an inter-university competition, described as a 'FIFA World Cup for academia', where students show leadership, teamwork and negotiation under pressure.",
        t: 907,
      },
      {
        text: "Ideas alone are not enough. Universities need to give students room to implement, test and even fail with their ideas.",
        t: 1311,
      },
      {
        text: "At Embark College, every 1.5-hour class must produce a practical skill. Students borrow from the college to make and sell real products at a public market, and a 'Beyond Profit' course teaches sustainability.",
        t: 1529,
      },
      {
        text: "Spain's 'industrial doctorate' (since 2011) lets doctoral candidates be employed by industry while writing their dissertation, building university–industry alliances.",
        t: 2183,
      },
      {
        text: "Closing message: if every graduate looks for a job, who will create them? Universities must also produce job creators.",
        t: 2566,
      },
    ],
    chapters: [
      { t: 0, label: "Introductions" },
      {
        t: 93,
        label: "Do entrepreneurs need a university degree?",
        points: [{ text: "Lifelong learning at the University of Alcalá", t: 216 }],
      },
      { t: 470, label: "How universities can fuel economic growth" },
      { t: 784, label: "Taking entrepreneurship beyond the business school" },
      { t: 1157, label: "Turning student ideas into real ventures" },
      {
        t: 1466,
        label: "Flagship initiatives at Embark College",
        points: [
          { text: "Skill mapping for every class", t: 1529 },
          { text: "Business simulations and the public market project", t: 1591 },
          { text: "The 'Beyond Profit' course", t: 1651 },
        ],
      },
      { t: 1714, label: "Training programmes for entrepreneurs" },
      { t: 1867, label: "AI and vibe coding at Sias University" },
      { t: 2150, label: "Industrial doctorates and the school for entrepreneurship" },
      { t: 2536, label: "Closing: job creators, not job seekers" },
    ],
    quote: {
      text: "Education which does not lead to either employment or self-employment, which is entrepreneurship, is of no use.",
      by: "Mr. Asish Thakur",
      t: 1235,
    },
  },
  {
    youtubeId: "GjLHETFgJKc",
    day: 2,
    date: "20 Nov 2026",
    duration: "45:20",
    title: "Transforming Higher Education to Empower Women in an AI-Driven World",
    kind: "Panel 2",
    moderator: "Dr. Devorah Lieberman",
    speakers: [
      "Ms. Gariasi Dutta",
      "Dr. Ebru Canan-Sokullu",
      "Dr. Narimane Hadjhamou",
      "Ms. Labiba Abdullah",
      "Ms. Hanife Irem Kabakçı",
      "Ms. Samiha Khan",
    ],
    topics: ["Gender Equity", "Women in STEM", "Leadership", "AI Bias", "Mentorship"],
    overview:
      "Women leaders from India, the United Nations, the UAE, Bangladesh and Turkey asked why women's strong presence among students and faculty is not reaching senior leadership, and how AI can amplify gender bias if left unchecked. They proposed scholarships, structured mentorship, representation targets, family-friendly policies and accountability, and stressed that empowering women is everyone's job, men included.",
    keyPoints: [
      {
        text: "Support women throughout their studies, not just at admission: scholarships through to internships and placements, seed and innovation grants, and an annual gender-outcome audit.",
        t: 282,
      },
      {
        text: "Only about 35% of women graduates are in STEM. The gaps: women as producers (not just users) of AI, women in STEM overall, and women in top leadership.",
        t: 528,
      },
      {
        text: "A study with UNESCO found AI language models link women to domestic roles and men to high-status jobs. Ethics and gender equity have to be taught to people and to AI.",
        t: 655,
      },
      {
        text: "In the Arab region 56% of STEM students are women, yet the UAE has only two women presidents among 100+ universities.",
        t: 930,
      },
      {
        text: "An MIT/Harvard study found four major AI models advised higher salaries for men than women (by up to $5,820), a reason to keep human oversight on AI-assisted hiring.",
        t: 1088,
      },
      {
        text: "In Bangladesh, women hold under 4% of vice-chancellor posts. Proposals: at least 30% women on councils and hiring/promotion committees, audited selection, on-campus childcare, and protected careers after maternity leave.",
        t: 1278,
      },
      {
        text: "EURAS will run an AI and leadership accelerator for member universities and launch a Global Women in AI Research and Innovation Network in Istanbul in April 2027.",
        t: 1682,
      },
      {
        text: "Equity, capital and accountability: women should lead labs and patents, women-led teams need dedicated funding, and boards must answer for low female representation.",
        t: 2024,
      },
    ],
    chapters: [
      { t: 0, label: "Opening: empowering women is everyone's job" },
      { t: 98, label: "Scholarships and support ecosystems for women in AI" },
      { t: 437, label: "Mentorship, gender equity and ethical AI" },
      {
        t: 874,
        label: "From education to leadership, and AI bias",
        points: [{ text: "Study: AI advice reinforces traditional gender roles", t: 1057 }],
      },
      { t: 1182, label: "Governance reforms from the boardroom" },
      { t: 1526, label: "Alliances and leadership pipelines across regions" },
      { t: 1929, label: "From tech users to tech founders" },
      { t: 2177, label: "Lightning round: one piece of advice each" },
      { t: 2490, label: "Moderator's story and close" },
    ],
    quote: {
      text: "Technology learns from us. AI is created by us. All the inputs we give to AI will return to us.",
      by: "Dr. Ebru Canan-Sokullu",
      t: 686,
    },
  },
  {
    youtubeId: "_MQhjP90bKU",
    day: 2,
    date: "20 Nov 2026",
    duration: "42:01",
    title: "Sustainable Universities for a Sustainable Planet",
    kind: "Panel 3",
    moderator: "Dr. Dan Kulmala",
    speakers: [
      "Dr. Tomás Morales",
      "Ms. Lamiya Morshed",
      "Dr. Partha Sharathi Mallick",
      "Prof. Dr. Danilo Alterado",
      "Dr. Mohammed Nabil Benchekroun",
    ],
    topics: ["Sustainability", "SDGs", "Social Business", "Green Campus", "Community"],
    overview:
      "Panelists from the United States, Bangladesh, India, the Philippines and Morocco looked at sustainability on campus, with students and through partnerships. Examples ran from solar farms and biomass heating to social business, SDG-linked curricula and learning from indigenous knowledge, with a shared call for intentional plans and measurable goals.",
    keyPoints: [
      {
        text: "Presidents should lead by example (high-certification buildings, solar, electric vehicles) and build sustainability into teaching and faculty rewards.",
        t: 193,
      },
      {
        text: "Grameen Bank, now 50 years old, has lent $43 billion in collateral-free loans to more than 10 million people, 97% of them women, with a 98% repayment rate.",
        t: 508,
      },
      {
        text: "116 universities in 40 countries run Yunus Social Business Centres. A new Grameen University opens in January, built around the 'three zeros': zero net carbon, zero wealth concentration and zero unemployment.",
        t: 632,
      },
      {
        text: "VIT links every student project and course to the SDGs, ranks 5th in India in the QS sustainability ranking, and solves campus problems with student-built technology from 72-hour hackathons.",
        t: 884,
      },
      {
        text: "Sustainability is an ethical imperative, a democratic project and a decolonial one, which means learning again from indigenous peoples.",
        t: 1321,
      },
      {
        text: "Al Akhawayn University switched from diesel to biomass heating, recycles wastewater for irrigation in arid Morocco, and runs two community centres that support local enterprises.",
        t: 1695,
      },
      {
        text: "Two words to take away: intentionality (a plan with measurable goals) and assessment.",
        t: 2440,
      },
    ],
    chapters: [
      { t: 0, label: "Framing: campus, students and partnerships" },
      { t: 97, label: "Leading by example on campus" },
      {
        t: 353,
        label: "Social business and a world of three zeros",
        points: [
          { text: "50 years of Grameen Bank", t: 414 },
          { text: "Yunus Social Business Centres in universities", t: 632 },
          { text: "Grameen University", t: 760 },
        ],
      },
      { t: 851, label: "Linking everything to the SDGs" },
      { t: 1100, label: "Ethical, democratic and decolonial sustainability" },
      { t: 1598, label: "Green campus and community centres in Morocco" },
      { t: 2040, label: "Final thoughts from each panelist" },
    ],
    quote: {
      text: "Academia cannot remain separate from the rest of the world.",
      by: "Ms. Lamiya Morshed",
      t: 835,
    },
  },
];

export default sessions;
