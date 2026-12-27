import type { Category } from "@/utils/ProjectInfo";

// Small looping graphic for each work card. The movement lives in globals.css.
export default function CardMotif({ category }: { category: Category }) {
  return (
    <svg
      viewBox="0 0 120 56"
      className="h-14 w-[120px] shrink-0"
      aria-hidden="true"
    >
      {category === "Video" && (
        <>
          <rect x="0" y="6" width="58" height="12" rx="2" className="fill-orange" />
          <rect x="62" y="6" width="58" height="12" rx="2" className="fill-orange/40" />
          <rect x="14" y="22" width="70" height="12" rx="2" className="fill-black/20" />
          <rect x="0" y="38" width="100" height="12" rx="2" className="fill-gray" />
          <rect x="0" y="0" width="2" height="56" className="motif-playhead fill-black" />
        </>
      )}
      {category === "Story" &&
        [
          [8, 100],
          [22, 78],
          [36, 92],
        ].map(([y, w], i) => (
          <rect
            key={y}
            x="0"
            y={y}
            width={w}
            height="6"
            rx="3"
            className={`motif-line ${i === 1 ? "fill-orange" : "fill-black/20"}`}
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        ))}
      {category === "Automation" && (
        <>
          <path d="M14 28 H106" className="stroke-gray" strokeWidth="2" />
          <circle cx="14" cy="28" r="8" className="fill-black/20" />
          <circle cx="60" cy="28" r="10" className="motif-node fill-orange" />
          <circle cx="106" cy="28" r="8" className="fill-black/20" />
          <circle cx="14" cy="28" r="4" className="motif-pulse fill-black" />
        </>
      )}
    </svg>
  );
}
