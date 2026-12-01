export type Category = "Video" | "Story" | "Automation";

// Placeholder entries. Replace each with a real piece:
// title, desc (one line), tools, and href (link to the video, script or demo).
export const cards: {
  category: Category;
  title: string;
  desc: string;
  tools: string;
  href: string;
}[] = [
  {
    category: "Video",
    title: "Personal video edit 01",
    desc: "A personal edit. Details coming soon.",
    tools: "Premiere Pro",
    href: "",
  },
  {
    category: "Video",
    title: "Personal video edit 02",
    desc: "A personal edit. Details coming soon.",
    tools: "DaVinci Resolve",
    href: "",
  },
  {
    category: "Story",
    title: "Script and storytelling sample 01",
    desc: "A script or story sample. Details coming soon.",
    tools: "Script",
    href: "",
  },
  {
    category: "Story",
    title: "Script and storytelling sample 02",
    desc: "A script or story sample. Details coming soon.",
    tools: "Script",
    href: "",
  },
  {
    category: "Automation",
    title: "Automation demo 01",
    desc: "A workflow demo on dummy data. Details coming soon.",
    tools: "n8n",
    href: "",
  },
  {
    category: "Automation",
    title: "Automation demo 02",
    desc: "A workflow demo on dummy data. Details coming soon.",
    tools: "n8n",
    href: "",
  },
];
