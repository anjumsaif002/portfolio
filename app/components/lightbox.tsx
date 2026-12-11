"use client";
/*
  Lightbox = a photo viewer that opens ON the page (not in a new tab).
  - Click a photo to open it large
  - Close with the ✕ button, the Esc key, or by clicking outside the photo
  - Move between photos with the arrows, the ← → keys, the small
    thumbnails at the bottom, or by swiping on a phone
*/
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Close, Expand } from "./icons";

export type LightboxImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

const ease = [0.22, 1, 0.36, 1] as const;

// Lets any photo inside the provider say "open me"
const OpenContext = createContext<(index: number) => void>(() => {});

export function LightboxProvider({ photos, children }: { photos: LightboxImage[]; children: ReactNode }) {
  // [which photo, which direction we moved: 1 = next, -1 = previous]
  const [[index, dir], setState] = useState<[number | null, number]>([null, 0]);
  const open = useCallback((i: number) => setState([i, 0]), []);
  const close = useCallback(() => setState([null, 0]), []);
  const step = useCallback(
    (d: number) => setState(([i]) => (i === null ? [i, 0] : [(i + d + photos.length) % photos.length, d])),
    [photos.length],
  );
  const jump = useCallback((to: number) => setState(([i]) => [to, i !== null && to < i ? -1 : 1]), []);

  // Keyboard controls + stop the page behind from scrolling while open
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, close, step]);

  const photo = index === null ? null : photos[index];

  return (
    <OpenContext.Provider value={open}>
      {children}

      <AnimatePresence>
        {photo && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={photo.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 px-4 pb-28 pt-20 backdrop-blur-md sm:px-20"
          >
            {/* Top bar: counter + close */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 text-white sm:p-6">
              <span className="font-mono text-sm opacity-70">
                {String(index! + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
              <button
                onClick={close}
                aria-label="Close photo"
                className="grid h-11 w-11 place-items-center border border-white/30 bg-white/10 transition hover:rotate-90 hover:bg-white hover:text-black"
              >
                <Close width={20} height={20} />
              </button>
            </div>

            {/* The photo slides in from the side you moved to; drag it on a phone */}
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.figure
                key={photo.src}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 80, scale: d === 0 ? 0.94 : 1 }),
                  center: { opacity: 1, x: 0, scale: 1 },
                  exit: (d: number) => ({ opacity: 0, x: d * -80 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease }}
                drag={photos.length > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) step(1);
                  else if (info.offset.x > 60) step(-1);
                }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-full cursor-grab flex-col items-center active:cursor-grabbing"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="90vw"
                  draggable={false}
                  className="h-auto max-h-[68vh] w-auto max-w-[88vw] select-none object-contain shadow-2xl shadow-black/60"
                  priority
                />
                <figcaption className="mt-4 max-w-xl text-center text-sm text-white/85">{photo.caption}</figcaption>
              </motion.figure>
            </AnimatePresence>

            {/* Previous / next */}
            {photos.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center border border-white/30 bg-white/10 text-white transition hover:-translate-x-1 hover:bg-white hover:text-black sm:left-6 sm:grid"
                >
                  <ArrowUpRight width={20} height={20} className="-rotate-[135deg]" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center border border-white/30 bg-white/10 text-white transition hover:translate-x-1 hover:bg-white hover:text-black sm:right-6 sm:grid"
                >
                  <ArrowUpRight width={20} height={20} className="rotate-45" />
                </button>

                {/* Thumbnails */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute inset-x-0 bottom-0 flex justify-center gap-2 overflow-x-auto p-4 sm:p-6"
                >
                  {photos.map((p, i) => (
                    <button
                      key={p.src}
                      onClick={() => jump(i)}
                      aria-label={`Show photo ${i + 1}: ${p.caption}`}
                      aria-current={i === index}
                      className={`relative h-14 w-14 shrink-0 overflow-hidden border transition duration-300 sm:h-16 sm:w-16 ${
                        i === index
                          ? "border-white opacity-100"
                          : "border-white/20 opacity-45 hover:-translate-y-1 hover:opacity-90"
                      }`}
                    >
                      <Image src={p.src} alt="" fill sizes="64px" className="object-cover" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </OpenContext.Provider>
  );
}

/*
  A thumbnail that opens the viewer at its own index when clicked.
  On hover: the photo zooms, a light shine sweeps across, and the caption
  slides up. On phones (no hover) the caption is always shown.
*/
export function LightboxPhoto({
  index,
  photo,
  className = "",
  sizes,
  fit = "cover",
  showCaption = true,
}: {
  index: number;
  photo: LightboxImage;
  className?: string;
  sizes: string;
  fit?: "cover" | "contain";
  showCaption?: boolean;
}) {
  const open = useContext(OpenContext);
  return (
    <button
      type="button"
      onClick={() => open(index)}
      aria-label={`View photo: ${photo.caption}`}
      className={`shine group relative block w-full cursor-zoom-in overflow-hidden border border-line shadow-lg shadow-black/5 transition-shadow duration-500 hover:shadow-2xl hover:shadow-black/20 ${className}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className={`${
          fit === "contain" ? "object-contain p-3" : "object-cover"
        } transition duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
      />
      {/* Zoom badge */}
      <span className="absolute right-3 top-3 grid h-9 w-9 scale-75 place-items-center bg-black/55 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:scale-100 group-hover:opacity-100">
        <Expand width={16} height={16} />
      </span>
      {showCaption && (
        <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-3 pt-12 text-left text-sm leading-snug text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
          {photo.caption}
        </span>
      )}
    </button>
  );
}

/* A small text button that opens the viewer at a given picture */
export function LightboxTrigger({
  index,
  label,
  children,
  className = "",
}: {
  index: number;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const open = useContext(OpenContext);
  return (
    <button type="button" onClick={() => open(index)} aria-label={label} className={className}>
      {children}
    </button>
  );
}
