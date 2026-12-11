"use client";
/*
  Small animation building blocks used across the page.
  "use client" = this code runs in the visitor's browser
  (animations need the browser; plain text does not).
*/
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/* Fades + slides its children up when they scroll into view */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/* A thin horizontal rule that "draws" itself from left to right */
export function Rule({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden
      className={`h-px origin-left bg-line ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, delay, ease }}
    />
  );
}

/* Each line slides up from behind a mask — the classic editorial headline reveal */
export function MaskLines({
  lines,
  className = "",
  delay = 0,
  inView = false,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  inView?: boolean;
}) {
  // The OUTER span is watched for visibility (the inner lines start hidden
  // below their clipping box, so they can't be "seen" by the browser).
  return (
    <motion.span
      className={`block ${className}`}
      initial="hidden"
      {...(inView ? { whileInView: "show", viewport: { once: true, margin: "-40px" } } : { animate: "show" })}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 1, delay: delay + i * 0.12, ease } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/* Thin accent bar at the very top that fills as you scroll */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent" />
  );
}

/* Paper texture behind everything, plus glows that only show in the Emerald style */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="palette-glow absolute inset-0">
        <div className="blob left-[-10%] top-[-10%] h-[45vw] w-[45vw]" style={{ background: "var(--glow-1)" }} />
        <div
          className="blob bottom-[-15%] right-[-10%] h-[40vw] w-[40vw]"
          style={{ background: "var(--glow-2)", animationDelay: "-9s" }}
        />
      </div>
      <div className="grain absolute inset-0" />
    </div>
  );
}

/* Cycles through job titles with a smooth swap */
export function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="whitespace-nowrap"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/*
  Photo reveal: a curtain wipes up from the bottom while the photo
  settles from a slight zoom — used on every picture on the page.
*/
export function ImageReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  // The OUTER box is watched for visibility: a fully clipped element
  // counts as "not visible" to the browser, so it could never start.
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}>
      <motion.div
        className="h-full"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06, opacity: 0.4 },
          show: { clipPath: "inset(0% 0% 0% 0%)", scale: 1, opacity: 1, transition: { duration: 1.1, delay, ease } },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* Card that tilts in 3D toward the mouse, then springs back */
export function Tilt({
  children,
  className = "",
  max = 8,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 180, damping: 18 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [max, -max]), spring);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-max, max]), spring);

  return (
    <div style={{ perspective: 900 }} className={className}>
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          x.set((e.clientX - r.left) / r.width - 0.5);
          y.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* An endless band of words that scrolls sideways (pauses on hover) */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-10 whitespace-nowrap font-serif text-3xl sm:text-4xl">
          {t}
          <span className="text-xl text-accent">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee group flex overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="marquee-track flex group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/* A vertical accent line that "draws" itself as you scroll through a timeline */
export function DrawnTimeline({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.span
        aria-hidden
        style={{ scaleY }}
        className="absolute left-0 top-0 h-full w-[2px] -translate-x-[0.5px] origin-top bg-accent"
      />
      {children}
    </div>
  );
}

/* Children appear one after another (e.g. skill chips) */
export function Stagger({
  children,
  className = "",
  as = "ul",
}: {
  children: ReactNode;
  className?: string;
  as?: "ul" | "div";
}) {
  const Comp = as === "ul" ? motion.ul : motion.div;
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.li
      className={className}
      variants={{
        hidden: { opacity: 0, y: 12, scale: 0.96 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease } },
      }}
    >
      {children}
    </motion.li>
  );
}

/* Counts up from 0 when it scrolls into view */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
