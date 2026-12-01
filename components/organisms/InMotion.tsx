"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Container from "../atoms/Container";

const VIDEO_ID = "4XRQq_E2j2o";

const SCRIPT = [
  "INT. EDIT BAY - NIGHT",
  "",
  "A cursor blinks on an empty timeline.",
  "",
  "EDITOR",
  "Cut the first ten seconds.",
  "Start where the story starts.",
  "",
  "CUT TO:",
  "",
  "INT. INBOX - MORNING",
  "",
  "Every repetitive task is already done.",
].join(String.fromCharCode(10));

function Panel({
  label,
  note,
  children,
}: {
  label: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-gray p-5">
      <div className="mb-4 flex items-center justify-between text-sm uppercase">
        <span className="text-accent">{label}</span>
        <span className="text-muted">{note}</span>
      </div>
      <div className="h-[300px]">{children}</div>
    </div>
  );
}

const clips = [
  { row: 0, from: 0, to: 58, delay: 0 },
  { row: 0, from: 62, to: 96, delay: 0.5 },
  { row: 1, from: 8, to: 40, delay: 0.25 },
  { row: 1, from: 46, to: 90, delay: 0.75 },
  { row: 2, from: 0, to: 72, delay: 0.5 },
];
const clipColors = ["bg-orange/80", "bg-black/60", "bg-black/30"];

function VideoPanel() {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="relative mx-auto aspect-[9/16] h-[210px] overflow-hidden border border-gray">
        {playing ? (
          <iframe
            src={
              "https://www.youtube-nocookie.com/embed/" +
              VIDEO_ID +
              "?autoplay=1&rel=0&playsinline=1"
            }
            title="Video preview"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <>
            <img
              src={"https://i.ytimg.com/vi/" + VIDEO_ID + "/hqdefault.jpg"}
              alt="Video thumbnail"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <button
              onClick={() => setPlaying(true)}
              aria-label="Play video preview"
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  className="ml-0.5 fill-white"
                >
                  <path d="M3 1.5v13L14 8z" />
                </svg>
              </span>
            </button>
          </>
        )}
      </div>
      <div className="relative flex-1">
        <div className="flex h-full flex-col justify-between">
          {[0, 1, 2].map((row) => (
            <div key={row} className="relative h-3 bg-gray/40">
              {clips
                .filter((c) => c.row === row)
                .map((c, i) => (
                  <motion.div
                    key={i}
                    className={
                      "absolute top-0 h-3 origin-left " + clipColors[row]
                    }
                    style={{
                      left: c.from + "%",
                      width: c.to - c.from + "%",
                    }}
                    initial={{ scaleX: reduce ? 1 : 0 }}
                    animate={reduce ? { scaleX: 1 } : { scaleX: [0, 1, 1, 0] }}
                    transition={{
                      duration: 6,
                      times: [0, 0.2, 0.85, 1],
                      delay: c.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
            </div>
          ))}
        </div>
        {!reduce && (
          <motion.div
            className="absolute bottom-0 top-0 w-0.5 bg-orange"
            initial={{ left: "0%" }}
            animate={{ left: "100%" }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>
    </div>
  );
}

const nodes = [
  { label: "Apollo", x: 10, y: 24, hot: false },
  { label: "Google Maps", x: 10, y: 160, hot: false },
  { label: "n8n", x: 119, y: 93, hot: true },
  { label: "Google Sheets", x: 228, y: 93, hot: false },
];

function AutomationPanel() {
  return (
    <div className="flex h-full flex-col justify-between">
      <svg
        viewBox="0 0 320 220"
        className="w-full"
        role="img"
        aria-label="Animated flow: Apollo and Google Maps feed n8n, which writes to Google Sheets"
      >
        <path
          d="M92 41 C106 41 106 110 119 110"
          className="fill-none stroke-gray"
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        <path
          d="M92 177 C106 177 106 110 119 110"
          className="fill-none stroke-gray"
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        <path
          d="M201 110 L228 110"
          className="fill-none stroke-gray"
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
        {nodes.map((n) => (
          <g key={n.label}>
            <rect
              x={n.x}
              y={n.y}
              width={82}
              height={34}
              rx={4}
              strokeWidth={1.5}
              className={
                n.hot ? "fill-orange/20 stroke-orange" : "fill-white stroke-gray"
              }
            />
            <text
              x={n.x + 41}
              y={n.y + 21}
              textAnchor="middle"
              fontSize={11}
              className="fill-black"
            >
              {n.label}
            </text>
          </g>
        ))}
        <circle r={3.5} className="fill-orange motion-reduce:hidden">
          <animateMotion
            dur="2.4s"
            repeatCount="indefinite"
            path="M92 41 C106 41 106 110 119 110"
          />
        </circle>
        <circle r={3.5} className="fill-orange motion-reduce:hidden">
          <animateMotion
            dur="2.4s"
            begin="0.8s"
            repeatCount="indefinite"
            path="M92 177 C106 177 106 110 119 110"
          />
        </circle>
        <circle r={3.5} className="fill-orange motion-reduce:hidden">
          <animateMotion
            dur="1.2s"
            begin="1.6s"
            repeatCount="indefinite"
            path="M201 110 L228 110"
          />
        </circle>
      </svg>
      <p className="text-sm text-muted">Dummy data. Leads in, sheet out.</p>
    </div>
  );
}

function ScriptPanel() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduce) {
      setN(SCRIPT.length);
      return;
    }
    if (!inView) return;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (i <= SCRIPT.length) {
        setN(i);
        i += 1;
        timer = setTimeout(tick, 38);
      } else {
        timer = setTimeout(() => {
          i = 0;
          tick();
        }, 3000);
      }
    };
    tick();
    return () => clearTimeout(timer);
  }, [inView, reduce]);

  return (
    <div ref={ref} className="h-full overflow-hidden">
      <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-black">
        {SCRIPT.slice(0, n)}
        <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-orange" />
      </pre>
    </div>
  );
}

export default function InMotion() {
  return (
    <Container id="Motion">
      <h2>In motion</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel label="Video" note="Preview">
          <VideoPanel />
        </Panel>
        <Panel label="Automation" note="Dummy data">
          <AutomationPanel />
        </Panel>
        <Panel label="Script" note="Sample">
          <ScriptPanel />
        </Panel>
      </div>
    </Container>
  );
}
