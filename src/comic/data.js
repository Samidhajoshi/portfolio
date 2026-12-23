// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  text, links or photos — the components only render it.
// ─────────────────────────────────────────────────────────────
import profilePhoto from "../assets/images/profile.webp";
import knightBadge from "../assets/images/leetcode-knight.webp";
import finalePhoto from "../assets/images/finale-comic.webp";
import coverPhoto from "../assets/images/cover-photo.webp";
import labPhoto from "../assets/images/lab-photo.webp";
import awsCloudQuest from "../assets/images/aws-cloud-quest.webp";
import awsCloudEssentials from "../assets/images/aws-cloud-essentials.webp";
import awsNetworkingCore from "../assets/images/aws-networking-core.webp";
import awsWellArchitected from "../assets/images/aws-well-architected.webp";

// Photo slots. Set a slot to an imported image to fill it;
// `null` renders a "photo goes here" comic placeholder.
//   import origin from "../assets/images/my-photo.jpg";
//   origin: origin,
export const PHOTOS = {
  cover: coverPhoto,
  origin: profilePhoto, // Origin-story panel (About)
  lab: labPhoto, // "At the keyboard" panel (Powers)
  finale: finalePhoto, // "To be continued" panel
};

export const GITHUB = "https://github.com/Samidhajoshi";
export const LINKEDIN = "https://www.linkedin.com/in/samidha-joshi-45242631b/";
export const LEETCODE = "https://leetcode.com/u/samidhajoshi_/";

export const CHAPTERS = [
  { id: "cover", label: "Cover" },
  { id: "origin", label: "Origin" },
  { id: "powers", label: "Powers" },
  { id: "adventures", label: "Adventures" },
  { id: "hall-of-fame", label: "Hall of Fame" },
  { id: "finale", label: "Next Issue" },
];

export const ORIGIN_PANELS = [
  {
    caption: "Somewhere in Dehradun…",
    text: "…a Computer Science student at Graphic Era University (B.Tech CSE, 2024–2028) was about to discover a strange power.",
  },
  {
    caption: "The radioactive bug bite…",
    text: "…turned out to be an actual bug. In production. Samidha squashed it — and has been building ever since.",
    sfx: "BZZT!",
  },
  {
    caption: "Now, by day…",
    text: "…algorithms, operating systems and databases. By night: shipping full-stack apps and training models.",
  },
];

export const POWERS = [
  {
    id: "fullstack",
    name: "Full Stack Sense",
    sfx: "THWIP!",
    tagline: "Spins web apps from database to UI.",
    detail:
      "Designs REST APIs, wires up auth, models data and builds responsive React front-ends — end to end.",
    gear: ["React", "Spring Boot", "Node.js", "Express", "MySQL", "MongoDB", "JWT", "WebSockets"],
  },
  {
    id: "aiml",
    name: "AI / ML Vision",
    sfx: "ZAP!",
    tagline: "Teaches machines to see, read and decide.",
    detail:
      "Builds ML pipelines and LLM-powered tools — from computer vision to agents that reason over code and data.",
    gear: ["Python", "FastAPI", "OpenCV", "Machine Learning", "LLM APIs", "Groq"],
  },
  {
    id: "dsa",
    name: "Algorithmic Instinct",
    sfx: "KAPOW!",
    tagline: "Spots the optimal path before the villain does.",
    detail:
      "Breaks problems down into the right data structure and algorithm — sharpened in LeetCode contests all the way to the Knight badge.",
    gear: ["C++", "Arrays & Strings", "Trees & Graphs", "Dynamic Programming", "Greedy", "Backtracking"],
  },
];

export const PROJECT_TABS = [
  { id: "fullstack", label: "Full Stack", sfx: "BAM!" },
  { id: "aiml", label: "AI / ML", sfx: "ZAP!" },
  { id: "course", label: "Course Missions", sfx: "POW!" },
];

export const PROJECTS = [
  {
    id: "brofessor",
    tab: "fullstack",
    issue: 1,
    name: "Brofessor",
    tagline: "AI-powered peer learning platform",
    description:
      "Trade skills, get matched with compatible learners, schedule live sessions and chat in real time.",
    tech: ["Java", "Spring Boot", "React", "MySQL", "WebSockets", "JWT"],
    github: "https://github.com/Samidhajoshi/BroFessor",
    demo: "https://bro-fessor.vercel.app/",
  },
  {
    id: "lilac",
    tab: "fullstack",
    issue: 2,
    name: "LILAC",
    tagline: "Smart journaling app",
    description:
      "Mood tracking, gratitude prompts, goals, habits and encrypted entries with a cute companion experience.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Google OAuth"],
    github: "https://github.com/Samidhajoshi/Lilac-Smart-Journalling-app",
    demo: "https://lilac-smart-journalling-app.vercel.app/",
  },
  {
    id: "bitez",
    tab: "fullstack",
    issue: 3,
    name: "Bitez",
    tagline: "Food delivery application",
    description: "Browse restaurants, place orders and track deliveries — built across the full stack.",
    tech: ["React", "Spring Boot", "MySQL"],
    github: "https://github.com/Samidhajoshi/Bytez-Food-Delivery-Application",
    demo: "",
  },
  {
    id: "revenue-recover-ai",
    tab: "aiml",
    issue: 4,
    name: "Revenue Recover AI",
    tagline: "Autonomous revenue recovery system",
    description:
      "Analyzes failed payments, evaluates recovery strategies and generates personalized recovery messages with risk analysis.",
    tech: ["React", "Spring Boot", "FastAPI", "Python", "MySQL", "Groq"],
    github: "https://github.com/Samidhajoshi/Revenue_Recover_AI",
    demo: "https://revenue-recover-ai.vercel.app/",
  },
  {
    id: "repo-scout",
    tab: "aiml",
    issue: 5,
    name: "Repo Scout",
    tagline: "GitHub repository finder",
    description: "Finds and makes sense of GitHub repositories faster, using AI to surface what matters.",
    tech: ["Python", "AI / ML"],
    github: "https://github.com/Samidhajoshi/RepoScout",
    demo: "",
  },
  {
    id: "purr-and-prose",
    tab: "aiml",
    issue: 6,
    name: "Purr & Prose",
    tagline: "AI-powered book recommendations",
    description:
      "A hybrid recommender (content similarity, preferences, reading history, reading level) that explains every pick, plus ML-estimated reading levels and a cat-librarian guide.",
    tech: ["React", "Spring Boot", "FastAPI", "scikit-learn", "MySQL"],
    github: "https://github.com/Samidhajoshi/Purr_and_Prose",
    demo: "",
  },
  {
    id: "ds-chatbot",
    tab: "course",
    course: "Data Structures",
    issue: 7,
    name: "DS Chatbot",
    tagline: "A chatbot that explains data structures",
    description: "Answers questions and explains Data Structures concepts — built as the DSA course project.",
    tech: ["Python"],
    github: "https://github.com/Samidhajoshi/Data-Structures-chatbot",
    demo: "",
  },
  {
    id: "crosssolve",
    tab: "course",
    course: "Design & Analysis of Algorithms",
    issue: 8,
    name: "CrossSolve",
    tagline: "Crossword generator & solver",
    description: "Generates and solves crossword puzzles in C++ — built as the DAA course project.",
    tech: ["C++", "Backtracking"],
    github: "https://github.com/Samidhajoshi/CrossSolve-Crossword-Puzzle",
    demo: "",
  },
  {
    id: "numa",
    tab: "course",
    course: "Operating Systems",
    issue: 9,
    name: "NUMA Simulator",
    tagline: "NUMA page placement for DB workloads",
    description:
      "Simulates a multi-node NUMA system running database workloads and compares page-placement strategies on local vs remote accesses, CPU and memory utilization, and execution cost.",
    tech: ["C++", "React", "SQLite"],
    github: "https://github.com/Samidhajoshi/Numa_aware_adaptive_scheduler",
    demo: "",
  },
];

export const BADGES = [
  {
    id: "knight",
    title: "LeetCode Knight",
    by: "LeetCode",
    image: knightBadge,
    blurb: "Earned the Knight rank in LeetCode contests.",
    link: LEETCODE,
  },
  {
    id: "aws-cloud-quest",
    title: "Cloud Quest: Cloud Practitioner",
    by: "AWS · Credly",
    image: awsCloudQuest,
    plain: true,
    blurb: "Hands-on cloud solution building with compute, networking, database and security services.",
    link: "https://www.credly.com/badges/6c0c4a5c-5862-4c3b-8894-94756e79e778/public_url",
  },
  {
    id: "aws-cloud-essentials",
    title: "Knowledge: Cloud Essentials",
    by: "AWS · Credly",
    image: awsCloudEssentials,
    plain: true,
    blurb: "Foundational AWS Cloud concepts: compute, storage, networking, databases, security and pricing.",
    link: "https://www.credly.com/badges/37db4040-e068-4c47-b83d-407ddc91656a/public_url",
  },
  {
    id: "aws-networking-core",
    title: "Knowledge: Networking Core",
    by: "AWS · Credly",
    image: awsNetworkingCore,
    plain: true,
    blurb: "AWS networking with Amazon VPC, AWS Cloud WAN and Amazon Route 53.",
    link: "https://www.credly.com/badges/11836465-c8b3-408d-8669-62bc428068cc/public_url",
  },
  {
    id: "aws-well-architected",
    title: "Well-Architected Proficient",
    by: "AWS · Credly",
    image: awsWellArchitected,
    plain: true,
    blurb: "Cloud architecture best practices and Well-Architected reviews.",
    link: "https://www.credly.com/badges/ce1a61f3-5bf7-418b-9c0a-a0a71d91e362/public_url",
  },
];

export const HACKATHONS = [
  {
    id: "cfg",
    name: "Code for Good",
    org: "JPMorgan Chase & Co.",
    result: "Selected Participant",
    sfx: "KAPOW!",
  },
  {
    id: "amazon-ml",
    name: "Amazon ML Challenge",
    org: "Amazon",
    result: "Top 1000 Team",
    sfx: "WHAM!",
  },
  {
    id: "winter-hacks",
    name: "Winter Hacks",
    org: "WeMakeDevs",
    result: "Participant",
    sfx: "BOOM!",
  },
];
