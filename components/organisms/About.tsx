import Container from "../atoms/Container";

const tools = ["Premiere Pro", "DaVinci Resolve", "CapCut", "Canva", "n8n"];

export default function About() {
  return (
    <Container id={"About"}>
      <h2>About me</h2>
      <div className="grid items-start gap-10 md:grid-cols-2">
        {/* Photo slot: replace this block with your own photo when ready. */}
        <div className="flex aspect-[4/3] w-full items-center justify-center rounded-sm bg-black">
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
          <ul className="flex flex-wrap gap-2">
            {tools.map((t) => (
              <li
                key={t}
                className="rounded-sm border border-black px-3 py-1 text-sm"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  );
}
