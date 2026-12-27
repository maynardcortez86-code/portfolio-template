import ContactLinks from "../molecules/ContactLinks";
import Container from "../atoms/Container";
import Socials from "../molecules/Socials";
import { contact, socials } from "@/utils/ContactSocials";

export default function Contact() {
  const hasDetails = contact.email || contact.tel || socials.length > 0;
  return (
    <Container id="Contact">
      <h2 className="text-4xl text-white md:text-6xl">
        Let&apos;s talk.
      </h2>
      <p className="pb-6 text-lg text-[#C3D6EE]">
        Tell me what you need: leads, a video, or an automation.
      </p>
      {hasDetails ? (
        <div className="items-end justify-between lg:flex">
          <ContactLinks />
          <Socials />
        </div>
      ) : (
        <p className="text-lg text-[#C3D6EE]">Contact details coming soon.</p>
      )}
    </Container>
  );
}
