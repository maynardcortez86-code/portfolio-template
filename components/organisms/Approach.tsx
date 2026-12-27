const steps = [
  {
    n: "01",
    title: "Brief",
    text: "I find out what you need: a list of leads, a video, or a workflow.",
  },
  {
    n: "02",
    title: "Plan",
    text: "I map the target customer, the script, or the workflow steps before building anything.",
  },
  {
    n: "03",
    title: "Build",
    text: "Source leads with Apollo and Google Maps. Edit in Premiere Pro, DaVinci Resolve or CapCut, always captioned. Automate in n8n, Zapier or Make.",
  },
  {
    n: "04",
    title: "Review",
    text: "I check every output by hand before it goes to you.",
  },
];

export default function Approach() {
  return (
    <div id="Approach" className="border-y border-gray bg-[#D9EAFB] px-4 py-14 md:py-32">
      <h2>How I work</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.n} className="border-t border-gray pt-4">
            <p className="text-sm uppercase text-accent">{s.n}</p>
            <p className="pb-2 pt-3 font-tech text-xl">
              {s.title}
            </p>
            <p className="text-base text-muted">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
