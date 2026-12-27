import Link from "next/link";
import { contact } from "@/utils/ContactSocials";

export default function ContactLinks() {
  return (
    <div className="flex flex-col pb-9 lg:pb-0">
      {/* To change the contact details, please go to: utils/ContactSocials.ts */}
      {contact.email && (
        <Link
          href={`mailto:${contact.email}`}
          className="inline-block break-all pb-2 text-xl font-medium text-[#8CC4FF] underline underline-offset-4 md:text-3xl"
        >
          {contact.email}
        </Link>
      )}
      {contact.tel && (
        <Link
          href={`tel:${contact.tel}`}
          className="text-base uppercase no-underline hover:underline"
        >
          {contact.tel}
        </Link>
      )}
    </div>
  );
}
