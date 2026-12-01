import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href={"/"}
      className="flex items-center gap-3 text-sm font-medium uppercase no-underline"
    >
      <img
        src="/brand/mark-light.svg"
        alt="Maynard Cortez monogram"
        className="h-6 w-auto"
      />
      Maynard Cortez
    </Link>
  );
}
