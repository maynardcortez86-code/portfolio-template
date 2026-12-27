import Link from "next/link";

export default function Footer() {
  return (
    <div className="items-end justify-between p-4 lg:flex">
      {/* Copyright */}
      <p className="text-sm uppercase text-[#C3D6EE]">maynard cortez © 2026</p>
      {/* Credits. The template author asks that this stays. */}
      <p className="text-sm uppercase text-[#C3D6EE]">
        A Next.js template by{" "}
        <Link
          href={"https://github.com/sarahdewitt"}
          className="text-sm text-[#C3D6EE]"
        >
          Sarah De Witt
        </Link>
      </p>
    </div>
  );
}
