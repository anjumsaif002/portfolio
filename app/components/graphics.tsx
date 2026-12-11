"use client";
/*
  Motion graphics: small animated pictures that explain what I do.
  - TerminalCard:   a mini terminal that "types" an API request
  - FloatingBadges: tech labels that gently float around my photo
  - ServiceFlow:    a live diagram of my microservices with data moving
  - PolaroidGallery: photos laid out like printed polaroids with captions
*/
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LightboxPhoto, type LightboxImage } from "./lightbox";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- Mini terminal that types out an API call, then repeats ---------- */
const terminalLines = [
  { text: "$ GET /api/v1/orders", tone: "text-white" },
  { text: "→ 200 OK · 38 ms", tone: "text-emerald-400" },
  { text: "✓ Security Service · healthy", tone: "text-emerald-400" },
  { text: "✓ Sales Service · 5 replicas", tone: "text-amber-300" },
];

export function TerminalCard({ className = "" }: { className?: string }) {
  const [shown, setShown] = useState(0); // how many lines are visible
  useEffect(() => {
    const id = setInterval(() => setShown((n) => (n >= terminalLines.length + 2 ? 0 : n + 1)), 900);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.3, ease }}
      className={`w-64 border border-white/10 bg-[#141210]/95 font-mono text-[0.72rem] shadow-2xl shadow-black/40 backdrop-blur ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400" />
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span className="ml-2 text-white/40">backend — live</span>
      </div>
      <div className="h-[5.8rem] space-y-1 px-3 py-2.5">
        {terminalLines.slice(0, shown).map((l) => (
          <motion.p
            key={l.text}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className={`whitespace-nowrap ${l.tone}`}
          >
            {l.text}
          </motion.p>
        ))}
        {shown < terminalLines.length && <span className="inline-block h-3 w-1.5 animate-pulse bg-white/70" />}
      </div>
    </motion.div>
  );
}

/* ---------- Tech labels that float up and down around the photo ---------- */
export function FloatingBadges() {
  const badges = [
    { label: "Java", pos: "-left-4 top-10", delay: 0 },
    { label: "PostgreSQL", pos: "-right-5 top-1/3", delay: 0.6 },
    { label: "REST APIs", pos: "-left-6 top-[55%]", delay: 1.2 },
    { label: "Microservices", pos: "-right-3 top-[72%]", delay: 0.3 },
  ];
  return (
    <>
      {badges.map((b, i) => (
        <motion.span
          key={b.label}
          aria-hidden
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
          transition={{
            opacity: { duration: 0.5, delay: 1 + i * 0.15 },
            scale: { duration: 0.5, delay: 1 + i * 0.15 },
            y: { duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: b.delay },
          }}
          className={`absolute z-10 hidden items-center gap-1.5 border border-line bg-bg/90 px-3 py-1.5 text-xs font-medium shadow-lg backdrop-blur sm:inline-flex ${b.pos}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {b.label}
        </motion.span>
      ))}
    </>
  );
}

/* ---------- Live microservices diagram ---------- */
const hub = { x: 200, y: 140 };
const nodes = [
  { name: "Pulser", x: 70, y: 40 },
  { name: "Altair", x: 330, y: 40 },
  { name: "Sales Service", x: 70, y: 240 },
  { name: "Horizon", x: 330, y: 240 },
  { name: "Security", x: 200, y: 262 },
];

export function ServiceFlow() {
  return (
    <figure>
      <svg viewBox="0 0 400 290" className="w-full" role="img" aria-label="Diagram: a central REST API connected to five microservices">
        {nodes.map((n, i) => {
          const d = `M${hub.x},${hub.y} L${n.x},${n.y}`;
          return (
            <g key={n.name}>
              {/* the connection line draws itself */}
              <motion.path
                d={d}
                stroke="var(--line)"
                strokeWidth={1.5}
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease }}
              />
              {/* a data packet travels back and forth along it */}
              <circle r={3.5} fill="var(--accent)">
                <animateMotion dur={`${2.2 + i * 0.35}s`} repeatCount="indefinite" path={d} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" />
              </circle>
            </g>
          );
        })}

        {/* service boxes */}
        {nodes.map((n, i) => (
          <motion.g
            key={n.name}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 + i * 0.12, ease }}
            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          >
            <rect x={n.x - 52} y={n.y - 15} width={104} height={30} fill="var(--bg)" stroke="var(--accent)" strokeWidth={1.2} />
            <text x={n.x} y={n.y + 4.5} textAnchor="middle" fontSize={12} fontWeight={500} fill="var(--fg)">
              {n.name}
            </text>
          </motion.g>
        ))}

        {/* central API hub with a pulsing ring */}
        <circle cx={hub.x} cy={hub.y} r={34} fill="none" stroke="var(--accent)" strokeOpacity={0.5}>
          <animate attributeName="r" values="34;46;34" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.5;0;0.5" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx={hub.x} cy={hub.y} r={34} fill="var(--primary)" />
        <text x={hub.x} y={hub.y - 2} textAnchor="middle" fontSize={11} fontWeight={600} fill="var(--on-primary)">
          REST API
        </text>
        <text x={hub.x} y={hub.y + 12} textAnchor="middle" fontSize={9} fill="var(--on-primary)" opacity={0.75}>
          Java
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted">
        Live view: requests flow from the API to each service
      </figcaption>
    </figure>
  );
}

/* ---------- Photos as polaroids: tilted, captioned, straighten on hover ---------- */
const tilts = [-3, 2.5, -1.5, 3, -2.5];

export function PolaroidGallery({ photos }: { photos: LightboxImage[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
      {photos.map((p, i) => (
        <motion.li
          key={p.src}
          initial={{ opacity: 0, y: 40, rotate: tilts[i % tilts.length] * 3 }}
          whileInView={{ opacity: 1, y: 0, rotate: tilts[i % tilts.length] }}
          whileHover={{ rotate: 0, y: -8, transition: { duration: 0.3 } }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, delay: i * 0.1, ease }}
          className={`bg-white p-2.5 pb-3 shadow-xl shadow-black/15 ${i % 2 === 1 ? "lg:mt-8" : ""}`}
        >
          <LightboxPhoto
            index={i}
            photo={p}
            showCaption={false}
            className="aspect-[4/5] border-0"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
          <p className="mt-2.5 px-1 text-center text-[0.8rem] leading-snug text-neutral-700">{p.caption}</p>
        </motion.li>
      ))}
    </ul>
  );
}
