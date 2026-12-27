import Link from "next/link";
import { contact } from "@/utils/ContactSocials";

export default function ContactLinks() {
  return (
    <div className="flex flex-col pb-9 lg:pb-0">
      {/* To change the contact details, please go to: utils/ContactSocials.ts */}
      {contact.email && (
        <Link
          href={`mailto:${contact.email}`}
          className="inline-block self-start break-all bg-red px-5 py-4 text-lg font-medium text-white no-underline transition-colors hover:bg-[#B81F2F] md:px-8 md:py-6 md:text-3xl"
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
