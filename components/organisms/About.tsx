import Container from "../atoms/Container";

const toolGroups = [
  { label: "Video", items: ["Premiere Pro", "DaVinci Resolve", "CapCut", "Canva"] },
  { label: "Automation", items: ["n8n", "Zapier", "Make"] },
  { label: "Lead generation", items: ["Apollo", "Google Maps"] },
];

const featured = ["Premiere Pro", "n8n", "Apollo"];

export default function About() {
  return (
    <Container id={"About"}>
      <h2>About me</h2>
      <div className="grid items-start gap-10 md:grid-cols-2">
        {/* Photo slot: replace this block with your own photo when ready. */}
        <div className="flex aspect-[4/3] w-full items-center justify-center rounded-sm border border-gray">
          <img
            src="/brand/mark-dark.svg"
            alt="Maynard Cortez monogram"
            className="w-1/2"
          />
        </div>
        <div>
          <p className="text-lg leading-snug lg:text-xl">
            I&apos;m Maynard Cortez, a video editor, scriptwriter and AI
            automation builder based in Pasig City, Philippines. I have spent
            five years turning scripts into videos, and I now build automation
            that handles the repetitive work around content so more time goes
            into the story itself.
          </p>
          <p className="pb-3 pt-10 text-sm uppercase text-muted">
            Tools I use
          </p>
          <p className="pb-4 text-sm text-muted">
            <span className="mr-2 inline-block h-3 w-3 bg-orange align-middle" />
            Highly recommended
          </p>
          <div className="flex flex-col gap-4">
            {toolGroups.map((g) => (
              <div key={g.label}>
                <p className="pb-2 text-sm text-muted">{g.label}</p>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li
                      key={t}
                      className={`rounded-sm border px-3 py-1 text-sm ${
                        featured.includes(t)
                          ? "border-orange bg-orange font-medium text-white"
                          : "border-black"
                      }`}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
