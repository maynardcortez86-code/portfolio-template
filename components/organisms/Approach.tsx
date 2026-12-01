const steps = [
  {
    n: "01",
    title: "Story",
    text: "Start with the script and the point of view, before any footage.",
  },
  {
    n: "02",
    title: "Edit",
    text: "Cut it in Premiere Pro, DaVinci Resolve or CapCut. Always captioned.",
  },
  {
    n: "03",
    title: "Automate",
    text: "Build the repeatable parts in n8n, Zapier or Make, and find leads with Apollo and Google Maps.",
  },
  {
    n: "04",
    title: "Review",
    text: "Check everything by hand before anything goes out.",
  },
];

export default function Approach() {
  return (
    <div id="Approach" className="border-y border-gray bg-[#0A0B0D] px-4 py-14 md:py-32">
      <h2>How I work</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.n} className="border-t border-gray pt-4">
            <p className="text-sm uppercase text-accent">{s.n}</p>
            <p className="pb-2 pt-3 text-3xl font-medium">
              {s.title}
            </p>
            <p className="text-base text-muted">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
