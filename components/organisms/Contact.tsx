import ContactLinks from "../molecules/ContactLinks";
import Container from "../atoms/Container";
import Socials from "../molecules/Socials";
import { contact, socials } from "@/utils/ContactSocials";

export default function Contact() {
  const hasDetails = contact.email || contact.tel || socials.length > 0;
  return (
    <Container id="Contact">
      <h2 className="text-5xl md:text-7xl">
        Let&apos;s <span className="font-serif italic text-accent">talk.</span>
      </h2>
      <p className="pb-6 text-lg text-muted">
        Tell me what you need: a video, an automation, or leads.
      </p>
      {hasDetails ? (
        <div className="items-end justify-between lg:flex">
          <ContactLinks />
          <Socials />
        </div>
      ) : (
        <p className="text-lg text-muted">Contact details coming soon.</p>
      )}
    </Container>
  );
}
